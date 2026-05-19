const VALID_CATEGORIES = ["Novela", "Ciencia", "Historia", "Poesía"];

function validateBook({ title, author, category, year, isbn, qty, cover, desc }, excludeId = null) {
  const errors = {};

  if (!title || !title.trim())
    errors.title = "El título es obligatorio";

  if (!author || !author.trim())
    errors.author = "El autor es obligatorio";

  if (!category || !category.trim())
    errors.category = "La categoría es obligatoria";
  else if (!VALID_CATEGORIES.includes(category.trim()))
    errors.category = `Categoría no existe. Opciones: ${VALID_CATEGORIES.join(", ")}`;

  if (year === "" || year === null || year === undefined || isNaN(year))
    errors.year = "El año es obligatorio";
  else if (year < 1000 || year > 2030)
    errors.year = "Año inválido (1000–2030)";

  if (!isbn || !isbn.trim()) {
    errors.isbn = "El ISBN es obligatorio";
  } else {
    const dup = books.find(b => b.isbn === isbn.trim() && b.id !== excludeId);
    if (dup) errors.isbn = "Este ISBN ya existe";
  }

  if (qty === "" || qty === null || qty === undefined || isNaN(qty))
    errors.qty = "La cantidad es obligatoria";
  else if (qty < 0)
    errors.qty = "La cantidad no puede ser negativa";

  if (!cover || !cover.trim())
    errors.cover = "La URL de portada es obligatoria";
  else if (!isValidUrl(cover.trim()))
    errors.cover = "La URL no es válida";

  if (!desc || !desc.trim())
    errors.desc = "La descripción es obligatoria";

  return { valid: Object.keys(errors).length === 0, errors };
}

function validateField(field, value, excludeId = null) {
  const v = (typeof value === "string") ? value.trim() : value;

  switch (field) {
    case "title":
      return v ? "" : "El título es obligatorio";

    case "author":
      return v ? "" : "El autor es obligatorio";

    case "category":
      if (!v) return "La categoría es obligatoria";
      if (!VALID_CATEGORIES.includes(v))
        return `Categoría no existe. Opciones: ${VALID_CATEGORIES.join(", ")}`;
      return "";

    case "year": {
      const n = parseInt(value);
      if (value === "" || value === null || isNaN(n)) return "El año es obligatorio";
      if (n < 1000 || n > 2030) return "Año inválido (1000–2030)";
      return "";
    }

    case "isbn":
      if (!v) return "El ISBN es obligatorio";
      if (books.find(b => b.isbn === v && b.id !== excludeId))
        return "Este ISBN ya existe";
      return "";

    case "qty": {
      const n = parseInt(value);
      if (value === "" || value === null || isNaN(n)) return "La cantidad es obligatoria";
      if (n < 0) return "La cantidad no puede ser negativa";
      return "";
    }

    case "cover":
      if (!v) return "La URL de portada es obligatoria";
      if (!isValidUrl(v)) return "La URL no es válida";
      return "";

    case "desc":
      return v ? "" : "La descripción es obligatoria";

    default:
      return "";
  }
}

// Comprueba que una cadena sea una URL bien formada
function isValidUrl(str) {
  try { new URL(str); return true; }
  catch { return false; }
}
