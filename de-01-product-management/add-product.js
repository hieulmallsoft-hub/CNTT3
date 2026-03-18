const STORAGE_KEY = "pm_products_v1";
const NOTICE_KEY = "pm_notice_v1";

const form = document.getElementById("productForm");
const formTitle = document.getElementById("formTitle");
const saveButton = document.getElementById("saveButton");
const resetButton = document.getElementById("resetButton");
const formMessage = document.getElementById("formMessage");

const fields = {
  name: document.getElementById("name"),
  description: document.getElementById("description"),
  price: document.getElementById("price"),
  category: document.getElementById("category"),
  stock: document.getElementById("stock"),
  adminPassword: document.getElementById("adminPassword"),
  confirmPassword: document.getElementById("confirmPassword"),
};

const errorFields = {
  name: document.getElementById("nameError"),
  description: document.getElementById("descriptionError"),
  price: document.getElementById("priceError"),
  category: document.getElementById("categoryError"),
  stock: document.getElementById("stockError"),
  adminPassword: document.getElementById("adminPasswordError"),
  confirmPassword: document.getElementById("confirmPasswordError"),
};

const params = new URLSearchParams(window.location.search);
const editId = params.get("editId");
const isEditMode = Boolean(editId);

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

function showErrors(errors) {
  Object.keys(errorFields).forEach((key) => {
    errorFields[key].textContent = errors[key] || "";
    fields[key].classList.toggle("error-input", Boolean(errors[key]));
  });
}

function parseInputData() {
  return {
    name: fields.name.value.trim(),
    description: fields.description.value.trim(),
    price: fields.price.value.trim(),
    category: fields.category.value.trim(),
    stock: fields.stock.value.trim(),
    adminPassword: fields.adminPassword.value,
    confirmPassword: fields.confirmPassword.value,
  };
}

function validate(data) {
  const errors = {};

  if (!data.name) {
    errors.name = "Ten san pham khong duoc de trong.";
  }

  if (!data.price) {
    errors.price = "Gia san pham khong duoc de trong.";
  } else {
    const priceNumber = Number(data.price);
    if (!Number.isFinite(priceNumber) || priceNumber <= 0) {
      errors.price = "Gia san pham phai la so va lon hon 0.";
    }
  }

  if (!data.category) {
    errors.category = "Vui long chon danh muc.";
  }

  if (!data.stock) {
    errors.stock = "So luong ton kho khong duoc de trong.";
  } else {
    const stockNumber = Number(data.stock);
    if (!Number.isInteger(stockNumber) || stockNumber < 0) {
      errors.stock = "So luong ton kho phai la so nguyen khong am.";
    }
  }

  if (!data.adminPassword) {
    errors.adminPassword = "Mat khau quan tri khong duoc de trong.";
  } else if (data.adminPassword.length < 6) {
    errors.adminPassword = "Mat khau quan tri phai co it nhat 6 ky tu.";
  }

  if (!data.confirmPassword) {
    errors.confirmPassword = "Xac nhan mat khau khong duoc de trong.";
  } else if (data.confirmPassword !== data.adminPassword) {
    errors.confirmPassword = "Xac nhan mat khau phai khop mat khau quan tri.";
  }

  return errors;
}

function generateId() {
  return `p_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
}

function renderMessage(text, isError) {
  formMessage.textContent = text;
  formMessage.style.color = isError ? "var(--danger)" : "var(--ok)";
}

function loadEditData() {
  if (!isEditMode) return;

  const products = readProducts();
  const product = products.find((item) => item.id === editId);

  if (!product) {
    renderMessage("Khong tim thay san pham can sua. Ban co the tao moi san pham khac.", true);
    return;
  }

  formTitle.textContent = "Chinh sua san pham";
  saveButton.textContent = "Cap nhat san pham";

  fields.name.value = product.name ?? "";
  fields.description.value = product.description ?? "";
  fields.price.value = String(product.price ?? "");
  fields.category.value = product.category ?? "";
  fields.stock.value = String(product.stock ?? "");
  fields.adminPassword.value = product.adminPassword ?? "";
  fields.confirmPassword.value = product.adminPassword ?? "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = parseInputData();
  const errors = validate(formData);
  showErrors(errors);

  if (Object.keys(errors).length > 0) {
    renderMessage("Vui long sua cac loi validate truoc khi luu.", true);
    return;
  }

  const products = readProducts();

  if (isEditMode) {
    const index = products.findIndex((item) => item.id === editId);
    if (index === -1) {
      renderMessage("San pham khong con ton tai de cap nhat.", true);
      return;
    }

    products[index] = {
      ...products[index],
      name: formData.name,
      description: formData.description,
      price: Number(formData.price),
      category: formData.category,
      stock: Number(formData.stock),
      adminPassword: formData.adminPassword,
      updatedAt: Date.now(),
    };

    writeProducts(products);
    localStorage.setItem(NOTICE_KEY, "Da cap nhat san pham thanh cong.");
  } else {
    products.push({
      id: generateId(),
      name: formData.name,
      description: formData.description,
      price: Number(formData.price),
      category: formData.category,
      stock: Number(formData.stock),
      adminPassword: formData.adminPassword,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    writeProducts(products);
    localStorage.setItem(NOTICE_KEY, "Da them san pham moi thanh cong.");
  }

  window.location.href = "products.html";
});

resetButton.addEventListener("click", () => {
  if (isEditMode) {
    window.location.href = "products.html";
    return;
  }
  showErrors({});
  renderMessage("", false);
});

loadEditData();
