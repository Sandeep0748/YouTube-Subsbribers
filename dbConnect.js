const mongoose = require('mongoose');


const connectToDatabase = async (DATABASE_URL) => {
  if (!DATABASE_URL) {
    console.warn('MONGO_URI not set, database connection skipped');
    return;
  }
    try {
        await mongoose.connect(DATABASE_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('connected to database');
    } catch (error) {
        console.error('Error connecting to database:', error); 
    }
};

module.exports = connectToDatabase;