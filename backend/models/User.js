const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

// runs automatically before every save - hashes the password so we never store plain text
userSchema.pre('save', async function(next) {
  // skip if the password field wasn't changed (e.g. updating name only)
  if (!this.isModified('password')) {
    return next();
  }
  try {
    // salt adds random data so two users with the same password get different hashes
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// compare a plain text password against the stored hash at login time
userSchema.methods.comparePassword = async function(plainPassword) {
  return await bcrypt.compare(plainPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
