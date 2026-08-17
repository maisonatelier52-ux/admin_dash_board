/**
 * Run with: npm run seed   (from inside /server)
 * Creates (or updates the password of) the initial admin user using the
 * SEED_ADMIN_* values from server/.env. Safe to re-run.
 */
require('dotenv').config();
const connectDB = require('./config/db');
const AdminUser = require('./models/AdminUser');

(async () => {
  await connectDB();

  const name = process.env.SEED_ADMIN_NAME || 'Admin';
  const email = (process.env.SEED_ADMIN_EMAIL || 'admin@example.com').toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!';

  let admin = await AdminUser.findOne({ email });

  if (admin) {
    admin.name = name;
    admin.password = password; // re-hashed by the pre-save hook
    admin.role = 'superadmin';
    admin.isActive = true;
    await admin.save();
    console.log(`✅ Existing admin updated: ${email}`);
  } else {
    admin = await AdminUser.create({
      name,
      email,
      password,
      role: 'superadmin',
    });
    console.log(`✅ Admin created: ${email}`);
  }

  console.log('You can now log in with this email/password from the admin panel login page.');
  process.exit(0);
})().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
