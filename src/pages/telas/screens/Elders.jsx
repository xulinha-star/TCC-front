import { useState } from "react";
import { api } from "../../../services/api.js";
import { Badge, Card, ElderAvatar, PageTitle } from "../components/ui.jsx";

// Usado para cadastrar (sem elder) e editar (com elder) um idoso
export function ElderModal({ user, elder, close, onSaved }) {
  const [form, setForm] = useState({
    ido_nome: elder?.nome || "",
    ido_idade: elder?.idade ?? "",
    ido_peso: elder?.peso ?? "",
    ido_altura: elder?.altura ?? "",
    ido_doenca: elder?.doenca || "",
  });
  const [foto, setFoto] = useState(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      const dados = {
        ...form,
        ido_idade: form.ido_idade === "" ? null : Number(form.ido_idade),
        ido_peso: form.ido_peso === "" ? null : Number(form.ido_peso),
        ido_altura: form.ido_altura === "" ? null : Number(form.ido_altura),
      };
      let id = elder?.id;
      if (id) await api.idosos.editar(id, dados);
      else id = (await api.idosos.cadastrar({ ...dados, id_usuario: user.id })).id_idoso;
      if (foto) await api.idosos.enviarFoto(id, foto);
      await onSaved(id);
      close();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={submit}>
        <button type="button" className="close" onClick={close}>×</button>
        <p className="eyebrow teal">{elder ? "EDITAR PERFIL" : "NOVO PERFIL"}</p>
        <h2>{elder ? "Editar idoso" : "Adicionar idoso"}</h2>
        <div className="form-grid">
          <label>Nome completo<input name="ido_nome" value={form.ido_nome} onChange={change} required placeholder="Ex.: Maria da Silva Costa" /></label>
          <label>Idade<input name="ido_idade" type="number" min="0" value={form.ido_idade} onChange={change} required placeholder="Ex.: 78" /></label>
          <label>Peso (kg)<input name="ido_peso" type="number" step="0.01" min="0" value={form.ido_peso} onChange={change} placeholder="Ex.: 65.5" /></label>
          <label>Altura (m)<input name="ido_altura" type="number" step="0.01" min="0" value={form.ido_altura} onChange={change} placeholder="Ex.: 1.62" /></label>
        </div>
        <label>Condições de saúde<textarea name="ido_doenca" value={form.ido_doenca} onChange={change} placeholder="Ex.: Hipertensão, diabetes..." /></label>
        <label>Foto (opcional)<input type="file" accept="image/png,image/jpeg,image/gif" onChange={(event) => setFoto(event.target.files[0] || null)} /></label>
        {error && <p className="form-error">{error}</p>}
        <div className="modal-actions"><button type="button" className="outline" onClick={close}>Cancelar</button><button className="primary" disabled={sending}>{sending ? "Salvando..." : "Salvar perfil"}</button></div>
      </form>
    </div>
  );
}

export function Elders({ user, elder, elders, setPage, selectElder, reloadElders }) {
  const [modal, setModal] = useState(false);
  const [search, setSearch] = useState("");

  const lista = elders.filter((idoso) => idoso.nome.toLowerCase().includes(search.toLowerCase()));

  const verPerfil = (id) => {
    selectElder(id);
    setPage("health");
  };

  const saved = async (id) => {
    await reloadElders();
    selectElder(id);
  };

  const remove = async (idoso) => {
    if (!confirm(`Excluir ${idoso.nome}?\n\nO perfil, os medicamentos, os horários e os alertas dele(a) também serão apagados. Essa ação não pode ser desfeita.`)) return;
    try {
      // O back apaga tudo junto (alertas, horários, medicamentos e o perfil)
      await api.idosos.deletar(idoso.id);
      await reloadElders();
    } catch (err) {
      alert(`Não foi possível excluir ${idoso.nome}: ${err.message}`);
    }
  };

  return (
    <>
      <PageTitle title="Idosos" subtitle={elders.length ? "Gerencie os perfis das pessoas monitoradas." : "Cadastre a primeira pessoa que você acompanha."} action={<button className="primary" onClick={() => setModal(true)}>+ Adicionar idoso</button>} />
      <div className="toolbar"><input placeholder="Buscar por nome..." value={search} onChange={(event) => setSearch(event.target.value)} /></div>
      <div className="elder-grid">
        {lista.map((idoso) => (
          <Card className="elder-card" key={idoso.id}>
            <button className="elder-delete" title="Excluir idoso" aria-label={`Excluir ${idoso.nome}`} onClick={() => remove(idoso)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" />
              </svg>
            </button>
            <div className="elder-card-top"><ElderAvatar elder={idoso} large /><Badge kind={idoso.id === elder?.id ? "success" : "neutral"}>{idoso.id === elder?.id ? "● Selecionado" : "Monitorado"}</Badge></div>
            <h2>{idoso.nome}</h2><p>{idoso.idade} anos</p><hr />
            <div className="elder-details">
              <span>♡ Condições</span><strong>{idoso.doenca || "Não informado"}</strong>
              <span>⚖ Peso / altura</span><strong>{idoso.peso ?? "—"} kg · {idoso.altura ?? "—"} m</strong>
            </div>
            <button className="outline wide" onClick={() => verPerfil(idoso.id)}>Ver perfil</button>
          </Card>
        ))}
        <button className="add-elder" onClick={() => setModal(true)}><span>+</span>Adicionar novo idoso</button>
      </div>
      {modal && <ElderModal user={user} close={() => setModal(false)} onSaved={saved} />}
    </>
  );
}
