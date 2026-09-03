export const medications = [
  { id: 1, name: "Losartana Potássica", dose: "50 mg", time: "08:00", stock: 12, status: "Tomado", color: "blue" },
  { id: 2, name: "Metformina", dose: "850 mg", time: "12:00", stock: 4, status: "Pendente", color: "orange" },
  { id: 3, name: "Sinvastatina", dose: "20 mg", time: "20:00", stock: 18, status: "Agendado", color: "purple" },
];

export const initialAlerts = [
  { id: 1, type: "warning", title: "Medicamento próximo do fim", text: "Metformina terá estoque para apenas 2 dias.", time: "Hoje, 09:12" },
  { id: 2, type: "danger", title: "Possível irregularidade", text: "A retirada das 12:00 ainda não foi registrada.", time: "Hoje, 12:35" },
  { id: 3, type: "info", title: "Dispensador conectado", text: "O dispositivo da Dona Maria está online.", time: "Hoje, 08:01" },
];

export const nav = [
  ["dashboard", "⌂", "Visão geral"],
  ["elders", "♙", "Idosos"],
  ["medications", "⊞", "Medicamentos"],
  ["schedule", "◷", "Rotina e horários"],
  ["dispenser", "▣", "Dispensador"],
  ["history", "≡", "Histórico"],
  ["alerts", "♧", "Alertas"],
  ["health", "♡", "Saúde"],
];
