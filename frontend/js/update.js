async function updateBook(id, { title, author, category, year, isbn, qty, desc, cover }) {
  const { valid, errors } = validateBook({ title, author, category, year, isbn, qty, cover, desc }, id);
  if (!valid) return { ok: false, errors };

  const fields = { title, author, category, year, isbn, qty, desc, cover: cover.trim() };

  try {
    const data = await apiUpdateBook(id, fields);
    if (data.ok) {
      const book = books.find(b => b.id === id);
      if (book) Object.assign(book, fields);
    }
    return data;
  } catch (e) {
    return { ok: false, errors: { general: 'Error al conectar con el servidor' } };
  }
}

async function returnBook(loanId) {
  const loan = loans.find(l => l.id === loanId);
  if (!loan) return { ok: false, message: 'Préstamo no encontrado' };

  loan.returnDate = formatDate(new Date());

  const book = books.find(b => b.id === loan.bookId);
  if (book) {
    book.qty++;
    try {
      await apiUpdateBook(book.id, { ...book });
    } catch (e) {
      console.warn('No se pudo actualizar qty en servidor:', e);
    }
  }

  saveLoans();
  return { ok: true, message: `"${loan.bookTitle}" devuelto` };
}
