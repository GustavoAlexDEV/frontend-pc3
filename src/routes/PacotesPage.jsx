import { useState, useEffect } from 'react';
import { PacoteDAO } from '../objects/dao/PacoteDAO';
import { Pacote } from '../objects/models/Pacote';
import ListaItem from '../components/ListaItem';

export default function PacotesPage() {
  const [pacotes, setPacotes] = useState([]);

  const [idEditando, setIdEditando] = useState(null);
  const [destino, setDestino] = useState('');
  const [preco, setPreco] = useState('');
  const [ida, setIda] = useState('');
  const [volta, setVolta] = useState('');

  const dao = new PacoteDAO();

  useEffect(() => {
    carregarPacotes();
  }, []);

  const carregarPacotes = async () => {
    const dados = await dao.findAll();
    setPacotes(dados);
  };

  const handleEditar = (pacote) => {
    setIdEditando(pacote.id);
    setDestino(pacote.destino);
    setPreco(pacote.preco);
    setIda(pacote.dataIda ? pacote.dataIda.split('T')[0] : '');
    setVolta(pacote.dataVolta ? pacote.dataVolta.split('T')[0] : '');
  };

  const handleExcluir = async (id) => {
    if (confirm('Tem certeza que deseja excluir?')) {
      await dao.delete(id);
      carregarPacotes();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const pacoteModel = new Pacote(idEditando, destino, preco, ida, volta);

    if (idEditando) {
      await dao.update(pacoteModel);
      alert('Pacote atualizado!');
    } else {
      await dao.create(pacoteModel);
      alert('Pacote criado!');
    }
    setIdEditando(null);
    setDestino('');
    setPreco('');
    setIda('');
    setVolta('');
    carregarPacotes();
  };

  return (
    <div>
      <h2>📦 Gerenciar Pacotes</h2>

      <form
        onSubmit={handleSubmit}
        style={{ background: '#f4f4f4', padding: '15px', borderRadius: '8px' }}
      >
        <h3>{idEditando ? '✏️ Editando Pacote' : '➕ Novo Pacote'}</h3>

        <div style={{ marginBottom: 10 }}>
          <label
            htmlFor="pacote_destino"
            style={{ display: 'block', marginBottom: '5px' }}
          >
            Destino:
          </label>
          <input
            id="pacote_destino"
            name="destino"
            required
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
            placeholder="Ex: Paris"
            style={{ display: 'block', width: '97.5%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label
            htmlFor="pacote_preco"
            style={{ display: 'block', marginBottom: '5px' }}
          >
            Preço (R$):
          </label>
          <input
            id="pacote_preco"
            name="preco"
            required
            type="number"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            placeholder="Ex: 5000"
            style={{ display: 'block', width: '97.5%', padding: '8px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '20px', marginBottom: '10px' }}>
          <div>
            <label
              htmlFor="pacote_ida"
              style={{ display: 'block', marginBottom: '5px' }}
            >
              Data Ida:
            </label>
            <input
              id="pacote_ida"
              name="dataIda"
              required
              type="date"
              value={ida}
              onChange={(e) => setIda(e.target.value)}
              style={{ padding: '8px' }}
            />
          </div>

          <div>
            <label
              htmlFor="pacote_volta"
              style={{ display: 'block', marginBottom: '5px' }}
            >
              Data Volta:
            </label>
            <input
              id="pacote_volta"
              name="dataVolta"
              required
              type="date"
              value={volta}
              onChange={(e) => setVolta(e.target.value)}
              style={{ padding: '8px' }}
            />
          </div>
        </div>

        <button
          type="submit"
          style={{
            background: idEditando ? '#ffc107' : 'green',
            color: idEditando ? 'black' : 'white',
            border: 'none',
            padding: '10px 20px',
            cursor: 'pointer',
            marginTop: '10px',
          }}
        >
          {idEditando ? 'Salvar Alterações' : 'Cadastrar'}
        </button>

        {idEditando && (
          <button
            type="button"
            onClick={() => {
              setIdEditando(null);
              setDestino('');
              setPreco('');
              setIda('');
              setVolta('');
            }}
            style={{ marginLeft: 10, padding: '10px', cursor: 'pointer' }}
          >
            Cancelar
          </button>
        )}
      </form>

      <h3>Lista de Pacotes</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {Array.isArray(pacotes) ? (
          pacotes.length > 0 ? (
            pacotes.map((p) => (
              <ListaItem
                key={p.id}
                titulo={p.destino}
                subTitulo={`Preço: R$ ${p.preco} | Ida: ${p.dataIda}`}
                onEditar={() => handleEditar(p)}
                onExcluir={() => handleExcluir(p.id)}
              />
            ))
          ) : (
            <p style={{ color: '#666', textAlign: 'center' }}>
              Nenhum pacote cadastrado.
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
            ⚠️ Erro ao carregar pacotes. Verifica a conexão com o Banco de
            Dados.
          </p>
        )}
      </ul>
    </div>
  );
}
