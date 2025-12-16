import { useState, useEffect } from 'react';
import { ClienteDAO } from '../objects/dao/ClienteDAO';
import { Cliente } from '../objects/models/Cliente';
import ListaItem from '../components/ListaItem';

export default function ClientesPage() {
  const [clientes, setClientes] = useState([]);

  const [idEditando, setIdEditando] = useState(null);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  const dao = new ClienteDAO();

  useEffect(() => {
    carregar();
  }, []);

  const carregar = async () => {
    setClientes(await dao.findAll());
  };

  const handleEditar = (c) => {
    setIdEditando(c.id);
    setNome(c.nome);
    setEmail(c.email);
    setTelefone(c.telefone);
  };

  const handleExcluir = async (id) => {
    if (confirm('Tem certeza que deseja excluir este cliente?')) {
      await dao.delete(id);
      carregar();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clienteModel = new Cliente(idEditando, nome, email, telefone);

    try {
      if (idEditando) {
        await dao.update(clienteModel);
        alert('Cliente atualizado!');
      } else {
        await dao.create(clienteModel);
        alert('Cliente cadastrado!');
      }

      setIdEditando(null);
      setNome('');
      setEmail('');
      setTelefone('');
      carregar();
    } catch (error) {
      alert('Erro ao salvar. Verifique se o email já existe.');
    }
  };

  return (
    <div>
      <h2>🧑 Gerenciar Clientes</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          background: '#e3f2fd',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '20px',
        }}
      >
        <h3>{idEditando ? '✏️ Editando Cliente' : '➕ Novo Cliente'}</h3>

        <div style={{ marginBottom: 10 }}>
          <label
            htmlFor="cliente_nome"
            style={{ display: 'block', marginBottom: '5px' }}
          >
            Nome Completo:
          </label>
          <input
            id="cliente_nome"
            name="nome"
            placeholder="Ex: João Silva"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            style={{ width: '97.5%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label
            htmlFor="cliente_email"
            style={{ display: 'block', marginBottom: '5px' }}
          >
            E-mail:
          </label>
          <input
            id="cliente_email"
            name="email"
            placeholder="Ex: joao@email.com"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '97.5%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label
            htmlFor="cliente_telefone"
            style={{ display: 'block', marginBottom: '5px' }}
          >
            Telefone:
          </label>
          <input
            id="cliente_telefone"
            name="telefone"
            placeholder="Ex: (11) 99999-9999"
            required
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            style={{ width: '97.5%', padding: '8px' }}
          />
        </div>

        <div style={{ marginTop: 10 }}>
          <button
            type="submit"
            style={{
              background: idEditando ? '#ffc107' : '#007bff',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              cursor: 'pointer',
            }}
          >
            {idEditando ? 'Salvar Alterações' : 'Cadastrar Cliente'}
          </button>

          {idEditando && (
            <button
              type="button"
              onClick={() => {
                setIdEditando(null);
                setNome('');
                setEmail('');
                setTelefone('');
              }}
              style={{ marginLeft: 10, padding: '10px', cursor: 'pointer' }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <h3>Lista de Clientes</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {Array.isArray(clientes) ? (
          clientes.length > 0 ? (
            clientes.map((c) => (
              <ListaItem
                key={c.id}
                titulo={c.nome}
                subTitulo={`📧 ${c.email} | 📞 ${c.telefone}`}
                onEditar={() => handleEditar(c)}
                onExcluir={() => handleExcluir(c.id)}
              />
            ))
          ) : (
            <p style={{ color: '#666', textAlign: 'center' }}>
              Nenhum cliente cadastrado.
            </p>
          )
        ) : (
          <p
            style={{
              color: 'red',
              textAlign: 'center',
              background: '#ffe6e6',
              padding: '10px',
            }}
          >
            ⚠️ Erro ao carregar clientes. O Backend pode estar offline.
          </p>
        )}
      </ul>
    </div>
  );
}
