import React, { useEffect, useState } from 'react';
import {
  getProducts, createProduct, updateProduct, deleteProduct, mapProduct, uploadImage,
} from '../../api/client';
import './AdminProducts.css';

// слот картинки: либо уже загруженный URL, либо выбранный файл (загружается при сохранении)
const emptySlot = { url: '', file: null, preview: '' };
const emptySlots = () => [emptySlot, emptySlot, emptySlot].map((s) => ({ ...s }));

const EMPTY_FORM = {
  title: '', description: '', price: 0, rating: 0,
  stock_quantity: 0, category: '',
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [slots, setSlots] = useState(emptySlots());
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const load = () =>
    getProducts({ limit: 100 })
      .then((d) => setProducts(d.items.map(mapProduct)))
      .catch((e) => setMessage(e.message));

  useEffect(() => { load(); }, []);

  const setField = (name, value) => setForm((f) => ({ ...f, [name]: value }));

  const setSlot = (i, patch) =>
    setSlots((old) => old.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));

  const pickFile = (i, file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setMessage('Файл должен быть изображением');
      return;
    }
    // локальное превью до загрузки в хранилище
    const preview = URL.createObjectURL(file);
    setSlot(i, { file, preview, url: '' });
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    setBusy(true);
    try {
      // 1. загружаем выбранные файлы в Supabase Storage, собираем итоговые URL
      const urls = [];
      for (let i = 0; i < slots.length; i++) {
        const slot = slots[i];
        if (slot.file) {
          setMessage(`Uploading image ${i + 1}...`);
          urls.push(await uploadImage(slot.file));
        } else if (slot.url) {
          urls.push(slot.url);
        }
      }
      if (urls.length < 3) {
        setBusy(false);
        setMessage('Нужны все 3 картинки (выберите файлы или оставьте существующие при редактировании)');
        return;
      }

      const payload = { ...form, price: Number(form.price), rating: Number(form.rating), stock_quantity: Number(form.stock_quantity), images: urls };
      if (editingId) {
        await updateProduct(editingId, payload);
        setMessage('Product updated');
      } else {
        await createProduct(payload);
        setMessage('Product created');
      }
      slots.forEach((s) => s.preview && URL.revokeObjectURL(s.preview));
      setForm(EMPTY_FORM);
      setSlots(emptySlots());
      setEditingId(null);
      load();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({ title: p.title, description: p.description, price: p.price, rating: p.rating, stock_quantity: p.stock_quantity, category: p.category });
    // при редактировании существующие картинки остаются как URL, их можно заменить файлами
    setSlots(p.images.slice(0, 3).map((url) => ({ url, file: null, preview: url })));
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

        <div className="admin__slots">
          {slots.map((slot, i) => (
            <label key={i} className="admin__slot">
              {slot.preview
                ? <img src={slot.preview} alt={`Image ${i + 1}`} className="admin__slot-preview" />
                : <span className="admin__slot-plus">+</span>}
              <span className="admin__slot-label">
                {slot.file ? `${i + 1}. ${slot.file.name}` : slot.url ? `${i + 1}. готово ✓` : `Image ${i + 1}`}
              </span>
              <input type="file" accept="image/*" hidden
                     onChange={(e) => pickFile(i, e.target.files?.[0])} />
            </label>
          ))}
        </div>

        <div className="admin__row">
          <button className="admin__btn" type="submit" disabled={busy}>
            {busy ? 'Uploading...' : editingId ? 'Save' : 'Create'}
          </button>
          {editingId && (
            <button type="button" className="admin__btn admin__btn--secondary"
                    onClick={() => { setEditingId(null); setForm(EMPTY_FORM); setSlots(emptySlots()); }}>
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
