require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Doctor = require('./models/Doctor');

const seed = async () => {
  await connectDB();

  await Promise.all([User.deleteMany(), Doctor.deleteMany()]);

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@bookdoctor.com',
    password: 'admin123',
    role: 'admin',
    phone: '9876543210',
  });

  const patient = await User.create({
    name: 'John Patient',
    email: 'patient@bookdoctor.com',
    password: 'patient123',
    role: 'patient',
    phone: '9123456780',
  });

  const doctorUsers = [
    {
      name: 'Dr. Sarah Mitchell',
      email: 'sarah@bookdoctor.com',
      password: 'doctor123',
      specialty: 'Cardiologist',
      qualification: 'MD, FACC',
      experience: 12,
      hospital: 'City Heart Center',
      location: 'New York',
      consultationFee: 800,
      bio: 'Expert in preventive cardiology and heart disease management.',
    },
    {
      name: 'Dr. James Wilson',
      email: 'james@bookdoctor.com',
      password: 'doctor123',
      specialty: 'Dermatologist',
      qualification: 'MD, FAAD',
      experience: 8,
      hospital: 'Skin Care Clinic',
      location: 'Los Angeles',
      consultationFee: 600,
      bio: 'Specializes in acne, eczema, and cosmetic dermatology.',
    },
    {
      name: 'Dr. Emily Chen',
      email: 'emily@bookdoctor.com',
      password: 'doctor123',
      specialty: 'Pediatrician',
      qualification: 'MD, FAAP',
      experience: 10,
      hospital: 'Children Wellness Hospital',
      location: 'Chicago',
      consultationFee: 550,
      bio: 'Compassionate care for infants, children, and adolescents.',
    },
    {
      name: 'Dr. Michael Brown',
      email: 'michael@bookdoctor.com',
      password: 'doctor123',
      specialty: 'Orthopedic Surgeon',
      qualification: 'MS Ortho',
      experience: 15,
      hospital: 'Bone & Joint Institute',
      location: 'Houston',
      consultationFee: 900,
      bio: 'Treats sports injuries, fractures, and joint replacement.',
    },
  ];

  for (const d of doctorUsers) {
    const user = await User.create({
      name: d.name,
      email: d.email,
      password: d.password,
      role: 'doctor',
      phone: '9000000000',
    });

    await Doctor.create({
      user: user._id,
      specialty: d.specialty,
      qualification: d.qualification,
      experience: d.experience,
      hospital: d.hospital,
      location: d.location,
      consultationFee: d.consultationFee,
      bio: d.bio,
      availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      availableTimeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      rating: 4.5 + Math.random() * 0.4,
    });
  }

  console.log('Database seeded successfully!');
  console.log('\nDemo accounts:');
  console.log('Admin   -> admin@bookdoctor.com / admin123');
  console.log('Patient -> patient@bookdoctor.com / patient123');
  console.log('Doctor  -> sarah@bookdoctor.com / doctor123');
  console.log(`\nCreated admin: ${admin.email}, patient: ${patient.email}`);

  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
