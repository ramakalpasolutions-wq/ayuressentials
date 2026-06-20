const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
require('dotenv').config({ path: '.env.local' })

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, lowercase: true },
    password: { type: String, select: false },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
  },
  { timestamps: true }
)

const User = mongoose.models.User || mongoose.model('User', UserSchema)

async function reset() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected\n')

    // 1. DELETE old admin
    const deleted = await User.deleteMany({
      email: { $in: ['admin@aarshadhaatu.com', 'user@aarshadhaatu.com'] }
    })
    console.log(`🗑️  Deleted ${deleted.deletedCount} old accounts\n`)

    // 2. CREATE fresh admin
    const adminPass = 'Admin@123456'
    const adminHash = await bcrypt.hash(adminPass, 10)
    
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@aarshadhaatu.com',
      password: adminHash,
      role: 'admin',
    })
    
    console.log('✅ Admin created:')
    console.log('   Email:', admin.email)
    console.log('   Role:', admin.role)
    console.log('   ID:', admin._id.toString())
    
    // 3. VERIFY login would work
    const fetched = await User.findOne({ email: 'admin@aarshadhaatu.com' }).select('+password')
    const passwordMatches = await bcrypt.compare(adminPass, fetched.password)
    
    console.log('\n🔍 Verification:')
    console.log('   Found in DB:', !!fetched)
    console.log('   Has password:', !!fetched.password)
    console.log('   Password starts with $2:', fetched.password.startsWith('$2'))
    console.log('   Password matches "Admin@123456":', passwordMatches)
    console.log('   Role:', fetched.role)
    
    if (passwordMatches && fetched.role === 'admin') {
      console.log('\n🎉 SUCCESS! Login should work now.')
      console.log('   Email:    admin@aarshadhaatu.com')
      console.log('   Password: Admin@123456')
    } else {
      console.log('\n❌ Something is wrong with the seed.')
    }

    // 4. Create user too
    const userPass = 'User@123456'
    const userHash = await bcrypt.hash(userPass, 10)
    await User.create({
      name: 'Demo User',
      email: 'user@aarshadhaatu.com',
      password: userHash,
      role: 'user',
    })
    console.log('\n✅ Demo user created')

    await mongoose.disconnect()
    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error.message)
    console.error(error)
    process.exit(1)
  }
}

reset()