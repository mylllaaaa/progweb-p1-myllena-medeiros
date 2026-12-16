import { api } from '../api.js';

const ehInteiroPositivo = (valor) => Number.isInteger(valor) && valor >= 1;

function preparar({ livroId, usuarioId }) {
  if (!livroId) throw new Error('Selecione o livro.');
  // Formulário só entrega string: convertemos antes de enviar
  const dados = { livroId: Number(livroId), usuarioId: Number(usuarioId) };
  if (!ehInteiroPositivo(dados.usuarioId)) {
    throw new Error('Informe o ID do usuário (inteiro positivo).');
  }
  return dados;
}

export const playlistService = {
  listar() {
    return api.get('/playlists');
  },

  async criar(dados) {
    return api.post('/playlists', preparar(dados));
  },

  async atualizar(id, dados) {
    return api.put(`/playlists/${id}`, preparar(dados));
  },

  remover(id) {
    return api.delete(`/playlists/${id}`);
  },
};
