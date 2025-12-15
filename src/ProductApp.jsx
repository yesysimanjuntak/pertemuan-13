import { useState } from "react";

function ProductApp() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setProducts(
        products.map((p) =>
          p.id === editId ? { ...p, name, price } : p
        )
      );
      setEditId(null);
    } else {
      setProducts([
        ...products,
        { id: Date.now(), name, price },
      ]);
    }

    setName("");
    setPrice("");
  };

  const handleDelete = (id) => {
    if (!confirm("Yakin hapus?")) return;
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h1>Manajemen Produk 🛒</h1>

      <h2>{editId ? "Edit Produk" : "Tambah Produk Baru"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nama Produk"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Harga"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <button type="submit">
          {editId ? "Update" : "Tambah"}
        </button>
      </form>

      <h2>Daftar Produk</h2>

      {products.length === 0 ? (
        <p>Tidak ada produk ditemukan.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>Harga</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>
                  <button
                    onClick={() => {
                      setEditId(p.id);
                      setName(p.name);
                      setPrice(p.price);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    style={{ marginLeft: 10, background: "red", color: "white" }}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ProductApp;
