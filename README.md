# Librería Online

E-commerce de papelería hecho con React, Vite, React Router y Firebase (Authentication y Cloud Firestore).

## Ejecutarlo

1. `npm install`
2. Copiar `.env.example` como `.env.local` y completar los datos de la app web de Firebase.
3. `npm run dev`

## Preparar Firebase

1. Crear un proyecto y una app web en la consola de Firebase.
2. En Authentication, habilitar el proveedor **Correo electrónico/contraseña**.
3. Crear la base de Cloud Firestore en modo de producción y publicar en Reglas el contenido de `firestore.rules`.
4. En Configuración del proyecto > Cuentas de servicio, generar una clave privada, guardarla **fuera del repositorio** y cargar los productos con `npm run seed -- ruta/a/la-clave.json`. El comando también restablece el stock.

## Desplegar en Vercel

1. Importar el repositorio en Vercel (detecta Vite automáticamente).
2. Cargar las seis variables de `.env.example` con sus valores.
3. Desplegar y añadir el dominio `*.vercel.app` asignado en Authentication > Configuración > Dominios autorizados.

`vercel.json` redirige las rutas internas a la aplicación para que funcionen al recargar.
