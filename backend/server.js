const express = require('express');
const fs      = require('fs');
const path    = require('path');
const app     = express();
const PORT    = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

const PATH_DB = path.join(__dirname, 'libros.json');

const readData  = () => JSON.parse(fs.readFileSync(PATH_DB, 'utf-8'));
const writeData = (data) => fs.writeFileSync(PATH_DB, JSON.stringify(data, null, 2));

// GET obtener todos los libros
app.get('/api/libros', (req, res) => {
  res.json(readData());
});

// POST crear un libro nuevo
app.post('/api/libros', (req, res) => {
  const books  = readData();
  const nextId = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
  const book   = { id: nextId, ...req.body };
  books.push(book);
  writeData(books);
  res.status(201).json({ ok: true, book });
});

// PUT editar un libro existente
app.put('/api/libros/:id', (req, res) => {
  const id    = parseInt(req.params.id);
  const books = readData();
  const idx   = books.findIndex(b => b.id === id);

  if (idx === -1)
    return res.status(404).json({ ok: false, message: 'Libro no encontrado' });

  books[idx] = { id, ...req.body };
  writeData(books);
  res.json({ ok: true, book: books[idx] });
});

// DELETE eliminar un libro
app.delete('/api/libros/:id', (req, res) => {
  const id        = parseInt(req.params.id);
  const books     = readData();
  const filtrados = books.filter(b => b.id !== id);

  if (filtrados.length === books.length)
    return res.status(404).json({ ok: false, message: 'Libro no encontrado' });

  writeData(filtrados);
  res.json({ ok: true, message: 'Libro eliminado correctamente' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
