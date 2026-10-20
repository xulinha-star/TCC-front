import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../../services/api.js";
import { dataHora, tipoAlerta } from "./format.js";
import { Shell } from "./components/Layout.jsx";
import { Login } from "./screens/Login.jsx";
import { Dashboard } from "./screens/Dashboard.jsx";
import { Elders } from "./screens/Elders.jsx";
import { Medications } from "./screens/Medications.jsx";
import { Schedule } from "./screens/Schedule.jsx";
import { Dispenser } from "./screens/Dispenser.jsx";
import { History } from "./screens/History.jsx";
import { Alerts } from "./screens/Alerts.jsx";
import { Health } from "./screens/Health.jsx";
import { Settings } from "./screens/Settings.jsx";
import { Help } from "./screens/Help.jsx";
import { Status } from "./components/ui.jsx";

const lerStorage = (chave, padrao) => {
  try {
    return JSON.parse(localStorage.getItem(chave)) ?? padrao;
  } catch {
    return padrao;
  }
};

export default function App() {
  const [user, setUser] = useState(() => lerStorage("moni:usuario", null));
  const [page, setPage] = useState("dashboard");
  const [elders, setElders] = useState([]);
  const [elderId, setElderId] = useState(() => lerStorage("moni:idoso", null));
  const [loadingElders, setLoadingElders] = useState(true);
  const [error, setError] = useState("");
  const [rawAlerts, setRawAlerts] = useState([]);
  const [dismissed, setDismissed] = useState(() => lerStorage("moni:alertasLidos", []));
  const [theme, setTheme] = useState(() => lerStorage("moni:tema", "light"));

  // Modo claro / escuro: o CSS troca as cores pelo atributo data-theme do <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("moni:tema", JSON.stringify(theme));
  }, [theme]);

  // Salva os dados novos do cuidador (depois de editar o perfil, por exemplo)
  const updateUser = useCallback((dados) => {
    setUser((atual) => {
      const novo = { ...atual, ...dados };
      if (localStorage.getItem("moni:usuario")) localStorage.setItem("moni:usuario", JSON.stringify(novo));
      return novo;
    });
  }, []);

  // Busca telefone e foto do cuidador (o login só devolve id, nome e e-mail)
  const userId = user?.id;
  useEffect(() => {
    if (userId) api.usuarios.buscar(userId).then(updateUser).catch(() => {});
  }, [userId, updateUser]);

  // Idosos do usuário logado
  const loadElders = useCallback(async () => {
    if (!user) return;
    setLoadingElders(true);
    setError("");
    try {
      const todos = await api.idosos.pesquisar();
      setElders(todos.filter((idoso) => idoso.responsavel?.id === user.id));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingElders(false);
    }
  }, [user]);

  useEffect(() => {
    loadElders();
  }, [loadElders]);

  const elder = elders.find((idoso) => idoso.id === elderId) || elders[0] || null;

  useEffect(() => {
    if (elder) localStorage.setItem("moni:idoso", JSON.stringify(elder.id));
  }, [elder]);

  // Alertas: o back não liga alerta ao usuário, então cruzamos alerta -> agendamento -> idoso
  const loadAlerts = useCallback(async () => {
    if (!elders.length) return setRawAlerts([]);
    try {
      const [alertas, agendamentos] = await Promise.all([api.alertas.listar(), api.agendamentos.pesquisar()]);
      const idsIdosos = elders.map((idoso) => idoso.id);
      const meus = new Map(
        agendamentos.filter((agen) => idsIdosos.includes(agen.idoso.id)).map((agen) => [agen.id, agen]),
      );
      setRawAlerts(
        alertas
          .filter((alerta) => meus.has(alerta.id_agendamento))
          .sort((a, b) => new Date(b.ale_dthora) - new Date(a.ale_dthora))
          .map((alerta) => ({
            id: alerta.id_alerta,
            type: tipoAlerta(alerta.ale_gravidade),
            label: alerta.ale_gravidade ? `Gravidade ${alerta.ale_gravidade.toLowerCase()}` : "Alerta",
            title: alerta.ale_tipoalerta,
            text: `${meus.get(alerta.id_agendamento).idoso.nome}: ${alerta.ale_descricao}`,
            time: dataHora(alerta.ale_dthora),
          })),
      );
    } catch {
      setRawAlerts([]);
    }
  }, [elders]);

  useEffect(() => {
    loadAlerts();
  }, [loadAlerts]);

  const alerts = useMemo(() => rawAlerts.filter((alerta) => !dismissed.includes(alerta.id)), [rawAlerts, dismissed]);

  // "Marcar como lido" fica salvo só neste navegador (o back não tem campo de lido)
  const dismissAlerts = (ids) => {
    const novos = [...new Set([...dismissed, ...ids])];
    setDismissed(novos);
    localStorage.setItem("moni:alertasLidos", JSON.stringify(novos));
  };

  const login = (usuario, lembrar) => {
    if (lembrar) localStorage.setItem("moni:usuario", JSON.stringify(usuario));
    setUser(usuario);
    setPage("dashboard");
  };

  const logout = () => {
    localStorage.removeItem("moni:usuario");
    localStorage.removeItem("moni:idoso");
    setUser(null);
    setElders([]);
    setElderId(null);
  };

  if (!user) return <Login onLogin={login} />;

  const selectElder = (id) => setElderId(id);
  const props = { user, elder, elders, setPage, selectElder };

  const screens = {
    dashboard: <Dashboard {...props} />,
    elders: <Elders {...props} reloadElders={loadElders} />,
    medications: <Medications {...props} />,
    schedule: <Schedule {...props} />,
    dispenser: <Dispenser {...props} />,
    history: <History {...props} />,
    alerts: <Alerts alerts={alerts} dismiss={dismissAlerts} />,
    health: <Health {...props} reloadElders={loadElders} />,
    settings: <Settings user={user} updateUser={updateUser} theme={theme} setTheme={setTheme} />,
    help: <Help user={user} setPage={setPage} />,
  };

  // Telas que dependem de um idoso selecionado
  const needsElder = !["elders", "alerts", "settings", "help"].includes(page);
  let content = screens[page];
  // Configurações e Ajuda abrem mesmo se a lista de idosos falhar (ex.: servidor fora do ar)
  if (page === "settings" || page === "help") content = screens[page];
  else if (loadingElders || error) content = <Status loading={loadingElders} error={error} onRetry={loadElders} />;
  else if (needsElder && !elder) content = <Elders {...props} reloadElders={loadElders} />;

  return (
    <Shell page={page} setPage={setPage} unread={alerts.length} user={user} onLogout={logout}>
      {content}
    </Shell>
  );
}
