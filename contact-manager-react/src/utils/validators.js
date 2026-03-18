const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^0\d{9}$/;

export function validateContact(values) {
  const errors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();

  if (!name) {
    errors.name = "Ten khong duoc de trong.";
  } else if (name.length > 30) {
    errors.name = "Ten khong duoc qua 30 ky tu.";
  }

  if (!phone) {
    errors.phone = "So dien thoai khong duoc de trong.";
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = "So dien thoai phai co 10 so va bat dau bang 0.";
  }

  if (!email) {
    errors.email = "Email khong duoc de trong.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Email khong dung dinh dang.";
  }

  return errors;
}
