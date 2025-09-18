import React from 'react';

function Header() {
  return (
    <header className="header">
      <h1>Pelistream</h1>
      <nav>
        <a href="#">Inicio</a>
        <a href="#">Series</a>
        <a href="#">Películas</a>
      </nav>
      <div className="user-actions">
        <button>Login</button>
        <button>Registro</button>
        <button>Perfil</button>
      </div>
    </header>
  );
}

export default Header;