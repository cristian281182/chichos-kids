# Chicho’s Kids – Aplicación Web y Móvil

## 1. Descripción del proyecto

Chicho’s Kids es una aplicación web desarrollada como proyecto académico para la asignatura Programación de Componentes de Iplacex.

Su finalidad es presentar el catálogo de juegos y packs de arriendo del emprendimiento Chicho’s Kids, permitiendo a los usuarios conocer los productos disponibles, seleccionar juegos y enviar solicitudes de reserva.

La aplicación fue desarrollada utilizando React y Vite, con integración de Firebase Firestore para almacenar las solicitudes de los clientes. Además, se utilizó Apache Cordova para generar una versión compatible con dispositivos Android.

## 2. Tecnologías utilizadas

- React.
- JavaScript.
- Vite.
- HTML5.
- CSS3.
- Bootstrap.
- Firebase Firestore.
- Firebase Authentication (servicio habilitado).
- Apache Cordova.
- Android Studio.
- Gradle.

## 3. Funcionalidades implementadas

- Visualización del catálogo de juegos y productos.
- Presentación de packs de arriendo.
- Fotografías de los productos.
- Filtros por categorías.
- Selección de productos.
- Carrito de compras.
- Formulario de solicitud de reserva.
- Validación de los datos ingresados.
- Validación de fecha de reserva.
- Registro de solicitudes en Firebase Firestore.
- Confirmación del envío de solicitudes.
- Acceso al contacto comercial mediante WhatsApp.

Las solicitudes enviadas quedan registradas para su revisión. El sistema no realiza pagos en línea ni confirma automáticamente la disponibilidad de los juegos.

## 4. Requisitos del sistema

Para ejecutar el proyecto en un entorno de desarrollo se requiere:

- Node.js.
- npm.

## 5. Instalación y ejecución

Abrir una terminal en la carpeta principal del proyecto y ejecutar:

```bash
npm install
```

Para iniciar la aplicación en modo desarrollo:

```bash
npm run dev
```

Vite mostrará la dirección local para acceder a la aplicación, normalmente:

`http://localhost:5173`

## 6. Compilación de la aplicación web

Para generar la versión de producción ejecutar:

```bash
npm run build
```

Los archivos compilados se almacenan en la carpeta `dist`.

## 7. Integración y generación de la aplicación Android

Se utilizó Apache Cordova para integrar la aplicación web en un proyecto Android.

La compilación se realizó mediante Android Studio y Gradle. Posteriormente, se generó un APK firmado de tipo release.

El archivo de instalación se encuentra en la siguiente ruta:

`chichos-kids-app/platforms/android/app/build/outputs/apk/release/app-release.apk`

La aplicación fue instalada y probada correctamente en un dispositivo Android.

## 8. Integración con Firebase

Firebase Firestore se utiliza para almacenar las solicitudes de reserva enviadas desde la aplicación.

Firebase Authentication fue habilitado y se creó un usuario administrador. Sin embargo, no se implementó una pantalla de inicio de sesión ni un panel administrativo dentro de la aplicación.

Firebase Storage no fue incorporado debido a los requisitos de facturación del servicio. Las imágenes utilizadas se encuentran almacenadas localmente dentro de los recursos del proyecto.

## 9. Información comercial

- **Nombre del emprendimiento:** Chicho’s Kids.
- **Contacto WhatsApp:** +56 9 7383 2231.
- **Cobertura:** Llay-Llay y alrededores.
- **Servicios:** Arriendo de juegos inflables, juegos interactivos y plaza blanda.
- **Pagos en línea:** No disponibles.

## 10. Autoría

Proyecto académico desarrollado para la asignatura **Programación de Componentes (PROC0923)** de la carrera Técnico en Informática.

**Institución:** Iplacex.

**Proyecto:** Chicho’s Kids.

