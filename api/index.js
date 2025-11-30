require('dotenv').config()
const app = require('../src/app')
const mongoose = require('mongoose')

//Connect to Cloud DATABASE (MongoDB Database) 
const DATABASE_URL = process.env.MONGO_URI

// Connect to MongoDB
if (DATABASE_URL) {
    mongoose.connect(DATABASE_URL, { useNewUrlParser: true, useUnifiedTopology: true });
    const db = mongoose.connection
    db.on('error', (err) => console.log(err))
    db.once('open', () => console.log('connected to database'))
} else {
    console.warn('MONGO_URI not set, database connection skipped')
}

// Export app for Vercel serverless functions
// This file in the api directory will be automatically used by Vercel
module.exports = app

