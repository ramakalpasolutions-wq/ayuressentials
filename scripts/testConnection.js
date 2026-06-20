const mongoose = require('mongoose')
require('dotenv').config({ path: '.env.local' })

console.log('🔍 Testing MongoDB connection...\n')
console.log('URI:', process.env.MONGODB_URI?.replace(/:([^:@]+)@/, ':****@'))
console.log('')

mongoose
  .connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  })
  .then(() => {
    console.log('✅ SUCCESS! Connected to MongoDB')
    console.log('📊 Database:', mongoose.connection.name)
    console.log('🌐 Host:', mongoose.connection.host)
    process.exit(0)
  })
  .catch((err) => {
    console.error('❌ FAILED to connect:')
    console.error('Error code:', err.code)
    console.error('Message:', err.message)
    console.log('\n💡 Common fixes:')
    console.log('  1. Add 0.0.0.0/0 to Atlas → Network Access')
    console.log('  2. Check if password is correct')
    console.log('  3. Try different WiFi / mobile hotspot')
    console.log('  4. Check Atlas → Database → cluster status')
    process.exit(1)
  })