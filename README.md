# Archivo del Cosmere — API

API REST que sirve los datos del **Archivo del Cosmere**: personajes del universo de Brandon Sanderson, con su mundo, su habilidad, el libro en el que aparecen y una descripción. Es el backend de [Web-Cosmere](https://github.com/JonathanWick21/Web-Cosmere).

## Stack

| Capa | Tecnología |
|---|---|
| Servidor | Node.js + Express 5 (ES Modules) |
| Base de datos | MongoDB + Mongoose |
| Config | dotenv |
| CORS | cors |

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/personajes` | Lista todos los personajes |
| `GET` | `/api/personajes/:id` | Devuelve un personaje (404 si no existe) |
| `POST` | `/api/personajes` | Crea un personaje (si no llega `id`, se genera uno) |
| `POST` | `/api/seed` | Vacía la colección y carga datos iniciales |

### Modelo `Personaje`

```json
{
  "id": 1,
  "nombre": "Kaladin",
  "mundo": "Roshar",
  "tipo": "Personaje",
  "habilidad": "Vinculaluz",
  "libro": "El Camino de los Reyes",
  "descripcion": "Líder del Puente Cuatro.",
  "valor": 5000,
  "imagenUrl": ""
}
```

### Ejemplo

```bash
curl -X POST http://localhost:3000/api/personajes \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Vin","mundo":"Scadrial","tipo":"Personaje","habilidad":"Alomancia","libro":"El Imperio Final"}'
```

## Puesta en marcha

Requisitos: Node.js 20+ y una base de datos MongoDB (local o MongoDB Atlas).

```bash
npm install
```

Crea un archivo `.env` en la raíz:

```
MONGODB_URI=mongodb://localhost:27017/cosmere
PORT=3000
```

```bash
npm start
```

Para cargar los datos de ejemplo:

```bash
curl -X POST http://localhost:3000/api/seed
```

## Autor

Jonathan Villalba Moran — [GitHub](https://github.com/JonathanWick21)
