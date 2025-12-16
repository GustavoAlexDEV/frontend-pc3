import { useState, useEffect } from 'react';
import { ReservaDAO } from '../objects/dao/ReservaDAO';

export default function DashboardPage() {
  const [relatorio, setRelatorio] = useState([]);
  const [totalReservas, setTotalReservas] = useState(0);
  const [faturamento, setFaturamento] = useState(0);

  const dao = new ReservaDAO();

  useEffect(() => {
    gerarRelatorio();
  }, []);

  const gerarRelatorio = async () => {
    try {
      const lista = await dao.findAllEnriched();

      setTotalReservas(lista.length);
      const totalGrana = lista.reduce(
        (acc, item) => acc + (Number(item.valorPago) || 0),
        0
      );
      setFaturamento(totalGrana);

      const contagem = {};

      lista.forEach((reserva) => {
        const destino = reserva.pacote
          ? reserva.pacote.destino
          : 'Pacote Removido';

        if (contagem[destino]) {
          contagem[destino]++;
        } else {
          contagem[destino] = 1;
        }
      });

      const arrayFinal = Object.keys(contagem).map((destino) => ({
        nome: destino,
        quantidade: contagem[destino],
      }));

      arrayFinal.sort((a, b) => b.quantidade - a.quantidade);

      setRelatorio(arrayFinal);
    } catch (error) {
      console.error('Erro ao gerar relatório', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>📊 Dashboard & Relatórios</h2>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <div style={styles.card}>
          <h3>Total de Reservas</h3>
          <p style={styles.bigNumber}>{totalReservas}</p>
        </div>
        <div style={styles.card}>
          <h3>Faturamento Total</h3>
          <p style={styles.bigNumber}>
            R${' '}
            {faturamento.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      <h3>Reservas por Destino</h3>
      <div style={styles.chartContainer}>
        {relatorio.length > 0 ? (
          relatorio.map((item, index) => (
            <div key={index} style={{ marginBottom: '15px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '5px',
                }}
              >
                <strong>{item.nome}</strong>
                <span>{item.quantidade} reservas</span>
              </div>

              <div style={styles.barBackground}>
                <div
                  style={{
                    ...styles.barFill,
                    width: `${(item.quantidade / totalReservas) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          ))
        ) : (
          <p>Nenhum dado para exibir.</p>
        )}
      </div>

      <h3 style={{ marginTop: '30px' }}>Detalhamento</h3>
      <table
        border="1"
        width="100%"
        style={{ borderCollapse: 'collapse', background: 'white' }}
      >
        <thead style={{ background: '#333', color: 'white' }}>
          <tr>
            <th style={{ padding: 10 }}>Destino</th>
            <th style={{ padding: 10 }}>Qtd. Vendas</th>
            <th style={{ padding: 10 }}>% do Total</th>
          </tr>
        </thead>
        <tbody>
          {relatorio.map((item, index) => (
            <tr key={index}>
              <td style={{ padding: 10 }}>{item.nome}</td>
              <td style={{ padding: 10, textAlign: 'center' }}>
                {item.quantidade}
              </td>
              <td style={{ padding: 10, textAlign: 'center' }}>
                {totalReservas > 0
                  ? ((item.quantidade / totalReservas) * 100).toFixed(1)
                  : 0}
                %
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  card: {
    background: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    flex: 1,
    textAlign: 'center',
  },
  bigNumber: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#007bff',
    margin: '10px 0 0 0',
  },
  chartContainer: {
    background: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
  barBackground: {
    background: '#e0e0e0',
    borderRadius: '5px',
    height: '20px',
    width: '100%',
    overflow: 'hidden',
  },
  barFill: {
    background: '#4caf50',
    height: '100%',
    transition: 'width 0.5s ease-in-out',
  },
};
