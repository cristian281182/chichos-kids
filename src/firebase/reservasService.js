
import {
  collection,
  addDoc,
  serverTimestamp
} from 'firebase/firestore';

import { db } from './config';

// Crear una solicitud de arriendo en Firebase
export async function crearSolicitud(datos) {
  try {
    // Validar los datos principales
    if (
      !datos.nombre?.trim() ||
      !datos.telefono?.trim() ||
      !datos.fecha ||
      !datos.direccion?.trim() ||
      !datos.zona
    ) {
      throw new Error('Faltan datos obligatorios para la solicitud.');
    }

    // Validar que existan juegos seleccionados
    if (!Array.isArray(datos.juegos) || datos.juegos.length === 0) {
      throw new Error('Debes seleccionar al menos un juego.');
    }

    // Preparar los datos que se guardarán
    const solicitud = {
      nombre: datos.nombre.trim(),
      telefono: datos.telefono.trim(),
      fecha: datos.fecha,
      direccion: datos.direccion.trim(),
      zona: datos.zona,
      juegos: datos.juegos,
      estado: 'pendiente_revision',
      creadaEn: serverTimestamp()
    };

    // Guardar la solicitud en Firestore
    const documento = await addDoc(
      collection(db, 'solicitudes'),
      solicitud
    );

    // Devolver el identificador de la solicitud
    return {
      correcto: true,
      id: documento.id
    };

  } catch (error) {
    console.error('Error al guardar la solicitud:', error);

    return {
      correcto: false,
      mensaje: error.message || 'No se pudo guardar la solicitud.'
    };
  }
}



