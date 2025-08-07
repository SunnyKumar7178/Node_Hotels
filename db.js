// const mongoose = require('mongoose');
// // define the mongo DB connection URL
// const mongoURL = 'mongodb://localhost:27017/mydatabase';//here you acn replace the mydatabase name according to user define database name
// // set up mongo DB connction
// mongoose.connect(mongoURL,{
//     useNewUrlParser: true,  //it use for stablish connection
//     useUnifiedTopology: true
// })

//  //mongoose.connect(mongoURL);
// //   //.then(() => console.log("Connected to MongoDB server"))
// //   .catch((err) => console.error("MongoDB connection error:", err));


// const db = mongoose.connection;

// db.on('conncted',()=>{
//     console.log('Conncted to mongo DB server');
    
// });

// db.on('error',(err)=>{
//     console.error('mongoDB connection error:',err);
    
// });

// db.on('disconnected',()=>{
//     console.log('Disconncted to mongo DB server');
    
// });

// module.exports= db;







// db.js
const mongoose = require('mongoose');
require('dotenv').config();

// MongoDB connection string
//const mongoURL = 'mongodb://localhost:27017/hotels';
//const mongoURL = process.env.MONGODB_URL_LOCAL;
//const mongoURL = 'mongodb+srv://sunny7178:Sunny1234@cluster0.0upv2ib.mongodb.net/';
const mongoURL = process.env.MONGODB_URL;
// Connect to MongoDB (no need for deprecated options)
mongoose.connect(mongoURL)
  .then(() => console.log("✅ MongoDB server connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

// Get the default connection
const db = mongoose.connection;

// Optional event listeners
db.on('connected', () => {
  console.log('🔌 MongoDB connection is open');
});

db.on('error', (err) => {
  console.error('❗ MongoDB connection error:', err);
});

db.on('disconnected', () => {
  console.log('⚠️ MongoDB disconnected');
});

module.exports = db;
