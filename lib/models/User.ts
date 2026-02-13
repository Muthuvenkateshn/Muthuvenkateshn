import { Schema, model, models } from 'mongoose';

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true, index: true, trim: true },
    password: { type: String, required: true },
    fullName: { type: String, required: true, trim: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user', index: true },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

userSchema.index({ username: 1, role: 1 });

const User = models.User || model('User', userSchema);
export default User;
