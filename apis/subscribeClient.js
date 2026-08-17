'use client';

// Client-side helper for newsletter signup forms (Header, Footer, category
// sidebar). Unlike publicApi.js (server-only, used in Server Components),
// this runs in the browser since it's triggered by a form submit.

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function subscribeToNewsletter(email, source) {
  const res = await fetch(`${API_BASE_URL}/public/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, source }),
  });

  let payload = null;
  try {
    payload = await res.json();
  } catch {
    // non-JSON response
  }

  if (!res.ok) {
    const message = (payload && payload.message) || 'Something went wrong. Please try again.';
    throw new Error(message);
  }

  return payload;
}
