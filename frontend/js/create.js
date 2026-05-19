async function createBook({ title, author, category, year, isbn, qty, desc, cover }) {
  const { valid, errors } = validateBook({ title, author, category, year, isbn, qty, cover, desc });
  if (!valid) return { ok: false, errors };

  const fields = { title, author, category, year, isbn, qty, desc, cover: cover.trim() };

  try {
    const data = await apiCreateBook(fields);
    if (data.ok) {
      books.push(data.book);
      nextId = data.book.id + 1;
    }
    return data;
  } catch (e) {
    return { ok: false, errors: { general: 'Error al conectar con el servidor' } };
  }
}

async function lendBook(id) {
  const book = books.find(b => b.id === id);
  if (!book) return { ok: false, message: 'Libro no encontrado' };
  if (book.qty < 1) return { ok: false, message: 'Sin unidades disponibles' };

  try {
    await apiUpdateBook(id, { ...book, qty: book.qty - 1 });
    book.qty--;
  } catch (e) {
    return { ok: false, message: 'Error al conectar con el servidor' };
  }

  const loan = {
    id: Date.now(),
    bookId: id,
    bookTitle: book.title,
    loanDate: formatDate(new Date()),
    returnDate: null
  };
  loans.push(loan);
  saveLoans();
  return { ok: true, message: `"${book.title}" prestado`, loan };
}
