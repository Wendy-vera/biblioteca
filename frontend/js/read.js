function filtroBooks(query = "", category = "", onlyAvailable = false) {
  const q = query.toLowerCase().trim();
  return books.filter(b => {
    const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
    const matchCat = !category || b.category === category;
    const matchAvail = !onlyAvailable || b.qty > 0;
    return matchQ && matchCat && matchAvail;
  });
}

function filtroLoans(tab) {
  return tab === "active"
    ? loans.filter(l => !l.returnDate)
    : loans.filter(l => l.returnDate);
}
