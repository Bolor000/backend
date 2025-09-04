import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  birthDate: { type: String, required: true },
  email: { type: String, required: true },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
});

export const userModel = mongoose.model('user', userSchema)
