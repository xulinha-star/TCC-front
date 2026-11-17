// Endereço do back-end (TCC-back). Pode ser trocado criando um arquivo .env com VITE_API_URL
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function request(path, { method = "GET", query, body } = {}) {
  const url = new URL(path, API_URL);
  Object.entries(query || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
  });

  const isForm = body instanceof FormData;
  let response;
  try {
    response = await fetch(url, {
      method,
      headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
    });
  } catch {
    throw new Error("Não foi possível conectar ao servidor. Verifique se o back-end está rodando.");
  }

  const json = await response.json().catch(() => null);
  // O back sempre responde { sucesso, mensagem, dados }
  if (!response.ok || !json?.sucesso) {
    throw new Error(json?.mensagem || `Erro ${response.status} na requisição.`);
  }
  return json.dados;
}

const enviarImagem = (path, arquivo) => {
  const form = new FormData();
  form.append("img", arquivo);
  return request(path, { method: "PATCH", body: form });
};

export const api = {
  login: (email, senha) => request("/login", { query: { email, senha } }).then((dados) => dados[0]),
  cadastrarUsuario: (dados) => request("/usuarios", { method: "POST", body: dados }),

  usuarios: {
    buscar: (id) => request(`/usuarios/${id}`),
    // usu_senha é opcional: se não for enviada, o back mantém a senha atual
    editar: (id, dados) => request(`/usuarios/${id}`, { method: "PATCH", body: dados }),
    enviarFoto: (id, arquivo) => enviarImagem(`/usuarios/${id}/foto`, arquivo),
  },

  idosos: {
    pesquisar: (nome) => request("/idosos/pesquisa", { query: { nome } }),
    buscar: (id) => request(`/idosos/${id}`),
    cadastrar: (dados) => request("/idosos", { method: "POST", body: dados }),
    editar: (id, dados) => request(`/idosos/${id}`, { method: "PATCH", body: dados }),
    enviarFoto: (id, arquivo) => enviarImagem(`/idosos/${id}/foto`, arquivo),
    deletar: (id) => request(`/idosos/${id}`, { method: "DELETE" }),
  },

  medicamentos: {
    pesquisar: (idoso, nome) => request("/medicamentos/pesquisa", { query: { idoso, nome } }),
    cadastrar: (dados) => request("/medicamentos", { method: "POST", body: dados }),
    editar: (id, dados) => request(`/medicamentos/${id}`, { method: "PATCH", body: dados }),
    deletar: (id) => request(`/medicamentos/${id}`, { method: "DELETE" }),
    enviarImagem: (id, arquivo) => enviarImagem(`/medicamentos/${id}/imagem`, arquivo),
  },

  agendamentos: {
    // limit alto para trazer tudo de uma vez (a paginação do back é por página)
    pesquisar: (filtros = {}) => request("/agendamentos/pesquisa", { query: { limit: 1000, ...filtros } }),
    cadastrar: (dados) => request("/agendamentos", { method: "POST", body: dados }),
    // O back apaga junto os alertas desse agendamento
    deletar: (id) => request(`/agendamentos/${id}`, { method: "DELETE" }),
  },

  alertas: {
    listar: () => request("/alertas"),
  },

  dispensadores: {
    listar: () => request("/dispensadores"),
  },

  suporte: {
    listar: (usuario) => request("/suporte", { query: { usuario } }),
    cadastrar: (dados) => request("/suporte", { method: "POST", body: dados }),
  },

  // Usado no diagnóstico da tela de Ajuda: só verifica se o servidor responde
  ping: async () => {
    try {
      return (await fetch(API_URL)).ok;
    } catch {
      return false;
    }
  },
};
