import { API_BASE_URL } from '../ApiConfig';

export class PacoteDAO {
  async findAll() {
    const response = await fetch(`${API_BASE_URL}/pacotes`);
    if (!response.ok) return [];
    return await response.json();
  }

  async create(pacoteModel) {
    const response = await fetch(`${API_BASE_URL}/pacotes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pacoteModel),
    });
    return await response.json();
  }

  async delete(id) {
    await fetch(`${API_BASE_URL}/pacotes/${id}`, { method: 'DELETE' });
  }

  async update(pacoteModel) {
    const response = await fetch(`${API_BASE_URL}/pacotes/${pacoteModel.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pacoteModel),
    });
    return await response.json();
  }
}
