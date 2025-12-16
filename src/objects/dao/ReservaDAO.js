import { API_BASE_URL } from '../ApiConfig';

export class ReservaDAO {
  async findAllEnriched() {
    const response = await fetch(`${API_BASE_URL}/reservas`);
    if (!response.ok) return [];
    return await response.json();
  }

  async create(reservaModel) {
    const response = await fetch(`${API_BASE_URL}/reservas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reservaModel),
    });
    return await response.json();
  }

  async delete(id) {
    await fetch(`${API_BASE_URL}/reservas/${id}`, {
      method: 'DELETE',
    });
  }

  // Atualizado para aceitar (id, dados) conforme a página usa agora
  async update(id, reservaModel) {
    const response = await fetch(`${API_BASE_URL}/reservas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reservaModel),
    });
    return await response.json();
  }
}
