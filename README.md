<img width="899" height="93" alt="image" src="https://github.com/user-attachments/assets/97d1018a-9348-4ac6-80fb-5be91b699428" />


Trabajo Final Integrador de UIs (UNQ) - 2°C 2026.

Juego de palabras encadenadas hecho en React: el objetivo es formar la cadena más larga posible de palabras válidas antes de que se agote el tiempo.

## Requisitos

- [Node.js](https://nodejs.org/) 20 o superior
- npm

## Instalación

```bash
git clone https://github.com/Orianamartina/unq-ui-oriana-pettinelli-trabajo-final.git
cd unq-ui-oriana-pettinelli-trabajo-final
npm install
```

## Variables de entorno

La aplicación necesita la variable `VITE_API_URL` con la URL de la API de validación de palabras. Antes de ejecutarla, copiar el archivo de ejemplo y reemplazar el valor de `VITE_API_URL` en `.env` por esa URL:

```bash
cp .env.example .env
```

## Ejecución local

```bash
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.
