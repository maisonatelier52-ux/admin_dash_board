'use client';

import { useState, useEffect } from 'react';
import { useToast } from '../../../../context/ToastContext';
import { useAuth } from '../../../../context/AuthContext';
import { usersApi } from '../../../../apis/adminApi';

const ACCESS_PAGES = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'articles', label: 'Articles' },
  { id: 'categories', label: 'Categories' },
  { id: 'authors', label: 'Authors' },
  { id: 'comments', label: 'Comments' },
  { id: 'media', label: 'Media Upload' },
  { id: 'slides', label: 'Slides' },
  { id: 'static-pages', label: 'Static Pages' },
  { id: 'subscriptions', label: 'Subscriptions' },
  { id: 'homepage', label: 'Homepage Builder' },
  { id: 'header-builder', label: 'Header Builder' },
  { id: 'footer-builder', label: 'Footer Builder' },
  { id: 'article-page-builder', label: 'Article Page Builder' },
  { id: 'category-page-builder', label: 'Category Page Builder' },
  { id: 'author-page-builder', label: 'Author Page Builder' },
];

const EMPTY_FORM = {
  editId: '',
  name: '',
  email: '',
  password: '',
  role: 'admin',
  accessPages: [],
};

function initials(name) {
  return String(name || '')
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function UsersPage() {
  const { showToast } = useToast();
  const { admin } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  function loadUsers() {
    setLoading(true);
    usersApi.list()
      .then(function (res) { setUsers(res.data || []); })
      .catch(function (err) { showToast(err.message || 'Failed to load users.', 'error'); })
      .finally(function () { setLoading(false); });
  }

  useEffect(function () {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function openNew() {
    setForm(EMPTY_FORM);
    setShowModal(true);
  }

  function openEdit(u) {
    setForm({
      editId: u._id,
      name: u.name,
      email: u.email,
      password: '',
      role: u.role,
      accessPages: u.accessPages || [],
    });
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  function updateField(field, value) {
    setForm(function (prev) { return Object.assign({}, prev, { [field]: value }); });
  }

  function toggleAccessPage(id) {
    setForm(function (prev) {
      const has = prev.accessPages.includes(id);
      const accessPages = has
        ? prev.accessPages.filter(function (p) { return p !== id; })
        : [...prev.accessPages, id];
      return Object.assign({}, prev, { accessPages: accessPages });
    });
  }

  function handleSave() {
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name || !email) {
      showToast('Name and email are required.', 'error');
      return;
    }
    if (!form.editId && !form.password) {
      showToast('Password is required for a new user.', 'error');
      return;
    }

    const payload = {
      name: name,
      email: email,
      role: form.role,
      accessPages: form.role === 'superadmin' ? [] : form.accessPages,
    };
    if (form.password) payload.password = form.password;

    setSaving(true);
    const req = form.editId
      ? usersApi.update(form.editId, payload)
      : usersApi.create(payload);

    req
      .then(function () {
        showToast(form.editId ? 'User updated.' : 'User created.', 'success');
        closeModal();
        loadUsers();
      })
      .catch(function (err) { showToast(err.message || 'Failed to save user.', 'error'); })
      .finally(function () { setSaving(false); });
  }

  function handleDelete(u) {
    if (!confirm('Delete user "' + u.name + '"? This cannot be undone.')) return;
    usersApi.remove(u._id)
      .then(function () {
        showToast('User deleted.', 'error');
        loadUsers();
      })
      .catch(function (err) { showToast(err.message || 'Failed to delete user.', 'error'); });
  }

  const isSelf = (u) => admin && admin._id === u._id;

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <h1>Users</h1>
          <p>Create admin-panel accounts and control which pages each one can access.</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>
          <i className="fa-solid fa-plus"></i> Add User
        </button>
      </div>

      <div className="scard">
        {loading ? (
          <p style={{ padding: '2rem', color: 'var(--muted)' }}>Loading users&hellip;</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Access</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(function (u) {
                const self = isSelf(u);
                return (
                  <tr key={u._id}>
                    <td>
                      <div className="art-thumb-wrap">
                        <div className="art-thumb">{initials(u.name)}</div>
                        <div>
                          <div className="art-title">{u.name}{self ? ' (you)' : ''}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={'pill ' + (u.role === 'superadmin' ? 'pill-yellow' : 'pill-blue')}>
                        {u.role === 'superadmin' ? 'Super Admin' : 'Admin'}
                      </span>
                    </td>
                    <td style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>
                      {u.role === 'superadmin'
                        ? 'All pages'
                        : `${(u.accessPages || []).length} of ${ACCESS_PAGES.length} pages`}
                    </td>
                    <td>
                      <span style={{ color: u.isActive ? 'var(--success)' : 'var(--danger)', fontSize: '0.82rem' }}>
                        &#9679; {u.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td>
                      {self ? (
                        <span style={{ color: 'var(--muted)' }}>&mdash;</span>
                      ) : (
                        <div className="action-btns">
                          <a className="btn-icon edit" style={{ cursor: 'pointer' }} onClick={function () { openEdit(u); }}>
                            <i className="fa-solid fa-pen-to-square"></i>
                          </a>
                          <a className="btn-icon del" style={{ cursor: 'pointer' }} onClick={function () { handleDelete(u); }}>
                            <i className="fa-solid fa-trash"></i>
                          </a>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        {!loading && (
          <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--muted)', fontSize: '0.82rem' }}>
            {users.length} users total
          </div>
        )}
      </div>

      <div className="modal-overlay" style={{ display: showModal ? 'flex' : 'none' }}>
        <div className="lc-modal">
          <div className="modal-head">
            <h3>{form.editId ? 'Edit User' : 'Add User'}</h3>
            <button className="modal-close" onClick={closeModal}>x</button>
          </div>

          <div className="form-grid">
            <div className="fg">
              <label>Name</label>
              <input
                type="text"
                value={form.name}
                onChange={function (e) { updateField('name', e.target.value); }}
              />
            </div>
            <div className="fg">
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={function (e) { updateField('email', e.target.value); }}
              />
            </div>
            <div className="fg">
              <label>{form.editId ? 'New Password (leave blank to keep current)' : 'Password'}</label>
              <input
                type="password"
                value={form.password}
                onChange={function (e) { updateField('password', e.target.value); }}
              />
            </div>
            <div className="fg">
              <label>Role</label>
              <select
                value={form.role}
                onChange={function (e) { updateField('role', e.target.value); }}
              >
                <option value="admin">Admin</option>
                <option value="superadmin">Super Admin</option>
              </select>
            </div>

            {form.role === 'admin' && (
              <div className="fg full">
                <label>Page Access</label>
                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8,
                  maxHeight: 220, overflowY: 'auto', border: '1px solid var(--border)',
                  borderRadius: 8, padding: 12,
                }}>
                  {ACCESS_PAGES.map(function (p) {
                    return (
                      <label key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={form.accessPages.includes(p.id)}
                          onChange={function () { toggleAccessPage(p.id); }}
                        />
                        {p.label}
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="form-foot">
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving…' : form.editId ? 'Update User' : 'Create User'}
            </button>
            <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
