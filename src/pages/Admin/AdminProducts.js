import React, { useEffect, useState } from 'react';
import {
  getProducts, createProduct, updateProduct, deleteProduct, mapProduct, uploadImage,
} from '../../api/client';
import './AdminProducts.css';

const EMPTY_FORM = {
  title: '', description: '', price: 0, rating: 0,
  stock_quantity: 0, category: '', images: ['', '', ''],
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const load = () =>
    getProducts({ limit: 100 })
      .then((d) => setProducts(d.items.map(mapProduct)))
      .catch((e) => setMessage(e.message));

  useEffect(() => { load(); }, []);

  const setField = (name, value) => setForm((f) => ({ ...f, [name]: value }));
  const setImage = (i, value) =>
    setForm((f) => ({ ...f, images: f.images.map((im, idx) => (idx === i ? value : im)) }));

  const uploadFile = async (i, file) => {
    if (!file) return;
    setMessage(`Uploading image ${i + 1}...`);
    try {
      const url = await uploadImage(file);
      setImage(i, url);
      setMessage(`Image ${i + 1} uploaded to Supabase Storage`);
    } catch (err) {
      setMessage(err.message);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const payload = { ...form, price: Number(form.price), rating: Number(form.rating), stock_quantity: Number(form.stock_quantity) };
      if (editingId) {
        await updateProduct(editingId, payload);
        setMessage('Product updated');
      } else {
        await createProduct(payload);
        setMessage('Product created');
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({
      title: p.title, description: p.description, price: p.price, rating: p.rating,
      stock_quantity: p.stock_quantity, category: p.category,
      images: [...p.images, '', '', ''].slice(0, 3),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.title}"?`)) return;
    try {
      await deleteProduct(p.id);
      setMessage('Product deleted (catalog cache invalidated)');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="admin">
      <h1 className="admin__title">Admin — Products</h1>
      {message && <p className="admin__message">{message}</p>}

      <form className="admin__form" onSubmit={submit}>
        <h2>{editingId ? `Edit product #${editingId}` : 'New product'}</h2>
        <input className="admin__input" placeholder="Title" value={form.title}
               onChange={(e) => setField('title', e.target.value)} required />
        <textarea className="admin__input" placeholder="Description" rows={3} value={form.description}
                  onChange={(e) => setField('description', e.target.value)} />
        <div className="admin__row">
          <input className="admin__input" type="number" step="0.01" placeholder="Price" value={form.price}
                 onChange={(e) => setField('price', e.target.value)} required />
          <input className="admin__input" type="number" step="0.1" min="0" max="5" placeholder="Rating" value={form.rating}
                 onChange={(e) => setField('rating', e.target.value)} />
          <input className="admin__input" type="number" min="0" placeholder="Stock qty" value={form.stock_quantity}
                 onChange={(e) => setField('stock_quantity', e.target.value)} />
          <input className="admin__input" placeholder="Category" value={form.category}
                 onChange={(e) => setField('category', e.target.value)} />
        </div>
        {form.images.map((img, i) => (
          <div key={i} className="admin__image-row">
            <input className="admin__input" placeholder={`Image URL ${i + 1}`} value={img}
                   onChange={(e) => setImage(i, e.target.value)} required />
            <label className="admin__upload-btn">
              Upload
              <input type="file" accept="image/*" hidden
                     onChange={(e) => uploadFile(i, e.target.files?.[0])} />
            </label>
          </div>
        ))}
        <div className="admin__row">
          <button className="admin__btn" type="submit">{editingId ? 'Save' : 'Create'}</button>
          {editingId && (
            <button type="button" className="admin__btn admin__btn--secondary"
                    onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <table className="admin__table">
        <thead>
          <tr>
            <th>ID</th><th>Title</th><th>Price</th><th>Rating</th><th>Stock</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>${p.price.toFixed(2)}</td>
              <td>{p.rating}</td>
              <td>{p.stock_quantity}</td>
              <td>
                <button className="admin__btn admin__btn--small" onClick={() => startEdit(p)}>Edit</button>{' '}
                <button className="admin__btn admin__btn--small admin__btn--danger" onClick={() => remove(p)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminProducts;
