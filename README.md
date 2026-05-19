# Biblioteca

## Descripción
```
Web para administrar una biblioteca de libros, permitiendo registrar libros, autores, categorías y préstamos mediante js.

El objetivo es permitir la creacion de libros, edicion, eliminacion, junto con su busqueda y gestion de prestamos.
```

## Estructura de carpetas

```
biblioteca/
|
├── backend/                   ← Servidor Node.js (Express)
|   ├── server.js
|   └── libros.json            ← Base de datos JSON
|
└── frontend/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        ├── app.js             ← Estado global
        ├── validate.js        ← Validaciones del formulario
        ├── create.js          ← Crea los libros y registra los préstamos
        ├── read.js            ← Filtra los libros y préstamos
        ├── update.js          ← Edita los libros y devuelve los préstamos
        ├── delete.js          ← Elimina los libros
        └── dom.js             ← Modales, handlers, y toast


```

## Instrucciones

1. Clonar el repositorio:
```bash
git clone https://github.com/Wendy-vera/biblioteca.git
```
2. Dirigirse al backend
```bash
cd backend
```
3. Instalar dependencias
```bash
npm install express
```
4. Inicia el servidor web ejecutando el comando
```bash
node server.js
```
5. Abrir 
```bash
http://localhost:3000
```