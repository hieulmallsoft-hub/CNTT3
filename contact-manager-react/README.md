# Contact Manager (React)

## Cau truc thu muc

```text
contact-manager-react/
  index.html
  package.json
  vite.config.js
  src/
    App.jsx
    main.jsx
    components/
      ContactForm.jsx
      ContactList.jsx
    utils/
      validators.js
    styles/
      app.css
```

## Yeu cau da lam

- React Hooks: `useState`, `useEffect`
- Bootstrap 5 cho giao dien
- Them / Sua / Xoa lien he
- Moi lien he co `id` duy nhat
- Validate:
  - Ten: khong rong, toi da 30 ky tu
  - So dien thoai: 10 so, bat dau bang `0`
  - Email: dung dinh dang
- Luu du lieu bang `localStorage`

## Chay du an

```bash
npm install
npm run dev
```

## Test nhanh

1. Them lien he hop le -> danh sach tang 1 dong.
2. Nhap sai ten/sdt/email -> hien loi validate.
3. Bam `Sua` -> cap nhat thong tin -> bang hien thi du lieu moi.
4. Bam `Xoa` -> xac nhan -> xoa dung dong.
5. Tai lai trang -> du lieu van con (localStorage).
