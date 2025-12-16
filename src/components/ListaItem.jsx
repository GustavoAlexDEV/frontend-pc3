export default function ListaItem({ titulo, subTitulo, onEditar, onExcluir }) {
  const style = {
    li: {
      background: 'white',
      border: '1px solid #ddd',
      padding: '15px',
      marginBottom: '10px',
      borderRadius: '5px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    },
    actions: {
      display: 'flex',
      gap: '10px',
    },
    btnEdit: {
      background: '#ffc107',
      border: 'none',
      padding: '5px 10px',
      borderRadius: '4px',
      cursor: 'pointer',
    },
    btnDelete: {
      background: '#dc3545',
      color: 'white',
      border: 'none',
      padding: '5px 10px',
      borderRadius: '4px',
      cursor: 'pointer',
    },
  };

  return (
    <li style={style.li}>
      <div>
        <strong style={{ fontSize: '1.1rem' }}>{titulo}</strong>
        <br />
        <span style={{ color: '#666', fontSize: '0.9rem' }}>{subTitulo}</span>
      </div>

      <div style={style.actions}>
        {/* Só mostra o botão se a função existir */}
        {onEditar && (
          <button onClick={onEditar} style={style.btnEdit} title="Editar">
            ✏️
          </button>
        )}
        {onExcluir && (
          <button onClick={onExcluir} style={style.btnDelete} title="Excluir">
            🗑️
          </button>
        )}
      </div>
    </li>
  );
}
