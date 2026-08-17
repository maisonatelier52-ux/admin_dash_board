'use client';

import { useData } from '../../../../context/DataContext';
import { useToast } from '../../../../context/ToastContext';

function initials(n) {
  return n.split(' ').map(function (p) { return p[0]; }).join('');
}

export default function CommentsPage() {
  const { comments, approveComment, deleteComment, approveAllComments, deleteAllComments } = useData();
  const { showToast } = useToast();

  function handleApprove(id) {
    approveComment(id);
    showToast('Comment approved!', 'success');
  }

  function handleDelete(id) {
    if (!confirm('Delete this comment?')) return;
    deleteComment(id);
    showToast('Deleted.', 'error');
  }

  function handleApproveAll() {
    if (comments.length === 0) return;
    approveAllComments();
    showToast('All approved!', 'success');
  }

  function handleDeleteAll() {
    if (comments.length === 0) return;
    if (!confirm('Delete all comments?')) return;
    deleteAllComments();
    showToast('All deleted!', 'error');
  }

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <h1>Comments</h1>
          <p>Review and moderate reader comments</p>
        </div>
      </div>
      <div className="scard">
        <div className="scard-head">
          <h2>
            Pending Comments{' '}
            <span
              className="badge"
              style={{ background: '#ef4444', color: '#fff', fontSize: '0.62rem', padding: '2px 7px', borderRadius: 99, fontWeight: 700, marginLeft: 6 }}
            >
              {comments.length}
            </span>
          </h2>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              className="btn btn-sm"
              style={{ background: '#dcfce7', color: '#15803d', border: 'none', fontWeight: 700, cursor: 'pointer' }}
              onClick={handleApproveAll}
            >
              Approve All
            </button>
            <button className="btn btn-sm btn-danger" onClick={handleDeleteAll}>Delete All</button>
          </div>
        </div>
        <div id="comments-list">
          {comments.length === 0 && (
            <div style={{ padding: '30px 20px', textAlign: 'center', color: 'var(--muted)' }}>
              No comments to review.
            </div>
          )}
          {comments.map(function (c) {
            return (
              <div className="comment-item" key={c.id}>
                <div className="c-avatar">{initials(c.name)}</div>
                <div className="c-body">
                  <div className="c-name">{c.name}</div>
                  <div className="c-article">On: {c.article}</div>
                  <div className="c-text">{c.text}</div>
                  <div className="c-meta">{c.date}</div>
                  <div className="c-actions">
                    <button
                      className="btn btn-sm"
                      style={{ background: '#dcfce7', color: '#15803d', border: 'none', cursor: 'pointer', fontWeight: 700 }}
                      onClick={function () { handleApprove(c.id); }}
                    >
                      ✓ Approve
                    </button>
                    <button className="btn btn-ghost btn-sm">Reply</button>
                    <button className="btn btn-danger btn-sm" onClick={function () { handleDelete(c.id); }}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}