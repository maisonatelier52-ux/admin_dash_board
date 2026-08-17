'use client';

import { useState } from 'react';
import { subscribeToNewsletter } from '../../../apis/subscribeClient';

// Drop-in replacement for static newsletter <form> markup used in the
// category sidebar, footer, homepage widgets, etc. Keeps the same classes
// so the visual design is unchanged — just adds real submit behavior.
export default function NewsletterForm({
  source = 'sidebar',
  formClassName = 'cat-two-search-form',
  inputClassName = 'cat-two-search-input',
  buttonClassName = 'cat-two-search-button',
  placeholder = 'Your email…',
  buttonText = 'Join',
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | done | error
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    subscribeToNewsletter(email.trim(), source)
      .then(function (res) {
        setStatus('done');
        setMessage((res && res.message) || 'Subscribed!');
        setEmail('');
      })
      .catch(function (err) {
        setStatus('error');
        setMessage(err.message || 'Something went wrong.');
      });
  }

  if (status === 'done') {
    return <p style={{ fontSize: 13, color: '#18448a', fontWeight: 600 }}>{message}</p>;
  }

  return (
    <form className={formClassName} onSubmit={handleSubmit}>
      <input
        type="email"
        className={inputClassName}
        placeholder={placeholder}
        value={email}
        onChange={function (e) { setEmail(e.target.value); }}
        required
      />
      <button type="submit" className={buttonClassName} disabled={status === 'loading'}>
        {status === 'loading' ? '…' : buttonText}
      </button>
      {status === 'error' && (
        <p style={{ fontSize: 11.5, color: '#c00', marginTop: 4, width: '100%' }}>{message}</p>
      )}
    </form>
  );
}
