import React from "react";
import { Link } from "react-router-dom";
// Se eliminó la importación de logo porque el archivo está en public/

interface NavbarProps {
    onLogout: () => void;
    userName: string;
}

const Navbar: React.FC<NavbarProps> = ({ onLogout, userName }) => {
    return (
        <nav className="navbar">
            <div className="navbar-left">
                {/* RUTA CORREGIDA */}
                <img src="/logos.png" alt="Logo" className="logo" /> 
                <span className="username">{userName}</span>
            </div>
            <ul className="navbar-menu">
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/about">Sobre Nosotros</Link></li>
                <li><Link to="/gallery">Galería</Link></li>
                <li><button onClick={onLogout} className="logout-button">Cerrar Sesión</button></li>
            </ul>
        </nav>
    );
};

export default Navbar;