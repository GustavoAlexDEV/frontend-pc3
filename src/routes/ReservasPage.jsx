import { useState, useEffect } from 'react';
import { ReservaDAO } from '../objects/dao/ReservaDAO';
import { ClienteDAO } from '../objects/dao/ClienteDAO';
import { PacoteDAO } from '../objects/dao/PacoteDAO';
import { Reserva } from '../objects/models/Reserva';

export default function ReservasPage() {
  const [reservas, setReservas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [pacotes, setPacotes] = useState([]);

  const [idEditando, setIdEditando] = useState(null);
  const [clienteSelecionado, setClienteSelecionado] = useState('');
  const [pacoteSelecionado, setPacoteSelecionado] = useState('');
  const [valor, setValor] = useState('');

  const reservaDAO = new ReservaDAO();
  const clienteDAO = new ClienteDAO();
  const pacoteDAO = new PacoteDAO();

  useEffect(() => {
    carregarTudo();
  }, []);

  const carregarTudo = async () => {
    try {
      const [listaReservas, listaClientes, listaPacotes] = await Promise.all([
        reservaDAO.findAllEnriched(),
        clienteDAO.findAll(),
        pacoteDAO.findAll(),
      ]);

      setReservas(listaReservas);
      setClientes(listaClientes);
      setPacotes(listaPacotes);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      setReservas([]);
    }
  };

  const handlePacoteChange = (idPacote) => {
    setPacoteSelecionado(idPacote);
    const pacoteEncontrado = pacotes.find((p) => p.id === idPacote);
    if (pacoteEncontrado) {
      setValor(pacoteEncontrado.preco);
    }
  };

  const handleEditar = (r) => {
    setIdEditando(r.id);
    setClienteSelecionado(r.cliente?.id || r.clienteId);
    setPacoteSelecionado(r.pacote?.id || r.pacoteId);
    setValor(r.valorPago);
  };

  const handleExcluir = async (id) => {
    if (confirm('Cancelar esta reserva?')) {
      await reservaDAO.delete(id);
      carregarTudo();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!clienteSelecionado || !pacoteSelecionado) {
      alert('Selecione Cliente e Pacote');
      return;
    }

    const reserva = {
      id: idEditando,
      clienteId: clienteSelecionado,
      pacoteId: pacoteSelecionado,
      valorPago: valor,
    };

    if (idEditando) {
      await reservaDAO.update(idEditando, reserva);
      alert('Reserva alterada!');
    } else {
      await reservaDAO.create(reserva);
      alert('Reserva criada!');
    }

    setIdEditando(null);
    setClienteSelecionado('');
    setPacoteSelecionado('');
    setValor('');
    carregarTudo();
  };

  return (
    <div>
      <h2>📄 Gerenciar Reservas</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          background: '#e8f5e9',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '20px',
        }}
      >
        <h3>{idEditando ? '✏️ Alterar Reserva' : '➕ Nova Reserva'}</h3>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
          }}
        >
          <div>
            <label htmlFor="reserva_cliente">Cliente:</label>
            <select
              id="reserva_cliente"
              name="clienteId"
              value={clienteSelecionado}
              onChange={(e) => setClienteSelecionado(e.target.value)}
              style={{ width: '100%', padding: '8px' }}
              required
            >
              <option value="">Selecione um cliente...</option>
              {Array.isArray(clientes) &&
                clientes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label htmlFor="reserva_pacote">Pacote:</label>
            <select
              id="reserva_pacote"
              name="pacoteId"
              value={pacoteSelecionado}
              onChange={(e) => handlePacoteChange(e.target.value)}
              style={{ width: '100%', padding: '8px' }}
              required
            >
              <option value="">Selecione um pacote...</option>
              {Array.isArray(pacotes) &&
                pacotes.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.destino} (R$ {p.preco})
                  </option>
                ))}
            </select>
          </div>
        </div>

        <div style={{ marginTop: '10px' }}>
          <label htmlFor="reserva_valor">Valor Final (R$):</label>
          <input
            id="reserva_valor"
            name="valorPago"
            type="number"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            style={{ width: '200px', padding: '8px', display: 'block' }}
          />
        </div>

        <button
          type="submit"
          style={{
            marginTop: '15px',
            padding: '10px 20px',
            background: idEditando ? '#ffc107' : 'green',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {idEditando ? 'Salvar Alterações' : 'Confirmar Reserva'}
        </button>

        {idEditando && (
          <button
            type="button"
            onClick={() => {
              setIdEditando(null);
              setClienteSelecionado('');
              setPacoteSelecionado('');
              setValor('');
            }}
            style={{ marginLeft: '10px', padding: '10px' }}
          >
            Cancelar Edição
          </button>
        )}
      </form>

      <table
        border="1"
        width="100%"
        style={{ borderCollapse: 'collapse', background: 'white' }}
      >
        <thead style={{ background: '#333', color: 'white' }}>
          <tr>
            <th style={{ padding: '10px' }}>Cliente</th>
            <th style={{ padding: '10px' }}>Destino</th>
            <th style={{ padding: '10px' }}>Valor</th>
            <th style={{ padding: '10px' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(reservas) ? (
            reservas.length > 0 ? (
              reservas.map((r) => (
                <tr key={r.id}>
                  <td style={{ padding: '10px' }}>
                    {r.cliente ? r.cliente.nome : '🚫 Cliente Removido'}
                  </td>
                  <td style={{ padding: '10px' }}>
                    {r.pacote ? r.pacote.destino : '🚫 Pacote Removido'}
                  </td>
                  <td style={{ padding: '10px' }}>R$ {r.valorPago}</td>
                  <td style={{ padding: '10px', textAlign: 'center' }}>
                    <button
                      onClick={() => handleEditar(r)}
                      style={{ marginRight: '5px', cursor: 'pointer' }}
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleExcluir(r.id)}
                      style={{
                        background: 'red',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '2px 8px',
                      }}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: 20 }}>
                  Nenhuma reserva encontrada.
                </td>
              </tr>
            )
          ) : (
            <tr>
              <td
                colSpan="4"
                style={{
                  textAlign: 'center',
                  padding: 20,
                  color: 'red',
                  background: '#ffe6e6',
                }}
              >
                ⚠️ Erro ao carregar reservas. Verifique a conexão com o Banco de
                Dados.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
