import React from 'react';

function Main() {
  return (
    <main className="main">
      <section>
        <h2>Recomendados</h2>
        <img src="../public/img/ticktickboom.jpg" alt="portada de tick tick boom" />
        <p>Lo más visto esta semana</p>
        <button>Ver mas</button>
      </section>
      <section>
        <h2>Novedades</h2>
        <img src="../public/img/conjuro4.jpg" alt="portada del conjuro 4" />
        <p>Estrenos recientes</p>
        <button>Ver mas</button>
      </section>
      <section>
        <h2>Mi lista</h2>
        <img src="../public/img/22jumpstreet.avif" alt="portada de 22 jump street" />
        <p>Tu colección</p>
        <button>Ver mas</button>
      </section>
    </main>
  );
}

export default Main;