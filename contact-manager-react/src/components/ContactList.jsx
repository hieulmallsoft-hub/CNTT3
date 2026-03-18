function ContactList({ contacts, onEdit, onDelete }) {
  return (
    <div className="card mt-3">
      <div className="card-body p-0">
        <div className="d-flex justify-content-between align-items-center px-3 py-3 border-bottom">
          <h2 className="h5 mb-0">Danh sach danh ba</h2>
          <span className="badge text-bg-secondary">{contacts.length} lien he</span>
        </div>

        {contacts.length === 0 ? (
          <p className="text-secondary px-3 py-4 mb-0">Chua co lien he nao. Hay them lien he moi.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-3">#</th>
                  <th>Ho ten</th>
                  <th>So dien thoai</th>
                  <th>Email</th>
                  <th className="text-end pe-3">Hanh dong</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact, index) => (
                  <tr key={contact.id}>
                    <td className="ps-3 fw-semibold">{index + 1}</td>
                    <td>{contact.name}</td>
                    <td>{contact.phone}</td>
                    <td>{contact.email}</td>
                    <td className="text-end pe-3">
                      <button
                        type="button"
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => onEdit(contact)}
                      >
                        Sua
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => onDelete(contact.id)}
                      >
                        Xoa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactList;
