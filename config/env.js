require('dotenv').config({ quiet: true });

const { SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

if (!SESSION_SECRET) {
    console.error('Falta SESSION_SECRET. Copiá .env.example como .env y completalo.');
    process.exit(1);
}

module.exports = {
    sessionSecret: SESSION_SECRET,
    adminEmail: (ADMIN_EMAIL || 'admin@playspot.com').toLowerCase().trim(),
    adminPassword: ADMIN_PASSWORD
};
