async function deleteBook(id) {
  try {
    await apiDeleteBook(id);
  } catch (e) {
    console.warn('Error al eliminar en servidor:', e);
  }
  books = books.filter(b => b.id !== id);
  loans = loans.filter(l => l.bookId !== id);
  saveLoans();
  return { ok: true };
}
