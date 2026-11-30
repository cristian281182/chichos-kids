
import React, { useRef, useState } from 'react';

import { productos, packs } from './data/catalogo';
import Producto from './components/Producto';
import Carrito from './components/Carrito';
import SolicitudReserva from './components/SolicitudReserva';

export default function App() {
  const carritoRef = useRef(null);

  const [categoria, setCategoria] = useState('Todos');
  const [solicitudAbierta, setSolicitudAbierta] = useState(false);
  const [juegosSolicitud, setJuegosSolicitud] = useState([]);

  const filtrados =
    categoria === 'Todos'
      ? productos
      : productos.filter(
          (producto) => producto.categoria === categoria
        );

  // Recibe el producto desde Producto.jsx
  // y lo agrega al componente Carrito.jsx
  const agregarAlCarrito = (producto) => {
    carritoRef.current?.agregarProducto(producto);
  };

  // Recibe los juegos seleccionados desde Carrito.jsx
  const solicitar = (seleccion) => {
    setJuegosSolicitud(seleccion);
    setSolicitudAbierta(true);
  };

  return (
    <>
      <header className="hero">
        <nav className="navbar navbar-expand-lg container py-3">
          <a
            className="navbar-brand fw-bold text-white"
            href="#inicio"
          >
            Chicho’s Kids
          </a>

          <div className="ms-auto d-flex gap-3">
            <a href="#catalogo">Juegos</a>
            <a href="#packs">Packs</a>
            <a href="#seguridad">Seguridad</a>
            <a href="#contacto">Contacto</a>
          </div>
        </nav>

        <div className="container hero-content" id="inicio">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="hero-kicker">
                Diversión que crea recuerdos
              </span>

              <h1>
                ¡Hacemos de tus momentos, recuerdos inolvidables!
              </h1>

              <p>
                Juegos inflables, interactivos y plaza blanda
                para cumpleaños y todo tipo de eventos en
                Llay-Llay y alrededores.
              </p>

              <a
                className="btn btn-light btn-lg fw-bold"
                href="#catalogo"
              >
                Conoce nuestros juegos
              </a>
            </div>

            <div className="col-lg-5">
              <img
                className="brand-logo"
                src="/imagenes/Logotipo-Mas/logo-chichos-kids.jpeg"
                alt="Logo Chicho's Kids"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="container py-5">
        <section className="text-center mb-4">
          <span className="section-kicker">
            Diversión para todas las edades
          </span>

          <h2 className="section-title">
            Nuestros juegos
          </h2>

          <p className="text-secondary">
            Elige tus favoritos y consulta disponibilidad
            para la fecha de tu evento.
          </p>
        </section>

        <div className="row g-4">
          <div className="col-lg-8">
            <div className="d-flex flex-wrap gap-2 mb-4">
              {[
                'Todos',
                'Inflables',
                'Interactivos',
                'Plaza blanda'
              ].map((c) => (
                <button
                  key={c}
                  className={`btn ${
                    categoria === c
                      ? 'btn-kids'
                      : 'btn-outline-kids'
                  }`}
                  onClick={() => setCategoria(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <div
              className="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-3"
              id="catalogo"
            >
              {filtrados.map((producto) => (
                <Producto
                  key={producto.id}
                  producto={producto}
                  onAgregar={agregarAlCarrito}
                />
              ))}
            </div>
          </div>

          <div className="col-lg-4">
            <Carrito
              ref={carritoRef}
              onContinuar={solicitar}
            />
          </div>
        </div>

        <section className="py-5" id="packs">
          <div className="text-center mb-4">
            <span className="section-kicker">
              Promociones
            </span>

            <h2 className="section-title">
              Nuestros packs
            </h2>

            <p className="text-secondary">
              En los packs con juegos a elección podrás
              seleccionar los que estén disponibles
              para tu fecha.
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
            {packs.map((pack) => (
              <div className="col" key={pack.id}>
                <div className="card h-100 pack-card">
                  <img
                    src={pack.imagen}
                    alt={pack.nombre}
                    className="pack-img"
                    loading="lazy"
                  />

                  <div className="card-body">
                    <h3 className="h6 mb-0">
                      {pack.nombre}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          className="safety-section p-4 p-md-5 rounded-4"
          id="seguridad"
        >
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="section-kicker">
                Jugamos seguros
              </span>

              <h2 className="section-title">
                Normas de seguridad
              </h2>

              <ul className="safety-list">
                <li>Ingresar sin zapatos a los juegos inflables.</li>
                <li>Máximo 5 niños por juego inflable.</li>
                <li>Subir de a uno y respetar los turnos.</li>
                <li>No empujar, correr ni realizar juegos bruscos.</li>
                <li>No ingresar con comida, bebidas u objetos peligrosos.</li>
                <li>
                  Los niños deben estar bajo supervisión
                  de adultos responsables.
                </li>
              </ul>
            </div>

            <div className="col-lg-5">
              <img
                src="/imagenes/Logotipo-Mas/Datos-Presentacion.jpeg"
                alt="Presentación y servicios Chicho's Kids"
                className="img-fluid rounded-4 shadow-sm"
              />
            </div>
          </div>
        </section>

        <section className="py-5" id="contacto">
          <div className="contact-box text-center">
            <h2 className="section-title text-white">
              ¡Reserva tu fecha!
            </h2>

            <p className="text-white">
              Trabajamos en Llay-Llay y alrededores.
            </p>

            <a
              className="btn btn-light btn-lg fw-bold"
              href="https://wa.me/56973832231"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp +56 9 7383 2231
            </a>
          </div>
        </section>
      </main>

      <footer className="text-center py-4">
        Chicho’s Kids · Diversión que crea recuerdos
      </footer>

      <SolicitudReserva
        abierto={solicitudAbierta}
        juegos={juegosSolicitud}
        onCerrar={() => setSolicitudAbierta(false)}
      />
    </>
  );
}

