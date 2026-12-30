import mongoose from 'mongoose';
export default mongoose.model('Room', new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true, maxlength: 30 },
}, { timestamps: true }));
