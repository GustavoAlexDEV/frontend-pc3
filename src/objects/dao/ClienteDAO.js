import { API_BASE_URL } from '../ApiConfig';

export class ClienteDAO {
  async findAll() {
    const response = await fetch(`${API_BASE_URL}/clientes`);
    if (!response.ok) return [];
    return await response.json();
  }

  async create(clienteModel) {
    const response = await fetch(`${API_BASE_URL}/clientes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(clienteModel),
    });
    return await response.json();
  }

  async delete(id) {
    await fetch(`${API_BASE_URL}/clientes/${id}`, { method: 'DELETE' });
  }

  async update(clienteModel) {
    const response = await fetch(
      `${API_BASE_URL}/clientes/${clienteModel.id}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clienteModel),
      }
    );
    return await response.json();
  }
}
