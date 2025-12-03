require('dotenv').config();
const { URL } = require('url');
const app = require('../src/app');
const mongoose = require('mongoose');

const DATABASE_URL = process.env.MONGO_URI;
let dbPromise;

function normalizePath(pathname = '') {
    const trimmed = pathname.replace(/^\/+/, '');
    return trimmed ? `/${trimmed}` : '/';
}

function restoreOriginalPath(req) {
    if (!req.url.includes('?')) return;

    const parsed = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const originalPath = parsed.searchParams.get('path');

    if (originalPath === null) return;

    parsed.searchParams.delete('path');
    const queryString = parsed.searchParams.toString();
    const nextPath = normalizePath(originalPath);
    req.url = queryString ? `${nextPath}?${queryString}` : nextPath;
}

async function connectToDatabase() {
    if (!DATABASE_URL) {
        console.warn('MONGO_URI not set, database connection skipped');
        return;
    }

    if (!dbPromise) {
        dbPromise = mongoose.connect(DATABASE_URL, { useNewUrlParser: true, useUnifiedTopology: true });
        const db = mongoose.connection;
        db.on('error', (err) => console.error(err));
        db.once('open', () => console.log('connected to database'));
    }

    return dbPromise;
}

module.exports = async (req, res) => {
    restoreOriginalPath(req);
    await connectToDatabase();
    return app(req, res);
};

