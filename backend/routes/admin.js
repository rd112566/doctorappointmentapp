const express = require('express');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const Document = require('../models/Document');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(auth, authorize('admin'));

router.get('/stats', async (_req, res) => {
  try {
    const [patients, doctors, appointments, documents, pendingAppointments] = await Promise.all([
      User.countDocuments({ role: 'patient' }),
      User.countDocuments({ role: 'doctor' }),
      Appointment.countDocuments(),
      Document.countDocuments(),
      Appointment.countDocuments({ status: 'pending' }),
    ]);

    res.json({ patients, doctors, appointments, documents, pendingAppointments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/users', async (_req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/doctors', async (_req, res) => {
  try {
    const doctors = await Doctor.find().populate('user', 'name email phone').sort({ createdAt: -1 });
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch('/doctors/:id/approve', async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, { isApproved: true }, { new: true }).populate(
      'user',
      'name email phone'
    );
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
