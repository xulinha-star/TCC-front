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

// Dias da semana no mesmo formato do JavaScript (0 = domingo ... 6 = sábado)
export const DIAS_SEMANA = [
  { id: 1, curto: "Seg", nome: "Segunda" },
  { id: 2, curto: "Ter", nome: "Terça" },
  { id: 3, curto: "Qua", nome: "Quarta" },
  { id: 4, curto: "Qui", nome: "Quinta" },
  { id: 5, curto: "Sex", nome: "Sexta" },
  { id: 6, curto: "Sáb", nome: "Sábado" },
  { id: 0, curto: "Dom", nome: "Domingo" },
];

// Opções do select de dias na tela "Rotina e horários"
export const OPCOES_DIAS = [
  { value: "todos", label: "Todos os dias", dias: [0, 1, 2, 3, 4, 5, 6] },
  { value: "semana", label: "Segunda a sexta", dias: [1, 2, 3, 4, 5] },
  { value: "fimdesemana", label: "Sábado e domingo", dias: [0, 6] },
  { value: "personalizado", label: "Escolher os dias...", dias: null },
];

// [1, 3, 5] -> "Seg, Qua, Sex"   |   null -> "Todos os dias"
export const textoDias = (dias) => {
  if (!dias || dias.length === 7) return "Todos os dias";
  const opcao = OPCOES_DIAS.find((op) => op.dias && op.dias.length === dias.length && op.dias.every((d) => dias.includes(d)));
  if (opcao) return opcao.label;
  return DIAS_SEMANA.filter((dia) => dias.includes(dia.id)).map((dia) => dia.curto).join(", ");
};

// O agendamento vale para esse dia da semana?
export const tomaNoDia = (agendamento, diaSemana) => !agendamento.dias || agendamento.dias.includes(diaSemana);
