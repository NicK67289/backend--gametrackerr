# 🎮 GameTracker Backend API 🎮

Esta es la API REST construida con el stack MERN (MongoDB, Express, Node.js) para el proyecto GameTracker, dedicada al seguimiento y gestión de videojuegos y reseñas asociadas.

## ⚙️ Rutas y Endpoints

La API proporciona los siguientes endpoints:

### Entidad Juegos
- **GET /api/juegos**: Lista todos los juegos registrados.
- **POST /api/juegos**: Crea un nuevo juego.
- **GET /api/juegos/:id**: Obtiene los detalles de un juego específico.
- **PUT /api/juegos/:id**: Actualiza los detalles de un juego.
- **DELETE /api/juegos/:id**: Elimina un juego.

### Entidad Reseñas
- **GET /api/reseñas**: Lista todas las reseñas, incluyendo la información del juego asociado.
- **POST /api/reseñas**: Crea una nueva reseña (requiere el `juegoId`).