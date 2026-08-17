require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

const connectDB = require('./config/db');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

const app = express();

// ─── Core middleware ───────────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// ─── CORS ───────────────────────────────────────────────────────────────────
// The admin panel (Next.js, e.g. http://localhost:3000) runs on a different
// port than this API (default http://localhost:5000), so CORS must be
// enabled explicitly. Set CORS_ORIGIN in server/.env to the admin panel's URL.
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

// ─── Routes ─────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Admin panel API is running' });
});

app.use('/api', routes);

// ─── 404 + error handler (must be last) ────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// ─── Start: connect to MongoDB first, then start listening ────────────────
// This guarantees you only ever see "API server running" after Mongo has
// actually confirmed the connection, and the terminal message below makes
// a successful connection obvious at a glance.
(async () => {
  await connectDB();

  console.log('✅ Connected to MongoDB successfully!');

  app.listen(PORT, () => {
    console.log(`🚀 API server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    console.log(`   Health check: http://localhost:${PORT}/api/health`);
  });
})();

module.exports = app;
