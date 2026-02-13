import { Schema, model, models } from 'mongoose';

const clientSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    email: {
      type: String,
      required: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      lowercase: true,
      index: true
    },
    phone: { type: String, required: true },
    company: { type: String, default: '' },
    address: { type: String, default: '' },
    createdBy: { type: String, required: true, index: true },
    tags: [{ label: String, color: String }],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

clientSchema.index({ createdBy: 1, createdAt: -1 });

const Client = models.Client || model('Client', clientSchema);
export default Client;
