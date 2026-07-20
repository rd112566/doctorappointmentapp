const express = require('express');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const User = require('../models/User');
const { auth, authorize } = require('../middleware/auth');
const { createNotification } = require('../utils/notifications');

const router = express.Router();

router.post('/', auth, authorize('patient'), async (req, res) => {
  try {
    const { doctorId, date, timeSlot, reason } = req.body;
    if (!doctorId || !date || !timeSlot) {
      return res.status(400).json({ message: 'Doctor, date, and time slot are required' });
    }

    const doctor = await Doctor.findById(doctorId).populate('user', 'name');
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    const conflict = await Appointment.findOne({
      doctor: doctorId,
      date,
      timeSlot,
      status: { $nin: ['cancelled'] },
    });
    if (conflict) {
      return res.status(400).json({ message: 'This time slot is already booked' });
    }

    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date,
      timeSlot,
      reason: reason || '',
    });

    const populated = await Appointment.findById(appointment._id)
      .populate('patient', 'name email phone')
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name email phone' } });

    await createNotification({
      userId: doctor.user._id,
      title: 'New appointment request',
      message: `${req.user.name} booked an appointment on ${date} at ${timeSlot}`,
      type: 'appointment',
      relatedId: appointment._id,
    });

    await createNotification({
      userId: req.user._id,
      title: 'Appointment booked',
      message: `Your appointment with Dr. ${doctor.user.name} is pending confirmation`,
      type: 'appointment',
      relatedId: appointment._id,
    });

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/my', auth, async (req, res) => {
  try {
    let appointments = [];

    if (req.user.role === 'patient') {
      appointments = await Appointment.find({ patient: req.user._id })
        .populate('patient', 'name email phone')
        .populate({ path: 'doctor', populate: { path: 'user', select: 'name email phone' } })
        .sort({ createdAt: -1 });
    } else if (req.user.role === 'doctor') {
      const doctor = await Doctor.findOne({ user: req.user._id });
      if (!doctor) return res.json([]);
      appointments = await Appointment.find({ doctor: doctor._id })
        .populate('patient', 'name email phone')
        .populate({ path: 'doctor', populate: { path: 'user', select: 'name email phone' } })
        .sort({ createdAt: -1 });
    } else if (req.user.role === 'admin') {
      appointments = await Appointment.find()
        .populate('patient', 'name email phone')
        .populate({ path: 'doctor', populate: { path: 'user', select: 'name email phone' } })
        .sort({ createdAt: -1 });
    }

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch('/:id/status', auth, authorize('doctor', 'admin'), async (req, res) => {
  try {
    const { status, notes } = req.body;
    const allowed = ['pending', 'confirmed', 'completed', 'cancelled'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const appointment = await Appointment.findById(req.params.id)
      .populate('patient', 'name email')
      .populate({ path: 'doctor', populate: { path: 'user', select: 'name' } });

    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    if (req.user.role === 'doctor') {
      const doctor = await Doctor.findOne({ user: req.user._id });
      if (!doctor || appointment.doctor._id.toString() !== doctor._id.toString()) {
        return res.status(403).json({ message: 'Not authorized for this appointment' });
      }
    }

    appointment.status = status;
    if (notes !== undefined) appointment.notes = notes;
    await appointment.save();

    await createNotification({
      userId: appointment.patient._id,
      title: 'Appointment updated',
      message: `Your appointment with Dr. ${appointment.doctor.user.name} is now ${status}`,
      type: 'appointment',
      relatedId: appointment._id,
    });

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    const isPatient = req.user.role === 'patient' && appointment.patient.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';
    if (!isPatient && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized to cancel this appointment' });
    }

    appointment.status = 'cancelled';
    await appointment.save();
    res.json({ message: 'Appointment cancelled', appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
