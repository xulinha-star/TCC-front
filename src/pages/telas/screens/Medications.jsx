import { useState } from "react";
import { api } from "../../../services/api.js";
import { useApi } from "../../../services/useApi.js";
import { colors, hora, LOW_STOCK } from "../format.js";
import { Badge, Card, PageTitle, Status } from "../components/ui.jsx";

// Usado para cadastrar (sem medication) e editar (com medication)
function MedicationModal({ elder, medication, close, onSaved }) {
  const [form, setForm] = useState({
    med_nome: medication?.nome || "",
    med_dosagem: medication?.dosagem || "",
    med_qtdisp: medication?.quantidade ?? "",
    med_horario: medication ? hora(medication.horario) : "",
  });
  const [imagem, setImagem] = useState(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      const dados = { ...form, med_qtdisp: Number(form.med_qtdisp) || 0, med_horario: `${form.med_horario}:00` };
      let id = medication?.id;
      if (id) await api.medicamentos.editar(id, dados);
      else id = (await api.medicamentos.cadastrar({ ...dados, id_idoso: elder.id })).id_medic;
      if (imagem) await api.medicamentos.enviarImagem(id, imagem);
      await onSaved();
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
        <p className="eyebrow teal">{medication ? "EDITAR MEDICAMENTO" : "NOVO MEDICAMENTO"}</p>
        <h2>{medication ? "Editar medicamento" : "Adicionar medicamento"}</h2>
        <div className="form-grid">
          <label>Nome do medicamento<input name="med_nome" value={form.med_nome} onChange={change} required placeholder="Ex.: Losartana" /></label>
          <label>Dosagem<input name="med_dosagem" value={form.med_dosagem} onChange={change} required placeholder="Ex.: 50 mg" /></label>
          <label>Quantidade atual<input name="med_qtdisp" type="number" min="0" value={form.med_qtdisp} onChange={change} placeholder="Ex.: 30" /></label>
          <label>Horário<input name="med_horario" type="time" value={form.med_horario} onChange={change} required /></label>
        </div>
        <label>Imagem (opcional)<input type="file" accept="image/png,image/jpeg,image/gif" onChange={(event) => setImagem(event.target.files[0] || null)} /></label>
        {error && <p className="form-error">{error}</p>}
        <div className="modal-actions"><button type="button" className="outline" onClick={close}>Cancelar</button><button className="primary" disabled={sending}>{sending ? "Salvando..." : "Salvar medicamento"}</button></div>
      </form>
    </div>
  );
}

export function Medications({ elder }) {
  const [modal, setModal] = useState(null); // null | "novo" | medicamento
  const [search, setSearch] = useState("");
  const { data, loading, error, reload } = useApi(() => api.medicamentos.pesquisar(elder.id), [elder.id]);

  const medicamentos = (data || []).filter((med) => med.nome.toLowerCase().includes(search.toLowerCase()));

  const remove = async (med) => {
    if (!confirm(`Excluir ${med.nome}?`)) return;
    try {
      await api.medicamentos.deletar(med.id);
      reload();
    } catch (err) {
      // O banco não deixa excluir medicamento que já tem agendamento
      alert(`Não foi possível excluir: ${err.message}`);
    }
  };

  return (
    <>
      <PageTitle title="Medicamentos" subtitle={`Cadastre e acompanhe os medicamentos de ${elder.nome}.`} action={<button className="primary" onClick={() => setModal("novo")}>+ Adicionar medicamento</button>} />
      <Card>
        <div className="section-heading"><div><h2>Medicamentos em uso</h2><p>{data?.length ?? 0} medicamento(s) cadastrado(s)</p></div><input className="small-input" placeholder="Buscar medicamento" value={search} onChange={(event) => setSearch(event.target.value)} /></div>
        {loading || error ? <Status loading={loading} error={error} onRetry={reload} /> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Medicamento</th><th>Dosagem</th><th>Horário</th><th>Estoque</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {medicamentos.map((med, index) => (
                  <tr key={med.id}>
                    <td><span className={`med-icon ${colors[index % colors.length]}`}>▣</span><strong>{med.nome}</strong><small>Uso contínuo</small></td>
                    <td>{med.dosagem}<small>1 unidade</small></td>
                    <td><Badge>{hora(med.horario)}</Badge></td>
                    <td><div className="stock"><span><i style={{ width: `${Math.min(100, (med.quantidade / 60) * 100)}%` }}></i></span>{med.quantidade} un.</div></td>
                    <td><Badge kind={med.quantidade <= LOW_STOCK ? "warning" : "success"}>{med.quantidade <= LOW_STOCK ? "Estoque baixo" : "Em dia"}</Badge></td>
                    <td>
                      <button className="dots" title="Editar" onClick={() => setModal(med)}>✎</button>
                      <button className="dots" title="Excluir" onClick={() => remove(med)}>×</button>
                    </td>
                  </tr>
                ))}
                {!medicamentos.length && <tr><td colSpan="6"><small>Nenhum medicamento encontrado.</small></td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      {modal && <MedicationModal elder={elder} medication={modal === "novo" ? null : modal} close={() => setModal(null)} onSaved={reload} />}
    </>
  );
}
