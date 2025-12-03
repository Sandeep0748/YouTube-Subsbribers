const dbConnect = require('./dbConnect')

require('dotenv').config()
const app = require('./src/app')
const mongoose = require('mongoose')
const port = process.env.PORT || 3000

// Note: Middleware is already configured in src/app.js

// Connect to DATABASE
// const DATABASE_URL = "mongodb://127.0.0.1:27017/subscribers";

//Connect to Cloud DATABASE (MongoDB Database) 
const DATABASE_URL = process.env.MONGO_URI

// Connect to MongoDB
if (DATABASE_URL) {
   dbConnect(DATABASE_URL).catch((error) => {
        console.error('Error connecting to database:', error);
    
   } );
} else {
    console.warn('MONGO_URI not set, database connection skipped')
}

// For local development, start the server
if (require.main === module) {
    app.listen(port, () => console.log(`App listening on port ${port}!`))
}

// Export app for Vercel serverless functions
// This ensures all routes work correctly on Vercel
// Vercel will use this as the serverless function handler
module.exports = app
