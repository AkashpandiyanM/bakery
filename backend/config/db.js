const mongoose = require('mongoose');
const dns = require('dns');

// Fix for Windows/ISP DNS blocking SRV lookup (querySrv ECONNREFUSED) for MongoDB Atlas
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // fallback silently if custom DNS servers can't be set
}

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sweetoven';
  const isAtlas = mongoURI.includes('mongodb+srv://') || mongoURI.includes('mongodb.net');

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: isAtlas ? 15000 : 5000,
    });
    console.log(`✅ MongoDB Connected (${isAtlas ? 'Atlas Cloud' : 'Local'}): Host: ${conn.connection.host} | DB: ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ Primary MongoDB Connection Failed (${error.message})`);

    // Fallback to In-Memory DB if primary connection fails
    try {
      console.warn('⚠️ Starting In-Memory MongoDB Server fallback...');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      const uri = mongoServer.getUri();
      const conn = await mongoose.connect(uri);
      console.log(`🚀 In-Memory MongoDB Server running & connected at ${uri}`);
    } catch (memErr) {
      console.error(`❌ In-Memory MongoDB Fallback Failed: ${memErr.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
