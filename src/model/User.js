const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  id: {
    type: Number,
    unique: true
  },
  first_name: {
    type: String,
    required: true,
    trim: true
  },
  last_name: {
    type: String,
    required: true,
    trim: true
  },
  mobile_number: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  role: {
    type: String,
    required: true,
    enum: ['user', 'admin', 'superadmin'],
    default: 'user'
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  collection: 'user_data'
});

// Pre-save middleware to handle auto-increment for id
userSchema.pre('save', async function() {
  if (this.isNew) {
    try {
      const lastUser = await this.constructor.findOne().sort('-id');
      this.id = lastUser ? lastUser.id + 1 : 1;
    } catch (error) {
      this.id = 1;
    }
  }
});

// Method to compare password for login
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;
