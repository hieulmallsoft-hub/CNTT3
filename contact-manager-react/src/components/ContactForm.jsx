function ContactForm({
  values,
  errors,
  isEditing,
  onChange,
  onSubmit,
  onCancelEdit,
}) {
  return (
    <div className="card">
      <div className="card-body">
        <h2 className="h5 mb-3">{isEditing ? "Cap nhat danh ba" : "Them moi danh ba"}</h2>

        <form onSubmit={onSubmit} noValidate>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label fw-semibold" htmlFor="name">
                Ho va ten
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                value={values.name}
                onChange={onChange}
                placeholder="Vi du: Nguyen Van A"
              />
              <div className="invalid-feedback">{errors.name}</div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold" htmlFor="phone">
                So dien thoai
              </label>
              <input
                id="phone"
                name="phone"
                type="text"
                className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                value={values.phone}
                onChange={onChange}
                placeholder="0xxxxxxxxx"
              />
              <div className="invalid-feedback">{errors.phone}</div>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                value={values.email}
                onChange={onChange}
                placeholder="abc@email.com"
              />
              <div className="invalid-feedback">{errors.email}</div>
            </div>
          </div>

          <div className="d-flex gap-2 mt-3">
            <button type="submit" className="btn btn-primary px-4">
              {isEditing ? "Cap nhat" : "Luu danh ba"}
            </button>

            {isEditing && (
              <button type="button" className="btn btn-outline-secondary" onClick={onCancelEdit}>
                Huy sua
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
