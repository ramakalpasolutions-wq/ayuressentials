const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
require('dotenv').config({ path: '.env.local' })

// Match your actual User schema exactly
const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
  },
  { timestamps: true }
)

const User = mongoose.models.User || mongoose.model('User', UserSchema)

const accounts = [
  {
    name: 'Admin',
    email: 'admin@aarshadhaatu.com',
    password: 'Admin@123456',
    role: 'admin',
  },
  {
    name: 'Demo User',
    email: 'user@aarshadhaatu.com',
    password: 'User@123456',
    role: 'user',
  },
]

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB\n')

    for (const acc of accounts) {
      // Delete existing first (cleanest approach)
      await User.deleteOne({ email: acc.email })

      // Hash the password
      const hashedPassword = await bcrypt.hash(acc.password, 10)

      // Create fresh user
      const user = await User.create({
        name: acc.name,
        email: acc.email,
        password: hashedPassword,
        role: acc.role,
      })

      console.log(`✅ Created: ${user.email}`)
      console.log(`   Role: ${user.role}`)
      console.log(`   ID: ${user._id}`)
      console.log('')
    }

    // Verify by reading them back
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('  Verification:')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    const allUsers = await User.find({}).select('+password')
    allUsers.forEach((u) => {
      console.log(`📧 ${u.email}`)
      console.log(`   Role: ${u.role}`)
      console.log(`   Password hash: ${u.password.substring(0, 30)}...`)
      console.log('')
    })

    await mongoose.disconnect()
    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

seed()