// Funções de apoio para exibir os dados que vêm do back-end

export const colors = ["blue", "orange", "purple"];

export const LOW_STOCK = 10;

// "08:00:00" -> "08:00"
export const hora = (valor) => (valor ? String(valor).slice(0, 5) : "--:--");

export const minutos = (valor) => {
  const [h, m] = hora(valor).split(":").map(Number);
  return h * 60 + m;
};

export const periodo = (valor) => {
  const h = Number(hora(valor).slice(0, 2));
  return h < 12 ? "manhã" : h < 18 ? "tarde" : "noite";
};

export const dataHora = (valor) => {
  if (!valor) return "—";
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return String(valor);
  const hoje = new Date();
  const ontem = new Date();
  ontem.setDate(hoje.getDate() - 1);
  const horario = data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  if (data.toDateString() === hoje.toDateString()) return `Hoje, ${horario}`;
  if (data.toDateString() === ontem.toDateString()) return `Ontem, ${horario}`;
  return `${data.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}, ${horario}`;
};

export const iniciais = (nome = "") =>
  nome
    .split(" ")
    .filter(Boolean)
    .filter((_, i, arr) => i === 0 || i === arr.length - 1)
    .map((parte) => parte[0].toUpperCase())
    .join("");

export const primeiroNome = (nome = "") => nome.split(" ")[0];

// Situação de um agendamento para exibir na tela
export function situacao(agendamento) {
  if (agendamento.retirado) {
    const atraso = agendamento.horarioRetirada
      ? (new Date(agendamento.horarioRetirada).getHours() * 60 + new Date(agendamento.horarioRetirada).getMinutes()) -
        minutos(agendamento.horarioPrevisto)
      : 0;
    return atraso > 30
      ? { label: "Retirado com atraso", short: "Tomado", kind: "warning", line: "tomado" }
      : { label: "Retirado no horário", short: "Tomado", kind: "success", line: "tomado" };
  }
  const status = (agendamento.status || "").toLowerCase();
  if (status.includes("atras")) return { label: "Não confirmado", short: "Atrasado", kind: "danger", line: "pendente" };
  if (status.includes("pend")) return { label: "Aguardando retirada", short: "Pendente", kind: "warning", line: "pendente" };
  return { label: agendamento.status || "Agendado", short: agendamento.status || "Agendado", kind: "neutral", line: "" };
}

export const tipoAlerta = (gravidade = "") => {
  const g = gravidade.toLowerCase();
  return g.startsWith("alt") ? "danger" : g.startsWith("m") ? "warning" : "info";
};
