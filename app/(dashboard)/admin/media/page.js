'use client';

import { useState, useRef, useEffect } from 'react';
import { useToast } from '../../../../context/ToastContext';
import { mediaApi } from '../../../../apis/adminApi';

function isVideo(type) {
  return type === 'video';
}

function fmtSize(bytes) {
  if (!bytes) return '0MB';
  return (bytes / 1024 / 1024).toFixed(1) + 'MB';
}

export default function MediaPage() {
  const { showToast } = useToast();

  const [mediaFiles, setMediaFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [filterType, setFilterType] = useState('All Files');
  const [selected, setSelected] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(function () {
    mediaApi.list()
      .then(function (res) {
        setMediaFiles((res.data || []).filter(Boolean));
      })
      .catch(function (err) {
        showToast(err.message || 'Failed to load media.', 'error');
      })
      .finally(function () {
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = mediaFiles.filter(function (m) {
    if (filterType === 'Images') return !isVideo(m.type);
    if (filterType === 'Videos') return isVideo(m.type);
    return true;
  });

  const totalBytes = mediaFiles.reduce(function (sum, m) { return sum + (m.size || 0); }, 0);

  function handleFiles(fileList) {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    mediaApi.upload(fileList)
      .then(function (res) {
        const uploaded = (res.data || []).filter(Boolean);
        setMediaFiles(function (prev) { return [...uploaded, ...prev]; });
        showToast(uploaded.length + ' file(s) uploaded!', 'success');
      })
      .catch(function (err) {
        showToast(err.message || 'Upload failed.', 'error');
      })
      .finally(function () {
        setUploading(false);
      });
  }

  function handleBrowseClick() {
    fileInputRef.current.click();
  }

  function handleFileInputChange(e) {
    handleFiles(e.target.files);
    e.target.value = '';
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragActive(true);
  }

  function handleDragLeave(e) {
    e.preventDefault();
    setDragActive(false);
  }

  function toggleSelect(id) {
    setSelected(function (prev) {
      if (prev.indexOf(id) !== -1) {
        return prev.filter(function (n) { return n !== id; });
      }
      return [...prev, id];
    });
  }

  function handleSelectAll() {
    if (selected.length === filtered.length) {
      setSelected([]);
    } else {
      setSelected(filtered.map(function (m) { return m.id; }));
    }
  }

  function handleDeleteSelected() {
    if (selected.length === 0) {
      showToast('No files selected.', 'error');
      return;
    }
    if (!confirm('Delete ' + selected.length + ' selected file(s)?')) return;
    mediaApi.removeMany(selected)
      .then(function () {
        setMediaFiles(function (prev) { return prev.filter(function (m) { return selected.indexOf(m.id) === -1; }); });
        setSelected([]);
        showToast('Selected deleted!', 'error');
      })
      .catch(function (err) { showToast(err.message || 'Delete failed.', 'error'); });
  }

  function handleDeleteOne(id) {
    if (!confirm('Delete this file?')) return;
    mediaApi.remove(id)
      .then(function () {
        setMediaFiles(function (prev) { return prev.filter(function (m) { return m.id !== id; }); });
        setSelected(function (prev) { return prev.filter(function (n) { return n !== id; }); });
        showToast('Deleted.', 'error');
      })
      .catch(function (err) { showToast(err.message || 'Delete failed.', 'error'); });
  }

  function handleCopyUrl(src) {
    navigator.clipboard.writeText(src).then(function () {
      showToast('Copied URL!', 'info');
    }).catch(function () {
      showToast('Could not copy URL.', 'error');
    });
  }

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <h1>Media Library</h1>
          <p>Upload and manage images and videos</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <select
            className="filter-sel"
            value={filterType}
            onChange={function (e) { setFilterType(e.target.value); }}
          >
            <option>All Files</option>
            <option>Images</option>
            <option>Videos</option>
          </select>
        </div>
      </div>

      <div className="scard">
        <div
          className="upload-zone"
          onClick={handleBrowseClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          style={{ borderColor: dragActive ? 'var(--primary)' : undefined, cursor: 'pointer', opacity: uploading ? 0.6 : 1 }}
        >
          <i className="fa-solid fa-cloud-arrow-up"></i>
          <p>{uploading ? 'Uploading...' : 'Drag & drop files here or'}</p>
          <strong>Browse to Upload</strong>
          <p style={{ marginTop: 6, fontSize: '0.72rem' }}>JPG, PNG, GIF, MP4 up to 50MB</p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,video/*"
            style={{ display: 'none' }}
            onChange={handleFileInputChange}
            disabled={uploading}
          />
        </div>

        <div style={{ padding: '0 16px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>
            {mediaFiles.length} files - {fmtSize(totalBytes)} used
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn-ghost btn-sm" onClick={handleSelectAll}>
              {selected.length === filtered.length && filtered.length > 0 ? 'Deselect All' : 'Select All'}
            </button>
            <button className="btn btn-danger btn-sm" onClick={handleDeleteSelected}>Delete Selected</button>
          </div>
        </div>

        {loading ? (
          <div style={{ padding: 30, textAlign: 'center', color: 'var(--muted)' }}>Loading media...</div>
        ) : (
          <div className="media-full-grid" id="media-full-grid">
            {filtered.map(function (m) {
              const isSelected = selected.indexOf(m.id) !== -1;
              return (
                <div className="media-full-item" key={m.id} style={{ outline: isSelected ? '2px solid var(--primary)' : 'none' }}>
                  {isVideo(m.type) ? (
                    <video src={m.src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onClick={function () { toggleSelect(m.id); }} />
                  ) : (
                    <img src={m.src} alt={m.name} onClick={function () { toggleSelect(m.id); }} style={{ cursor: 'pointer' }} />
                  )}
                  <div className="mf-overlay">
                    <button onClick={function () { handleCopyUrl(m.src); }} title="Copy URL">
                      <i className="fa-solid fa-link"></i>
                    </button>
                    <button onClick={function () { handleDeleteOne(m.id); }} title="Delete">
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                  <div className="mf-name">{m.name}</div>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div style={{ padding: 24, color: 'var(--muted)', gridColumn: '1 / -1', textAlign: 'center' }}>
                No media yet - upload your first file above.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}