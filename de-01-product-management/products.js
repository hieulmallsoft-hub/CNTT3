const STORAGE_KEY = "pm_products_v1";
const NOTICE_KEY = "pm_notice_v1";

const productTableBody = document.getElementById("productTableBody");
const emptyState = document.getElementById("emptyState");
const tableSummary = document.getElementById("tableSummary");
const notice = document.getElementById("notice");

const priceFormatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0,
});

function readProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function showNotice(text) {
  notice.textContent = text || "";
}

function createButton(label, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `btn ${className}`;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function renderRows(products) {
  productTableBody.innerHTML = "";

  products.forEach((product, index) => {
    const row = document.createElement("tr");

    const indexCell = document.createElement("td");
    indexCell.textContent = String(index + 1);

    const nameCell = document.createElement("td");
    const nameDiv = document.createElement("div");
    nameDiv.className = "product-name";
    nameDiv.textContent = product.name;
    const descDiv = document.createElement("div");
    descDiv.className = "product-desc";
    descDiv.textContent = product.description || "Khong co mo ta";
    nameCell.append(nameDiv, descDiv);

    const categoryCell = document.createElement("td");
    categoryCell.textContent = product.category || "-";

    const priceCell = document.createElement("td");
    priceCell.textContent = priceFormatter.format(product.price || 0);

    const stockCell = document.createElement("td");
    stockCell.textContent = String(product.stock ?? 0);

    const actionCell = document.createElement("td");
    const actionWrap = document.createElement("div");
    actionWrap.className = "table-actions";

    const editButton = createButton("Sua", "btn-warning", () => {
      window.location.href = `add-product.html?editId=${encodeURIComponent(product.id)}`;
    });

    const deleteButton = createButton("Xoa", "btn-danger", () => {
      const shouldDelete = window.confirm(`Ban co chac muon xoa "${product.name}" khong?`);
      if (!shouldDelete) return;

      const allProducts = readProducts().filter((item) => item.id !== product.id);
      writeProducts(allProducts);
      showNotice("Da xoa san pham thanh cong.");
      refreshTable();
    });

    actionWrap.append(editButton, deleteButton);
    actionCell.appendChild(actionWrap);

    row.append(indexCell, nameCell, categoryCell, priceCell, stockCell, actionCell);
    productTableBody.appendChild(row);
  });
}

function refreshTable() {
  const allProducts = readProducts();
  renderRows(allProducts);

  const hasProducts = allProducts.length > 0;
  emptyState.style.display = hasProducts ? "none" : "block";
  tableSummary.textContent = `Tong so san pham: ${allProducts.length}.`;
}

const savedNotice = localStorage.getItem(NOTICE_KEY);
if (savedNotice) {
  showNotice(savedNotice);
  localStorage.removeItem(NOTICE_KEY);
}

refreshTable();
