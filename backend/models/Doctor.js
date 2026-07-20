const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    specialty: { type: String, required: true, trim: true },
    qualification: { type: String, default: '' },
    experience: { type: Number, default: 0 },
    hospital: { type: String, default: '' },
    location: { type: String, default: '' },
    consultationFee: { type: Number, default: 500 },
    bio: { type: String, default: '' },
    availableDays: [{ type: String }],
    availableTimeSlots: [{ type: String }],
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    isApproved: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Doctor', doctorSchema);
