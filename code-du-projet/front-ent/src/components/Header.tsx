// ─── Composant : en-tête (Header) ────────────────────────────────────────────
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import SearchBar from './SearchBar';
import '../styles/Header.css'
import logo from '../assets/Logo.png'

const Header: React.FC = () => {
 
  const [expanded, setExpanded] = useState(false);
  //const location = useLocation();

  return (
    <header>
      <Navbar
        expand="lg"
        expanded={expanded}
        onToggle={setExpanded}
        className="site-header"
        as="nav"
        aria-label="Navigation principale"
      >
        <Container fluid className="px-3 px-lg-4">
          {/* Logo */}
          <Navbar.Brand as={Link} to="/" className="site-logo" aria-label="Accueil — Trouve ton artisan">
            <img src={logo} height={110}  alt="logo du projet" />
          </Navbar.Brand>

          {/* Barre de recherche (visible desktop dans header, mobile dans menu ouvert) */}
          <div className="d-none d-lg-block mx-3 flex-grow-1" style={{ maxWidth: 340 }}>
            <SearchBar />
          </div>

          {/* Bouton hamburger */}
          <Navbar.Toggle
            aria-controls="main-nav"
            aria-label="Ouvrir le menu de navigation"
            onClick={() => setExpanded(!expanded)}
          />

          {/* Navigation catégories */}
          <Navbar.Collapse id="main-nav">
            {/* Recherche mobile */}
            <div className="d-lg-none my-2 px-1">
              <SearchBar />
            </div>

            <Nav className="ms-lg-auto" as="ul">
              
                  {['Bâtiment', 'Services', 'Fabrication', 'Alimentation'].map((cat) => (
                    <Nav.Item as="li" key={cat}>
                      <NavLink
                        to={`/categorie/${encodeURIComponent(cat)}`}
                        className={({ isActive }) =>
                          `nav-link site-nav-link ${isActive ? 'active' : ''}`
                        }
                        onClick={() => setExpanded(false)}
                      >
                        {cat}
                      </NavLink>
                    </Nav.Item>
                  ))}
                
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;