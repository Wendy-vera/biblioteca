// Estado global
let books = [];
let loans = [];
let nextId = 1;
let editingId = null;
let activefiltro = "";
let availfiltro = false;
let loansTab = "active";

// Carga todos los libros desde el servidor al arrancar
async function loadState() {
  try {
    const res = await fetch('/api/libros');
    books = await res.json();
    nextId = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;
    loans = JSON.parse(localStorage.getItem('biblioteca_loans') || '[]');
  } catch (e) {
    console.warn('No se pudo conectar al servidor:', e);
    books = [];
    loans = [];
  }
}

// Crea un libro en el servidor (POST)
async function apiCreateBook(fields) {
  const res = await fetch('/api/libros', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fields)
  });
  return res.json();
}

// Actualiza un libro en el servidor (PUT)
async function apiUpdateBook(id, fields) {
  const res = await fetch(`/api/libros/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fields)
  });
  return res.json();
}

// Elimina un libro del servidor (DELETE)
async function apiDeleteBook(id) {
  const res = await fetch(`/api/libros/${id}`, { method: 'DELETE' });
  return res.json();
}

function saveLoans() {
  try {
    localStorage.setItem('biblioteca_loans', JSON.stringify(loans));
  } catch (e) {
    console.warn('No se pudo guardar préstamos:', e);
  }
}

function escHtml(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(str || ''));
  return d.innerHTML;
}

function formatDate(date) {
  return date.toLocaleDateString('es-CO', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  });
}
