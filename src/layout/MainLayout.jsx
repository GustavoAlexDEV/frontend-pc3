import { Link } from 'react-router-dom';

export default function Navbar() {
  const style = {
    nav: {
      background: '#333',
      padding: '1rem',
      color: 'white',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '40px',
      width: '100%',
    },
    link: {
      color: 'white',
      textDecoration: 'none',
      fontWeight: 'bold',
      fontSize: '1rem',
      textTransform: 'uppercase',
    },
    logo: {
      fontWeight: 'bold',
      fontSize: '1.2rem',
      color: '#ffc107',
    },
  };

  return (
    <nav style={style.nav}>
      <span style={style.logo}>✈️ TurismoApp</span>

      <Link style={style.link} to="/">
        Pacotes
      </Link>

      <Link style={style.link} to="/clientes">
        Clientes
      </Link>

      <Link style={style.link} to="/reservas">
        Reservas
      </Link>

      <Link style={style.link} to="/dashboard">
        Dashboard
      </Link>
    </nav>
  );
}
