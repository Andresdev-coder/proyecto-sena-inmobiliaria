const adminList = document.getElementById("adminList");
const lotForm = document.getElementById("lotForm");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const exportBtn = document.getElementById("exportBtn");
const seedBtn = document.getElementById("seedBtn");
const clearBtn = document.getElementById("clearBtn");
const adminSearch = document.getElementById("adminSearch");
const adminStatusFilter = document.getElementById("adminStatusFilter");

const fields = {
  lotId: document.getElementById("lotId"),
  title: document.getElementById("title"),
  type: document.getElementById("type"),
  status: document.getElementById("status"),
  price: document.getElementById("price"),
  area: document.getElementById("area"),
  city: document.getElementById("city"),
  address: document.getElementById("address"),
  image: document.getElementById("image"),
  rooms: document.getElementById("rooms"),
  baths: document.getElementById("baths"),
  description: document.getElementById("description"),
  featured: document.getElementById("featured"),
  published: document.getElementById("published")
};

const stats = {
  total: document.getElementById("adminTotalLots"),
  sale: document.getElementById("adminSaleLots"),
  rent: document.getElementById("adminRentLots"),
  active: document.getElementById("adminActiveLots")
};

let properties = getProperties();

function getAdminFilteredLots() {
  const search = adminSearch.value.trim().toLowerCase();
  const status = adminStatusFilter.value;

  return properties.filter((item) => {
    const matchesSearch =
      !search ||
      item.title.toLowerCase().includes(search) ||
      item.city.toLowerCase().includes(search) ||
      item.address.toLowerCase().includes(search);
    const matchesStatus = status === "all" || item.status === status;
    return matchesSearch && matchesStatus;
  });
}

function renderStats() {
  stats.total.textContent = properties.length;
  stats.sale.textContent = properties.filter((item) => item.status === "sale").length;
  stats.rent.textContent = properties.filter((item) => item.status === "rent").length;
  stats.active.textContent = properties.filter((item) => item.published).length;
}

function fillForm(item) {
  fields.lotId.value = item.id;
  fields.title.value = item.title;
  fields.type.value = item.type;
  fields.status.value = item.status;
  fields.price.value = item.price;
  fields.area.value = item.area;
  fields.city.value = item.city;
  fields.address.value = item.address;
  fields.image.value = item.image;
  fields.rooms.value = item.rooms ?? 0;
  fields.baths.value = item.baths ?? 0;
  fields.description.value = item.description;
  fields.featured.checked = Boolean(item.featured);
  fields.published.checked = Boolean(item.published);
  formTitle.textContent = "Editar lote";
  submitBtn.textContent = "Actualizar lote";
}

function resetForm() {
  lotForm.reset();
  fields.lotId.value = "";
  fields.featured.checked = false;
  fields.published.checked = true;
  formTitle.textContent = "Crear lote";
  submitBtn.textContent = "Guardar lote";
}

function renderAdminList() {
  const filtered = getAdminFilteredLots();
  adminList.innerHTML = filtered
    .map((item) => `
      <article class="admin-card">
        <div class="admin-card-media">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
          <span class="badge ${item.status === "sale" ? "badge-sale" : "badge-rent"}">${getStatusLabel(item.status)}</span>
        </div>
        <div class="admin-card-body">
          <div class="admin-card-top">
            <div>
              <p class="card-id">ID ${escapeHtml(item.id.slice(0, 8))}</p>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.city)} · ${escapeHtml(item.address)}</p>
            </div>
          </div>
          <div class="card-price-row">
            <strong>${formatCurrency(item.price)}</strong>
            <span class="chip">${getTypeLabel(item.type)}</span>
          </div>
          <p class="admin-desc">${escapeHtml(item.description)}</p>
          <div class="lot-meta">
            <span class="chip">${formatNumber(item.area)} m²</span>
            <span class="chip">${item.featured ? "Destacado" : "Normal"}</span>
            <span class="chip">${item.published ? "Publicado" : "Oculto"}</span>
          </div>
          <div class="admin-card-actions">
            <button class="btn primary" data-edit="${item.id}" type="button">Editar</button>
            <button class="btn secondary" data-toggle-published="${item.id}" type="button">${item.published ? "Ocultar" : "Publicar"}</button>
            <button class="btn danger" data-delete="${item.id}" type="button">Eliminar</button>
          </div>
        </div>
      </article>
    `)
    .join("");
}

function persistAndRender() {
  saveProperties(properties);
  renderStats();
  renderAdminList();
}

lotForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const payload = {
    id: fields.lotId.value || createId(),
    title: fields.title.value.trim(),
    type: fields.type.value,
    status: fields.status.value,
    price: Number(fields.price.value),
    area: Number(fields.area.value),
    city: fields.city.value.trim(),
    address: fields.address.value.trim(),
    image: fields.image.value.trim() || PLACEHOLDER_IMAGES[fields.type.value],
    rooms: Number(fields.rooms.value || 0),
    baths: Number(fields.baths.value || 0),
    description: fields.description.value.trim(),
    featured: fields.featured.checked,
    published: fields.published.checked
  };

  const index = properties.findIndex((item) => item.id === payload.id);
  if (index >= 0) {
    properties[index] = payload;
  } else {
    properties.unshift(payload);
  }

  persistAndRender();
  resetForm();
});

adminList.addEventListener("click", (event) => {
  const editBtn = event.target.closest("[data-edit]");
  const deleteBtn = event.target.closest("[data-delete]");
  const toggleBtn = event.target.closest("[data-toggle-published]");

  if (editBtn) {
    const item = properties.find((property) => property.id === editBtn.dataset.edit);
    if (item) fillForm(item);
  }

  if (deleteBtn) {
    const id = deleteBtn.dataset.delete;
    if (confirm("Seguro que deseas eliminar este lote?")) {
      properties = properties.filter((item) => item.id !== id);
      persistAndRender();
      if (fields.lotId.value === id) resetForm();
    }
  }

  if (toggleBtn) {
    const item = properties.find((property) => property.id === toggleBtn.dataset.togglePublished);
    if (item) {
      item.published = !item.published;
      persistAndRender();
    }
  }
});

cancelEditBtn.addEventListener("click", resetForm);

[adminSearch, adminStatusFilter].forEach((element) => {
  element.addEventListener("input", renderAdminList);
  element.addEventListener("change", renderAdminList);
});

exportBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(properties, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "novalotes-backup.json";
  link.click();
  URL.revokeObjectURL(url);
});

seedBtn.addEventListener("click", () => {
  if (confirm("Restaurar datos de demostracion? Se sobrescribiran los actuales.")) {
    properties = clone(DEFAULT_PROPERTIES);
    persistAndRender();
    resetForm();
  }
});

clearBtn.addEventListener("click", () => {
  if (confirm("Esto borrara todos los lotes guardados en este navegador. Continuar?")) {
    properties = [];
    persistAndRender();
    resetForm();
  }
});

renderStats();
renderAdminList();
