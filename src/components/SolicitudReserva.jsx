import React, { useState, useRef } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { crearSolicitud } from '../firebase/reservasService';

const WHATSAPP = '56973832231';

export default function SolicitudReserva({ abierto, juegos, onCerrar }) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [direccion, setDireccion] = useState('');
  const [zona, setZona] = useState('');

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [urlWhatsApp, setUrlWhatsApp] = useState('');

  const hoy = new Date();

  const fechaMinima = [
    hoy.getFullYear(),
    String(hoy.getMonth() + 1).padStart(2, '0'),
    String(hoy.getDate()).padStart(2, '0')
  ].join('-');

  // Forzamos una actualización para mostrar los mensajes
  const [, actualizarValidacion] = useState(0);

  // El validador se crea una sola vez
  const validator = useRef(
    new SimpleReactValidator({
      className: 'text-danger small mt-1',
      messages: {
        required: 'Este campo es obligatorio.',
        min: 'Debe ingresar al menos :min caracteres.',
        max: 'No puede superar los :max caracteres.'
      },
      validators: {
        telefono_chileno: {
          message: 'Ingresa un teléfono válido.',
          rule: (valor, parametros, validador) =>
            validador.helpers.testRegex(
              valor,
              /^[0-9+\s()-]{8,25}$/
            ),
          required: true
        },
        fecha_evento: {
          message: 'La fecha no puede ser anterior a hoy.',
          rule: (valor) => Boolean(valor) && valor >= fechaMinima,
          required: true
        }
      }
    })
  );

  if (!abierto) return null;

  const enviarSolicitud = async (evento) => {
    evento.preventDefault();

    setError('');
    setUrlWhatsApp('');

    if (!juegos?.length) {
      setError('Debes seleccionar al menos un juego.');
      return;
    }

    // Comprobar todos los campos
    if (!validator.current.allValid()) {
      validator.current.showMessages();
      actualizarValidacion((valor) => valor + 1);
      return;
    }

    setCargando(true);

    try {
      const juegosSeleccionados = juegos.map((juego) => ({
        id: String(juego.id),
        nombre: juego.nombre,
        categoria: juego.categoria || ''
      }));

      // Primero guardamos la solicitud en Firebase
      const resultado = await crearSolicitud({
        nombre: nombre.trim(),
        telefono: telefono.trim(),
        fecha,
        direccion: direccion.trim(),
        zona,
        juegos: juegosSeleccionados
      });

      if (!resultado.correcto) {
        throw new Error(
          resultado.mensaje || 'No se pudo guardar la solicitud.'
        );
      }

      // Si Firebase confirma el guardado, preparamos WhatsApp
      const detalle = juegosSeleccionados
        .map((juego) => `• ${juego.nombre}`)
        .join('\n');

      const mensaje = [
        'Hola Chicho’s Kids. Quiero consultar una solicitud de arriendo.',
        '',
        `Número de solicitud: ${resultado.id}`,
        `Nombre: ${nombre.trim()}`,
        `Teléfono: ${telefono.trim()}`,
        `Fecha del evento: ${fecha}`,
        `Dirección: ${direccion.trim()}`,
        `Localidad: ${zona}`,
        '',
        'Juegos seleccionados:',
        detalle,
        '',
        'Entiendo que esta es una solicitud y que la disponibilidad debe ser confirmada por Chicho’s Kids.'
      ].join('\n');

      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

      setUrlWhatsApp(url);

    } catch (error) {
      console.error('Error al enviar solicitud:', error);
      setError(error.message || 'Ocurrió un error al enviar la solicitud.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div
      className="reservation-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !cargando) {
          onCerrar();
        }
      }}
    >
      <section
        className="reservation-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-title"
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <span className="section-kicker">Un paso más</span>
            <h2 id="reservation-title" className="h4 mb-0">
              Datos de tu evento
            </h2>
          </div>

          <button
            type="button"
            className="btn-close"
            aria-label="Cerrar"
            onClick={onCerrar}
            disabled={cargando}
          />
        </div>

        {!urlWhatsApp ? (
          <form onSubmit={enviarSolicitud} noValidate>
            <label className="form-label" htmlFor="res-nombre">
              Nombre completo
            </label>
            <input
              id="res-nombre"
              className="form-control"
              autoComplete="name"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              maxLength={100}
            />
            {validator.current.message(
              'nombre',
              nombre.trim(),
              'required|min:3|max:100'
            )}

            <label className="form-label mt-3" htmlFor="res-telefono">
              Teléfono de contacto
            </label>
            <input
              id="res-telefono"
              className="form-control"
              type="tel"
              autoComplete="tel"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              maxLength={25}
              placeholder="Ej.: +56 9 1234 5678"
            />
            {validator.current.message(
              'telefono',
              telefono.trim(),
              'required|telefono_chileno'
            )}

            <label className="form-label mt-3" htmlFor="res-fecha">
              Fecha del evento
            </label>
            <input
              id="res-fecha"
              className="form-control"
              type="date"
              min={fechaMinima}
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
            {validator.current.message(
              'fecha',
              fecha,
              'required|fecha_evento'
            )}

            <label className="form-label mt-3" htmlFor="res-direccion">
              Dirección o sector
            </label>
            <input
              id="res-direccion"
              className="form-control"
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
              maxLength={180}
              placeholder="Calle, número o referencia"
            />
            {validator.current.message(
              'direccion',
              direccion.trim(),
              'required|min:5|max:180'
            )}

            <label className="form-label mt-3" htmlFor="res-zona">
              Localidad
            </label>
            <select
              id="res-zona"
              className="form-select"
              value={zona}
              onChange={(e) => setZona(e.target.value)}
            >
              <option value="">Selecciona tu localidad</option>
              <option value="Llay-Llay y alrededores">
                Llay-Llay y alrededores
              </option>
              <option value="Catemu y alrededores">
                Catemu y alrededores
              </option>
              <option value="San Felipe">San Felipe</option>
              <option value="Panquehue">Panquehue</option>
              <option value="Los Andes">Los Andes</option>
              <option value="Rungue y sectores hasta ese límite">
                Rungue y sectores hasta ese límite
              </option>
            </select>
            {validator.current.message(
              'localidad',
              zona,
              'required'
            )}

            <div className="alert alert-info small py-2 mt-3" role="note">
              Atendemos las localidades indicadas y sus sectores dentro de la
              cobertura. Por el momento no realizamos servicios en Santa María,
              Putaendo ni Romeral. Si tienes dudas sobre un sector rural,
              consúltanos por WhatsApp.
            </div>

            <div className="reservation-summary mb-3">
              <strong>Tu selección ({juegos.length})</strong>
              <ul className="mb-0 mt-2">
                {juegos.map((juego, indice) => (
                  <li key={`${juego.id}-${indice}`}>
                    {juego.nombre}
                  </li>
                ))}
              </ul>
            </div>

            <p className="small text-secondary">
              Tu solicitud será guardada para revisión. No confirma la reserva
              ni bloquea todavía los juegos. Chicho’s Kids debe revisar y
              confirmar la disponibilidad.
            </p>

            {error && (
              <div className="alert alert-danger small" role="alert">
                {error}
              </div>
            )}

            <div className="d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCerrar}
                disabled={cargando}
              >
                Volver
              </button>

              <button
                type="submit"
                className="btn btn-kids"
                disabled={cargando}
              >
                {cargando ? 'Guardando solicitud...' : 'Enviar solicitud'}
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-3">
            <div className="alert alert-success" role="status">
              <strong>¡Solicitud guardada correctamente!</strong>
              <p className="mb-0 mt-2">
                Ahora puedes continuar por WhatsApp para enviar los datos
                a Chicho’s Kids.
              </p>
            </div>

            <a
              className="btn btn-kids w-100 mb-2"
              href={urlWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Continuar por WhatsApp
            </a>

            <button
              type="button"
              className="btn btn-outline-secondary w-100"
              onClick={onCerrar}
            >
              Cerrar
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

