import { Link, NavLink } from 'react-router-dom';
import arenaesportelogo from '../../assets/arenaesportelogo.svg';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <Link to={'/'} className="header-logo">
        <img src={arenaesportelogo} alt="Logo da Arena Esporte" />
      </Link>

      <nav className="header-nav" aria-label="Navegação principal">
        <NavLink to={'/'} end>Início</NavLink>
        <Link to={'/#modalidades'}>Modalidades</Link>
        <Link to={'/#diferenciais'}>Diferenciais</Link>
        <NavLink to={'/clima'}>Clima</NavLink>
        <NavLink to={'/posts'}>Publicações</NavLink>
      </nav>

      <NavLink to={'/cadastro'} className="header-cta">
        Cadastro
      </NavLink>
    </header>
  );
};

export default Header;