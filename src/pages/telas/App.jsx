import { useMemo, useState } from "react";
import moniLogo from "../../assets/logo normal.png";

const medications = [
  {
    id: 1,
    name: "Losartana Potássica",
    dose: "50 mg",
    time: "08:00",
    stock: 12,
    status: "Tomado",
    color: "blue",
  },
  {
    id: 2,
    name: "Metformina",
    dose: "850 mg",
    time: "12:00",
    stock: 4,
    status: "Pendente",
    color: "orange",
  },
  {
    id: 3,
    name: "Sinvastatina",
    dose: "20 mg",
    time: "20:00",
    stock: 18,
    status: "Agendado",
    color: "purple",
  },
];

const initialAlerts = [
  {
    id: 1,
    type: "warning",
    title: "Medicamento próximo do fim",
    text: "Metformina terá estoque para apenas 2 dias.",
    time: "Hoje, 09:12",
  },
  {
    id: 2,
    type: "danger",
    title: "Possível irregularidade",
    text: "A retirada das 12:00 ainda não foi registrada.",
    time: "Hoje, 12:35",
  },
  {
    id: 3,
    type: "info",
    title: "Dispensador conectado",
    text: "O dispositivo da Dona Maria está online.",
    time: "Hoje, 08:01",
  },
];

const nav = [
  ["dashboard", "⌂", "Visão geral"],
  ["elders", "♙", "Idosos"],
  ["medications", "⊞", "Medicamentos"],
  ["schedule", "◷", "Rotina e horários"],
  ["dispenser", "▣", "Dispensador"],
  ["history", "≡", "Histórico"],
  ["alerts", "♧", "Alertas"],
  ["health", "♡", "Saúde"],
];

function Logo() {
  return (
    <div className="logo" aria-label="MONI">
      <img
        className="logo-image"
        src={moniLogo}
        alt="MONI — Monitoramento Online de Idosos"
      />
    </div>
  );
}

function Login({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <main className="login-page">
      <section className="login-brand">
        <Logo />
        <div className="brand-copy">
          <p className="eyebrow">Monitoramento Online de Idosos</p>
          <h1>
            Cuidado conectado,
            <br />
            rotina mais tranquila.
          </h1>
          <p>
            Acompanhe a rotina medicamentosa de quem você ama, onde estiver.
          </p>
        </div>
        <div className="medicine-orbit" aria-hidden="true">
          <span>+</span>
          <i></i>
          <b></b>
        </div>
        <p className="brand-footer">MONI · Tecnologia a serviço do cuidado</p>
      </section>
      <section className="login-form-area">
        <form
          className="login-card"
          onSubmit={(e) => {
            e.preventDefault();
            onLogin();
          }}
        >
          <div>
            <p className="eyebrow teal">ACESSO SEGURO</p>
            <h2>Boas-vindas!</h2>
            <p className="muted">Entre para acompanhar o cuidado.</p>
          </div>
          <label>
            E-mail
            <input
              type="email"
              placeholder="seuemail@exemplo.com"
              defaultValue="ana.cuidadora@email.com"
              required
            />
          </label>
          <label>
            Senha
            <div className="password">
              <input
                type={showPassword ? "text" : "password"}
                defaultValue="12345678"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Mostrar senha"
              >
                {showPassword ? "◉" : "○"}
              </button>
            </div>
          </label>
          <div className="form-row">
            <label className="check">
              <input type="checkbox" defaultChecked /> Lembrar de mim
            </label>
            <a href="#recuperar">Esqueci minha senha</a>
          </div>
          <button className="primary wide" type="submit">
            Entrar <span>→</span>
          </button>
          <p className="signup">
            Ainda não possui conta? <a href="#cadastro">Cadastre-se</a>
          </p>
        </form>
      </section>
    </main>
  );
}

function Shell({ page, setPage, children, unread }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo />
        <nav>
          {nav.map(([id, icon, label]) => (
            <button
              key={id}
              className={page === id ? "active" : ""}
              onClick={() => setPage(id)}
            >
              <span>{icon}</span>
              {label}
              {id === "alerts" && unread > 0 && <em>{unread}</em>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button>
            <span>?</span>Ajuda
          </button>
          <button>
            <span>⚙</span>Configurações
          </button>
          <div className="profile">
            <div className="avatar">AC</div>
            <div>
              <strong>Ana Costa</strong>
              <small>Cuidadora</small>
            </div>
            <span>⌄</span>
          </div>
        </div>
      </aside>
      <main className="content">
        <header>
          <div>
            <button className="mobile-menu" aria-label="Abrir menu">
              ☰
            </button>
            <p className="breadcrumb">
              MONI / {nav.find((x) => x[0] === page)?.[2]}
            </p>
          </div>
          <div className="header-actions">
            <button
              className="bell"
              onClick={() => setPage("alerts")}
              aria-label="Ver alertas"
            >
              ♧{unread > 0 && <b>{unread}</b>}
            </button>
            <div className="avatar small">AC</div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}

function PageTitle({ title, subtitle, action }) {
  return (
    <div className="page-title">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
function Card({ children, className = "" }) {
  return <section className={`card ${className}`}>{children}</section>;
}
function Badge({ children, kind = "neutral" }) {
  return <span className={`badge ${kind}`}>{children}</span>;
}

function Dashboard({ setPage }) {
  return (
    <>
      <PageTitle
        title="Olá, Ana!"
        subtitle="Veja como está a rotina da Dona Maria hoje."
      />
      <div className="elder-strip">
        <div className="elder-photo">MC</div>
        <div>
          <strong>Maria da Silva Costa</strong>
          <span>78 anos · Idosa monitorada</span>
        </div>
        <Badge kind="success">● Dispensador online</Badge>
        <button className="outline" onClick={() => setPage("elders")}>
          Trocar idoso ⌄
        </button>
      </div>
      <div className="stats">
        <Card>
          <span className="stat-icon green">✓</span>
          <div>
            <small>Medicamentos hoje</small>
            <strong>1 de 3</strong>
            <p>retirado no horário</p>
          </div>
        </Card>
        <Card>
          <span className="stat-icon orange">!</span>
          <div>
            <small>Pendentes</small>
            <strong>1</strong>
            <p>requer atenção</p>
          </div>
        </Card>
        <Card>
          <span className="stat-icon blue">▣</span>
          <div>
            <small>Estoque baixo</small>
            <strong>1</strong>
            <p>medicamento</p>
          </div>
        </Card>
        <Card>
          <span className="stat-icon purple">↗</span>
          <div>
            <small>Adesão semanal</small>
            <strong>92%</strong>
            <p>+4% em relação à semana</p>
          </div>
        </Card>
      </div>
      <div className="dashboard-grid">
        <Card className="schedule-card">
          <div className="section-heading">
            <div>
              <h2>Rotina de hoje</h2>
              <p>Quinta-feira, 20 de agosto</p>
            </div>
            <button className="text-button" onClick={() => setPage("schedule")}>
              Ver agenda →
            </button>
          </div>
          <div className="timeline">
            {medications.map((m, i) => (
              <div className="dose-row" key={m.id}>
                <div className="time">
                  <strong>{m.time}</strong>
                  <span>{i === 0 ? "manhã" : i === 1 ? "tarde" : "noite"}</span>
                </div>
                <div className={`line ${m.status.toLowerCase()}`}></div>
                <div className="dose-info">
                  <strong>{m.name}</strong>
                  <span>{m.dose} · 1 comprimido</span>
                </div>
                <Badge
                  kind={
                    m.status === "Tomado"
                      ? "success"
                      : m.status === "Pendente"
                        ? "warning"
                        : "neutral"
                  }
                >
                  {m.status === "Tomado" ? "✓ " : ""}
                  {m.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card className="attention-card">
          <div className="section-heading">
            <div>
              <h2>Precisa de atenção</h2>
              <p>Itens que pedem uma ação sua.</p>
            </div>
            <span className="attention-count">2</span>
          </div>
          <div className="attention-item">
            <span className="alert-symbol warning">!</span>
            <div>
              <strong>Metformina em falta</strong>
              <p>Restam 4 comprimidos. Reabasteça em breve.</p>
              <button onClick={() => setPage("dispenser")}>
                Ver dispensador →
              </button>
            </div>
          </div>
          <div className="attention-item">
            <span className="alert-symbol danger">!</span>
            <div>
              <strong>Horário não confirmado</strong>
              <p>A retirada de 12:00 ainda não foi registrada.</p>
              <button onClick={() => setPage("history")}>
                Ver histórico →
              </button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}

function Elders() {
  const [modal, setModal] = useState(false);
  return (
    <>
      <PageTitle
        title="Idosos"
        subtitle="Gerencie os perfis das pessoas monitoradas."
        action={
          <button className="primary" onClick={() => setModal(true)}>
            + Adicionar idoso
          </button>
        }
      />
      <div className="toolbar">
        <input placeholder="Buscar por nome..." />
        <button className="outline">Filtros ⌄</button>
      </div>
      <div className="elder-grid">
        <Card className="elder-card">
          <div className="elder-card-top">
            <div className="elder-photo large">MC</div>
            <Badge kind="success">● Monitorado</Badge>
          </div>
          <h2>Maria da Silva Costa</h2>
          <p>78 anos · Dona Maria</p>
          <hr />
          <div className="elder-details">
            <span>◷ Próximo horário</span>
            <strong>12:00 · Metformina</strong>
            <span>▣ Dispensador</span>
            <strong className="online">● Online</strong>
          </div>
          <button className="outline wide">Ver perfil</button>
        </Card>
        <button className="add-elder" onClick={() => setModal(true)}>
          <span>+</span>Adicionar novo idoso
        </button>
      </div>
      {modal && <ElderModal close={() => setModal(false)} />}
    </>
  );
}

function ElderModal({ close }) {
  return (
    <div className="modal-backdrop">
      <form
        className="modal"
        onSubmit={(e) => {
          e.preventDefault();
          close();
        }}
      >
        <button type="button" className="close" onClick={close}>
          ×
        </button>
        <p className="eyebrow teal">NOVO PERFIL</p>
        <h2>Adicionar idoso</h2>
        <div className="form-grid">
          <label>
            Nome completo
            <input required placeholder="Ex.: Maria da Silva Costa" />
          </label>
          <label>
            Data de nascimento
            <input type="date" required />
          </label>
          <label>
            Parentesco
            <select defaultValue="">
              <option value="" disabled>
                Selecione
              </option>
              <option>Mãe</option>
              <option>Pai</option>
              <option>Avó / Avô</option>
              <option>Outro</option>
            </select>
          </label>
          <label>
            Contato de emergência
            <input placeholder="(00) 00000-0000" />
          </label>
        </div>
        <label>
          Observações de saúde
          <textarea placeholder="Alergias, restrições ou informações importantes..." />
        </label>
        <div className="modal-actions">
          <button type="button" className="outline" onClick={close}>
            Cancelar
          </button>
          <button className="primary">Salvar perfil</button>
        </div>
      </form>
    </div>
  );
}

function Medications() {
  const [modal, setModal] = useState(false);
  return (
    <>
      <PageTitle
        title="Medicamentos"
        subtitle="Cadastre e acompanhe os medicamentos da Dona Maria."
        action={
          <button className="primary" onClick={() => setModal(true)}>
            + Adicionar medicamento
          </button>
        }
      />
      <Card>
        <div className="section-heading">
          <div>
            <h2>Medicamentos em uso</h2>
            <p>3 medicamentos cadastrados</p>
          </div>
          <input className="small-input" placeholder="Buscar medicamento" />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Medicamento</th>
                <th>Dosagem</th>
                <th>Horários</th>
                <th>Estoque</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {medications.map((m) => (
                <tr key={m.id}>
                  <td>
                    <span className={`med-icon ${m.color}`}>▣</span>
                    <strong>{m.name}</strong>
                    <small>Uso contínuo</small>
                  </td>
                  <td>
                    {m.dose}
                    <small>1 comprimido</small>
                  </td>
                  <td>
                    <Badge>{m.time}</Badge>
                  </td>
                  <td>
                    <div className="stock">
                      <span>
                        <i
                          style={{ width: `${Math.min(100, m.stock * 5)}%` }}
                        ></i>
                      </span>
                      {m.stock} un.
                    </div>
                  </td>
                  <td>
                    <Badge kind={m.stock <= 5 ? "warning" : "success"}>
                      {m.stock <= 5 ? "Estoque baixo" : "Em dia"}
                    </Badge>
                  </td>
                  <td>
                    <button className="dots">•••</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      {modal && <MedicationModal close={() => setModal(false)} />}
    </>
  );
}
function MedicationModal({ close }) {
  return (
    <div className="modal-backdrop">
      <form
        className="modal"
        onSubmit={(e) => {
          e.preventDefault();
          close();
        }}
      >
        <button type="button" className="close" onClick={close}>
          ×
        </button>
        <p className="eyebrow teal">NOVO MEDICAMENTO</p>
        <h2>Adicionar medicamento</h2>
        <div className="form-grid">
          <label>
            Nome do medicamento
            <input required placeholder="Ex.: Losartana" />
          </label>
          <label>
            Dosagem
            <input required placeholder="Ex.: 50 mg" />
          </label>
          <label>
            Quantidade atual
            <input type="number" min="0" placeholder="Ex.: 30" />
          </label>
          <label>
            Tipo
            <select>
              <option>Comprimido</option>
              <option>Cápsula</option>
              <option>Gotas</option>
              <option>Outro</option>
            </select>
          </label>
        </div>
        <label>
          Orientações
          <textarea placeholder="Ex.: tomar após o café da manhã" />
        </label>
        <div className="modal-actions">
          <button type="button" className="outline" onClick={close}>
            Cancelar
          </button>
          <button className="primary">Salvar medicamento</button>
        </div>
      </form>
    </div>
  );
}

function Schedule() {
  return (
    <>
      <PageTitle
        title="Rotina e horários"
        subtitle="Organize os horários de administração dos medicamentos."
        action={<button className="primary">+ Novo horário</button>}
      />
      <div className="schedule-layout">
        <Card>
          <div className="section-heading">
            <div>
              <h2>Agenda semanal</h2>
              <p>20 a 26 de agosto</p>
            </div>
            <div className="week-nav">
              <button>‹</button>
              <button>Hoje</button>
              <button>›</button>
            </div>
          </div>
          <div className="weekdays">
            {[
              "SEG 18",
              "TER 19",
              "QUA 20",
              "QUI 21",
              "SEX 22",
              "SÁB 23",
              "DOM 24",
            ].map((d, i) => (
              <div className={i === 3 ? "today" : ""} key={d}>
                {d}
                <strong>{i === 3 ? "Hoje" : ""}</strong>
              </div>
            ))}
          </div>
          <div className="agenda">
            <div>
              <span>08:00</span>
              <b className="event blue">
                Losartana
                <br />
                <small>50 mg</small>
              </b>
            </div>
            <div>
              <span>12:00</span>
              <b className="event orange">
                Metformina
                <br />
                <small>850 mg</small>
              </b>
            </div>
            <div>
              <span>20:00</span>
              <b className="event purple">
                Sinvastatina
                <br />
                <small>20 mg</small>
              </b>
            </div>
          </div>
        </Card>
        <Card className="routine-side">
          <h2>Próximo horário</h2>
          <p className="next-time">12:00</p>
          <strong>Metformina 850 mg</strong>
          <p className="muted">Em aproximadamente 1h 25min</p>
          <hr />
          <h3>Regras da rotina</h3>
          <ul>
            <li>Janela de tolerância: 30 min</li>
            <li>Alerta ao cuidador após atraso</li>
            <li>Notificação pelo Telegram ativa</li>
          </ul>
          <button className="outline wide">Editar preferências</button>
        </Card>
      </div>
    </>
  );
}

function Dispenser() {
  return (
    <>
      <PageTitle
        title="Dispensador inteligente"
        subtitle="Acompanhe o dispositivo conectado à Dona Maria."
      />
      <div className="dispenser-grid">
        <Card className="device-card">
          <div className="device-status">
            <div>
              <span className="device-dot"></span>
              <strong>Online e funcionando</strong>
              <p>Última sincronização: há 2 minutos</p>
            </div>
            <Badge kind="success">Conectado</Badge>
          </div>
          <div className="device-visual">
            <div className="dispenser-box">
              <span className="screen">12:00</span>
              <i></i>
              <i></i>
              <i></i>
            </div>
            <div>
              <h2>Dispensador MONI #001</h2>
              <p>Conectado via Wi-Fi</p>
              <button className="outline">Ver detalhes técnicos</button>
            </div>
          </div>
          <hr />
          <div className="device-foot">
            <span>
              Bateria <strong>86%</strong>
            </span>
            <span>
              Wi-Fi <strong>Excelente</strong>
            </span>
            <span>
              Próxima liberação <strong>12:00</strong>
            </span>
          </div>
        </Card>
        <Card>
          <div className="section-heading">
            <div>
              <h2>Compartimentos</h2>
              <p>Verifique os níveis de cada medicamento.</p>
            </div>
            <button className="text-button">Atualizar ↻</button>
          </div>
          {medications.map((m, i) => (
            <div className="compartment" key={m.id}>
              <span className={`comp-number ${m.color}`}>{i + 1}</span>
              <div>
                <strong>{m.name}</strong>
                <p>{m.dose}</p>
              </div>
              <div className="comp-stock">
                <span>
                  <i style={{ width: `${m.stock * 5}%` }}></i>
                </span>
                <strong>{m.stock} de 20 un.</strong>
              </div>
              <Badge kind={m.stock <= 5 ? "warning" : "success"}>
                {m.stock <= 5 ? "Reabastecer" : "Normal"}
              </Badge>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}

function History() {
  const [filter, setFilter] = useState("Todos");
  const rows = useMemo(
    () =>
      [
        {
          date: "Hoje, 08:03",
          med: "Losartana Potássica",
          dose: "50 mg",
          result: "Retirado no horário",
          kind: "success",
        },
        {
          date: "Ontem, 20:04",
          med: "Sinvastatina",
          dose: "20 mg",
          result: "Retirado no horário",
          kind: "success",
        },
        {
          date: "Ontem, 12:42",
          med: "Metformina",
          dose: "850 mg",
          result: "Retirado com atraso",
          kind: "warning",
        },
        {
          date: "Ontem, 08:01",
          med: "Losartana Potássica",
          dose: "50 mg",
          result: "Retirado no horário",
          kind: "success",
        },
        {
          date: "18 ago, 20:00",
          med: "Sinvastatina",
          dose: "20 mg",
          result: "Não confirmado",
          kind: "danger",
        },
      ].filter((r) => filter === "Todos" || r.kind === filter),
    [filter],
  );
  return (
    <>
      <PageTitle
        title="Histórico de administrações"
        subtitle="Registros de retirada identificados pelo dispensador."
      />
      <div className="history-summary">
        <Card>
          <small>Adesão nos últimos 7 dias</small>
          <strong>92%</strong>
          <div className="progress">
            <i style={{ width: "92%" }} />
          </div>
        </Card>
        <Card>
          <small>Registros no período</small>
          <strong>20</strong>
          <p className="online">↑ 3% em relação à semana anterior</p>
        </Card>
        <Card>
          <small>Irregularidades</small>
          <strong>2</strong>
          <p className="warning-text">Requerem acompanhamento</p>
        </Card>
      </div>
      <Card>
        <div className="section-heading">
          <div>
            <h2>Registros recentes</h2>
            <p>20 de agosto de 2026</p>
          </div>
          <div className="filter-pills">
            {["Todos", "success", "warning", "danger"].map((v) => (
              <button
                key={v}
                className={filter === v ? "selected" : ""}
                onClick={() => setFilter(v)}
              >
                {v === "Todos"
                  ? "Todos"
                  : v === "success"
                    ? "No horário"
                    : v === "warning"
                      ? "Com atraso"
                      : "Não confirmados"}
              </button>
            ))}
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Data e hora</th>
                <th>Medicamento</th>
                <th>Dosagem</th>
                <th>Registro</th>
                <th>Origem</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.date + r.med}>
                  <td>
                    <strong>{r.date}</strong>
                  </td>
                  <td>{r.med}</td>
                  <td>{r.dose}</td>
                  <td>
                    <Badge kind={r.kind}>
                      {r.kind === "success"
                        ? "✓ "
                        : r.kind === "warning"
                          ? "! "
                          : "× "}
                      {r.result}
                    </Badge>
                  </td>
                  <td>
                    <small>▣ Dispensador</small>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

function Alerts({ alerts, setAlerts }) {
  const dismiss = (id) => setAlerts(alerts.filter((a) => a.id !== id));
  return (
    <>
      <PageTitle
        title="Alertas e notificações"
        subtitle="Acompanhe situações importantes da rotina medicamentosa."
        action={
          <button className="outline" onClick={() => setAlerts([])}>
            Marcar todos como lidos
          </button>
        }
      />
      <div className="alert-preferences">
        <span>♧</span>
        <div>
          <strong>Notificações pelo Telegram estão ativas</strong>
          <p>Você receberá alertas importantes diretamente no aplicativo.</p>
        </div>
        <button className="outline">Gerenciar</button>
      </div>
      <div className="alerts-list">
        {alerts.length ? (
          alerts.map((a) => (
            <Card className="alert-card" key={a.id}>
              <span className={`alert-symbol ${a.type}`}>
                {a.type === "info" ? "i" : "!"}
              </span>
              <div className="alert-content">
                <div>
                  <Badge kind={a.type}>
                    {a.type === "danger"
                      ? "Atenção necessária"
                      : a.type === "warning"
                        ? "Estoque"
                        : "Dispositivo"}
                  </Badge>
                  <small>{a.time}</small>
                </div>
                <h2>{a.title}</h2>
                <p>{a.text}</p>
                <button className="text-button">Ver detalhes →</button>
              </div>
              <button
                className="dismiss"
                aria-label="Dispensar alerta"
                onClick={() => dismiss(a.id)}
              >
                ×
              </button>
            </Card>
          ))
        ) : (
          <Card className="empty">
            <span>✓</span>
            <h2>Tudo em ordem!</h2>
            <p>Não há alertas pendentes no momento.</p>
          </Card>
        )}
      </div>
    </>
  );
}

function Health() {
  return (
    <>
      <PageTitle
        title="Informações de saúde"
        subtitle="Dados importantes para o acompanhamento da Dona Maria."
        action={<button className="primary">+ Adicionar informação</button>}
      />

      <div className="health-grid">
        <Card>
          <h2>Resumo do perfil</h2>

          <div className="health-photo-row">
            <div className="elder-photo large">MC</div>

            <div>
              <strong>Maria da Silva Costa</strong>
              <p>78 anos · Tipo sanguíneo O+</p>
            </div>
          </div>

          <hr />

          <dl>
            <dt>Alergias</dt>
            <dd>Penicilina</dd>

            <dt>Contato de emergência</dt>
            <dd>João Costa · (11) 99999-9999</dd>

            <dt>Plano de saúde</dt>
            <dd>Particular</dd>
          </dl>

          <button className="outline wide">Editar informações</button>
        </Card>

        <div>
          <Card>
            <div className="section-heading">
              <div>
                <h2>Condições de saúde</h2>
                <p>Condições acompanhadas</p>
              </div>

              <button className="text-button">Editar</button>
            </div>

            <div className="health-tags">
              <Badge kind="danger">Hipertensão</Badge>
              <Badge kind="warning">Diabetes tipo 2</Badge>
            </div>
          </Card>

          <Card>
            <div className="section-heading">
              <div>
                <h2>Observações importantes</h2>
              </div>

              <button className="text-button">Editar</button>
            </div>

            <p className="note">
              Dona Maria possui boa autonomia. Em caso de tontura ou mal-estar
              após a administração, entrar em contato com o Dr. Ricardo Almeida.
            </p>

            <small>Atualizado em 12 de agosto de 2026</small>
          </Card>
        </div>
      </div>
    </>
  );
}
export default function App() {
  const [logged, setLogged] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [alerts, setAlerts] = useState(initialAlerts);
  if (!logged) return <Login onLogin={() => setLogged(true)} />;
  const screens = {
    dashboard: <Dashboard setPage={setPage} />,
    elders: <Elders />,
    medications: <Medications />,
    schedule: <Schedule />,
    dispenser: <Dispenser />,
    history: <History />,
    alerts: <Alerts alerts={alerts} setAlerts={setAlerts} />,
    health: <Health />,
  };
  return (
    <Shell page={page} setPage={setPage} unread={alerts.length}>
      {screens[page]}
    </Shell>
  );
}
