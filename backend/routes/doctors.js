const express = require('express');
const Doctor = require('../models/Doctor');
const User = require('../models/User');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { specialty, location, search } = req.query;
    const filter = { isApproved: true };

    if (specialty) filter.specialty = new RegExp(specialty, 'i');
    if (location) filter.location = new RegExp(location, 'i');

    let doctors = await Doctor.find(filter).populate('user', 'name email phone avatar').sort({ rating: -1 });

    if (search) {
      const term = search.toLowerCase();
      doctors = doctors.filter(
        (d) =>
          d.user.name.toLowerCase().includes(term) ||
          d.specialty.toLowerCase().includes(term) ||
          d.hospital.toLowerCase().includes(term)
      );
    }

    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate('user', 'name email phone avatar');
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/profile', auth, authorize('doctor'), async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id });
    if (!doctor) return res.status(404).json({ message: 'Doctor profile not found' });

    const fields = [
      'specialty',
      'qualification',
      'experience',
      'hospital',
      'location',
      'consultationFee',
      'bio',
      'availableDays',
      'availableTimeSlots',
    ];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) doctor[field] = req.body[field];
    });

    if (req.body.name) await User.findByIdAndUpdate(req.user._id, { name: req.body.name });
    if (req.body.phone) await User.findByIdAndUpdate(req.user._id, { phone: req.body.phone });

    await doctor.save();
    const updated = await Doctor.findById(doctor._id).populate('user', 'name email phone avatar');
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/me/profile', auth, authorize('doctor'), async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id }).populate('user', 'name email phone avatar');
    if (!doctor) return res.status(404).json({ message: 'Doctor profile not found' });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
