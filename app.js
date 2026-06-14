const lotsGrid = document.getElementById("lotsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const typeFilter = document.getElementById("typeFilter");
const totalLots = document.getElementById("totalLots");
const saleLots = document.getElementById("saleLots");
const rentLots = document.getElementById("rentLots");
const lotDialog = document.getElementById("lotDialog");
const dialogContent = document.getElementById("dialogContent");
const closeDialog = document.querySelector(".dialog-close");

let properties = getProperties();
const visibleProperties = () => properties.filter((item) => item.published !== false);

function getFilteredLots() {
  const search = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;
  const type = typeFilter.value;

  return visibleProperties().filter((item) => {
    const matchesSearch =
      !search ||
      item.title.toLowerCase().includes(search) ||
      item.city.toLowerCase().includes(search) ||
      item.address.toLowerCase().includes(search);
    const matchesStatus = status === "all" || item.status === status;
    const matchesType = type === "all" || item.type === type;
    return matchesSearch && matchesStatus && matchesType;
  });
}

function renderStats() {
  const current = visibleProperties();
  totalLots.textContent = current.length;
  saleLots.textContent = current.filter((item) => item.status === "sale").length;
  rentLots.textContent = current.filter((item) => item.status === "rent").length;
}

function renderLots() {
  const filtered = getFilteredLots();
  lotsGrid.innerHTML = filtered
    .map((item) => `
      <article class="lot-card">
        <div class="lot-image">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
          <span class="badge ${item.status === "sale" ? "badge-sale" : "badge-rent"}" style="position:absolute;right:14px;top:14px;">
            ${getStatusLabel(item.status)}
          </span>
        </div>
        <div class="lot-body">
          <div class="lot-top">
            <div>
              <h3 class="card-title">${escapeHtml(item.title)}</h3>
              <p class="card-location">${escapeHtml(item.city)} · ${escapeHtml(item.address)}</p>
            </div>
            <div class="card-price">${formatCurrency(item.price)} <small>${item.status === "rent" ? "/mes" : ""}</small></div>
          </div>
          <p class="card-desc">${escapeHtml(item.description)}</p>
          <div class="lot-meta">
            <span class="chip">${getTypeLabel(item.type)}</span>
            <span class="chip">${formatNumber(item.area)} m²</span>
            <span class="chip">${formatNumber(item.rooms)} habs</span>
            <span class="chip">${formatNumber(item.baths)} baños</span>
          </div>
          <div class="lot-actions">
            <button class="btn primary" data-view="${item.id}" type="button">Ver detalles</button>
            <a class="btn secondary" href="admin.html">Administrar</a>
          </div>
        </div>
      </article>
    `)
    .join("");

  emptyState.classList.toggle("hidden", filtered.length > 0);
}

function openDetails(id) {
  const item = visibleProperties().find((property) => property.id === id);
  if (!item) return;

  dialogContent.innerHTML = `
    <div class="dialog-grid">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
      <div class="dialog-body">
        <span class="badge ${item.status === "sale" ? "badge-sale" : "badge-rent"}">${getStatusLabel(item.status)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
        <div class="dialog-specs">
          <span class="chip">${getTypeLabel(item.type)}</span>
          <span class="chip">${escapeHtml(item.city)}</span>
          <span class="chip">${escapeHtml(item.address)}</span>
          <span class="chip">${formatNumber(item.area)} m²</span>
          <span class="chip">${formatNumber(item.rooms)} habitaciones</span>
          <span class="chip">${formatNumber(item.baths)} baños</span>
        </div>
        <div class="price">${formatCurrency(item.price)} ${item.status === "rent" ? "/ mes" : ""}</div>
        <div class="dialog-actions">
          <a class="btn primary" href="#contacto">Solicitar información</a>
          <a class="btn secondary" href="admin.html">Editar en administrador</a>
        </div>
      </div>
    </div>
  `;
  lotDialog.showModal();
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-view]");
  if (button) {
    openDetails(button.dataset.view);
  }
});

closeDialog.addEventListener("click", () => lotDialog.close());
lotDialog.addEventListener("click", (event) => {
  const rect = lotDialog.getBoundingClientRect();
  const clickedOutside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;
  if (clickedOutside) {
    lotDialog.close();
  }
});

[searchInput, statusFilter, typeFilter].forEach((element) => {
  element.addEventListener("input", renderLots);
  element.addEventListener("change", renderLots);
});

renderStats();
renderLots();
