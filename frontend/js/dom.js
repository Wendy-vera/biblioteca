function renderBooks() {
  const q = document.getElementById("buscarInput").value;
  const list = document.getElementById("libroList");
  const filtroed = filtroBooks(q, activefiltro, availfiltro);

  if (!filtroed.length) {
    list.innerHTML = `<div class="empty-state">No se encontraron libros</div>`;
    return;
  }
  list.innerHTML = filtroed.map(b => buildBookCard(b)).join("");
  document.getElementById("loanCountBadge").textContent = filtroLoans("active").length;
}

function buildBookCard(b) {
  return `
    <div class="book-card">
      <div class="book-cover">
        <img src="${escHtml(b.cover)}" alt="${escHtml(b.title)}">
      </div>
      <div class="book-info">
        <div class="book-title">${escHtml(b.title)}</div>
        <div class="book-meta"><span class="lbl">Autor:</span> ${escHtml(b.author)}</div>
        <div class="book-meta"><span class="lbl">Categoría:</span> ${escHtml(b.category)}</div>
        <div class="book-meta"><span class="lbl">Año de publicación:</span> ${b.year}</div>
        <div class="book-meta"><span class="lbl">ISBN-13:</span> ${escHtml(b.isbn)}</div>
        <div class="book-meta">
          <span class="lbl">Cantidad disponible:</span>
          ${b.qty > 0
            ? `<span class="badge-disponible">${b.qty}</span>`
            : `<span class="badge-agotado">Agotado</span>`}
        </div>
        <div class="book-actions">
          <button class="btn-edit" onclick="handleEdit(${b.id})">EDITAR</button>
          <button class="btn-delete" onclick="handleDelete(${b.id})">ELIMINAR</button>
          <button class="btn-lend" onclick="handleLend(${b.id})" ${b.qty < 1 ? "disabled" : ""}>PRESTAR</button>
        </div>
      </div>
      <div class="book-desc">${escHtml(b.desc)}</div>
    </div>`;
}

function renderLoans() {
  const filtroed = filtroLoans(loansTab);
  const el = document.getElementById("loansList");
  if (!filtroed.length) {
    el.innerHTML = '<div class="loans-empty">No hay préstamos en esta sección</div>';
    return;
  }
  el.innerHTML = filtroed.map(l => buildLoanItem(l)).join("");
}

function buildLoanItem(l) {
  return `
    <div class="loan-item">
      <div class="loan-info">
        <div class="loan-title">${escHtml(l.bookTitle)}</div>
        <div class="loan-date">
          Prestado: ${l.loanDate}
          ${l.returnDate ? ` · Devuelto: ${l.returnDate}` : ""}
        </div>
      </div>
      ${!l.returnDate
        ? `<button class="btn-return" onclick="handleReturn(${l.id})">DEVOLVER</button>`
        : `<span class="loan-returned">Devuelto</span>`}
    </div>`;
}

const FIELD_MAP = {
  title: ["fTitle", "errTitle"],
  author: ["fAuthor", "errAuthor"],
  category: ["fCategory", "errCategory"],
  year: ["fYear", "errYear"],
  isbn: ["fISBN", "errISBN"],
  qty: ["fQty", "errQty"],
  cover: ["fCover", "errCover"],
  desc: ["fDesc", "errDesc"]
};

function setFieldError(fieldId, errId, msg) {
  const fieldEl = document.getElementById(fieldId);
  const errEl = document.getElementById(errId);
  if (!fieldEl || !errEl) return;
  if (msg) {
    fieldEl.classList.add("error");
    errEl.textContent = msg;
  } else {
    fieldEl.classList.remove("error");
    errEl.textContent = "";
  }
}

function attachFieldValidation() {
  Object.entries(FIELD_MAP).forEach(([field, [fieldId, errId]]) => {
    const el = document.getElementById(fieldId);
    if (!el) return;

    const isSelect = el.tagName === "SELECT";

    el.addEventListener("blur", () => {
      const msg = validateField(field, el.value, editingId);
      setFieldError(fieldId, errId, msg);
    });

    el.addEventListener(isSelect ? "change" : "input", () => {
      const errEl = document.getElementById(errId);
      if (isSelect || (errEl && errEl.textContent)) {
        const msg = validateField(field, el.value, editingId);
        setFieldError(fieldId, errId, msg);
      }
    });
  });
}

function openCreateModal() {
  editingId = null;
  document.getElementById("modalTitle").textContent = "Crear libro";
  document.getElementById("modalConfirmBtn").textContent = "CREAR";
  clearForm();
  document.getElementById("bookModal").classList.add("active");
}

function openEditModal(id) {
  const b = books.find(x => x.id === id);
  if (!b) return;

  editingId = id;
  document.getElementById("modalTitle").textContent = "Editar libro";
  document.getElementById("modalConfirmBtn").textContent = "EDITAR";
  document.getElementById("fTitle").value = b.title;
  document.getElementById("fAuthor").value = b.author;
  document.getElementById("fCategory").value = b.category;
  document.getElementById("fYear").value = b.year;
  document.getElementById("fISBN").value = b.isbn;
  document.getElementById("fQty").value = b.qty;
  document.getElementById("fCover").value = b.cover || "";
  document.getElementById("fDesc").value = b.desc  || "";

  clearErrors();
  document.getElementById("bookModal").classList.add("active");
}

function closeModal() {
  document.getElementById("bookModal").classList.remove("active");
}

function clearForm() {
  ["fTitle","fAuthor","fCategory","fYear","fISBN","fQty","fCover","fDesc"].forEach(id => {
    const el = document.getElementById(id);
    el.value = "";
    el.classList.remove("error");
  });
  clearErrors();
}

function clearErrors() {
  Object.values(FIELD_MAP).forEach(([fieldId, errId]) => {
    const f = document.getElementById(fieldId);
    const e = document.getElementById(errId);
    if (f) f.classList.remove("error");
    if (e) e.textContent = "";
  });
}

function showErrors(errors) {
  Object.entries(errors).forEach(([key, msg]) => {
    const entry = FIELD_MAP[key];
    if (entry) setFieldError(entry[0], entry[1], msg);
  });
}

function readForm() {
  return {
    title: document.getElementById("fTitle").value.trim(),
    author: document.getElementById("fAuthor").value.trim(),
    category: document.getElementById("fCategory").value,
    year: parseInt(document.getElementById("fYear").value),
    isbn: document.getElementById("fISBN").value.trim(),
    qty: parseInt(document.getElementById("fQty").value),
    cover: document.getElementById("fCover").value.trim(),
    desc: document.getElementById("fDesc").value.trim()
  };
}

function openLoansModal() {
  loansTab = "active";
  document.getElementById("tabActive").classList.add("active");
  document.getElementById("tabHistory").classList.remove("active");
  renderLoans();
  document.getElementById("loansModal").classList.add("active");
}

function closeLoansModal() {
  document.getElementById("loansModal").classList.remove("active");
}

function switchTab(tab) {
  loansTab = tab;
  document.getElementById("tabActive").classList.toggle("active", tab === "active");
  document.getElementById("tabHistory").classList.toggle("active", tab === "history");
  renderLoans();
}

function initfiltros() {
  document.querySelectorAll(".filtro-btn[data-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filtro-btn[data-cat]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activefiltro = btn.dataset.cat;
      availfiltro = false;
      document.querySelector(".filtro-avail")?.classList.remove("active");
      renderBooks();
    });
  });

  const availBtn = document.querySelector(".filtro-avail");
  if (availBtn) { availBtn.addEventListener("click", () => {
      availfiltro = !availfiltro;
      availBtn.classList.toggle("active", availfiltro);
      renderBooks();
    });
  }
}

async function handleSubmit() {
  clearErrors();
  const fields = readForm();
  const result = await (editingId ? updateBook(editingId, fields) : createBook(fields));

  if (!result.ok) {
    showErrors(result.errors);
    const firstKey = Object.keys(result.errors)[0];
    if (firstKey && FIELD_MAP[firstKey]) {
      document.getElementById(FIELD_MAP[firstKey][0])?.focus();
    }
    return;
  }

  showToast(editingId ? "Libro actualizado" : "Libro creado");
  closeModal();
  renderBooks();
}

function handleEdit(id) { openEditModal(id); }

async function handleDelete(id) {
  if (!confirm("¿Desea eliminar este libro?")) return;
  await deleteBook(id);
  showToast("Libro eliminado");
  renderBooks();
}

async function handleLend(id) {
  const result = await lendBook(id);
  showToast(result.message, !result.ok);
  if (result.ok) renderBooks();
}

async function handleReturn(loanId) {
  const result = await returnBook(loanId);
  showToast(result.message, !result.ok);
  if (result.ok) { renderBooks(); renderLoans(); }
}

let toastTimer = null;

function showToast(msg, isError = false) {
  const t = document.getElementById("toast");
  if (toastTimer) clearTimeout(toastTimer);
  t.textContent = msg;
  t.className = "toast show" + (isError ? " toast-error" : "");
  toastTimer = setTimeout(() => { t.className = "toast"; }, 2500);
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadState();

  document.getElementById("buscarInput").addEventListener("input", renderBooks);
  document.getElementById("btnCrear").addEventListener("click", openCreateModal);
  document.getElementById("modalConfirmBtn").addEventListener("click", handleSubmit);
  document.getElementById("modalCancelBtn").addEventListener("click", closeModal);
  document.getElementById("bookModal").addEventListener("click", e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.getElementById("loansBtn").addEventListener("click", openLoansModal);
  document.getElementById("loansCancelBtn").addEventListener("click", closeLoansModal);
  document.getElementById("loansModal").addEventListener("click", e => {
    if (e.target === e.currentTarget) closeLoansModal();
  });
  document.getElementById("tabActive").addEventListener("click",  () => switchTab("active"));
  document.getElementById("tabHistory").addEventListener("click", () => switchTab("history"));

  attachFieldValidation();
  initfiltros();
  renderBooks();
});