// Atlas SRV lookup router ke DNS se block ho sakti hai (querySrv ECONNREFUSED) — is liye Node ko Google DNS use karne ko kaha gaya hai, jaisa server.js me hai.
require('dns').setServers(['8.8.8.8', '8.8.4.4']);
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Job = require('../models/Job');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({});
  await Job.deleteMany({});

  const employer = await User.create({
    name: 'Tech Company',
    email: 'employer@demo.local',
    password: '123456',
    role: 'employer',
    company: 'Tech Company',
  });
  await User.create({
    name: 'Demo Seeker',
    email: 'seeker@demo.local',
    password: '123456',
    role: 'seeker',
    skills: 'React, Node.js',
  });

  await Job.create([
    {
      title: 'Frontend Developer (React)',
      company: 'Tech Company',
      location: 'Lahore',
      type: 'Full-time',
      salary: '80,000 - 120,000 PKR',
      description: 'Build a simple and clean UI using React.',
      requirements: 'React, JavaScript, HTML, CSS',
      employer: employer._id,
    },
    {
      title: 'MERN Stack Intern',
      company: 'Tech Company',
      location: 'Remote',
      type: 'Internship',
      salary: '30,000 PKR',
      description: 'A chance to learn MERN and build small features.',
      requirements: 'JavaScript, Node.js, MongoDB basics',
      employer: employer._id,
    },
    {
      title: 'Backend Developer (Node.js)',
      company: 'DevHub',
      location: 'Lahore',
      type: 'Full-time',
      salary: '100,000 - 150,000 PKR',
      description: 'Build REST APIs with Node.js and Express, and connect them to MongoDB.',
      requirements: 'Node.js, Express, MongoDB, REST APIs',
      employer: employer._id,
    },
    {
      title: 'React Developer',
      company: 'SoftTech',
      location: 'Remote',
      type: 'Full-time',
      salary: '90,000 - 130,000 PKR',
      description: 'Build fast and clean user interfaces with React.',
      requirements: 'React, JavaScript, HTML, CSS',
      employer: employer._id,
    },
    {
      title: 'Junior MERN Developer',
      company: 'CodeNest',
      location: 'Lahore',
      type: 'Full-time',
      salary: '60,000 - 90,000 PKR',
      description: 'Work on full-stack features with MongoDB, Express, React and Node.js.',
      requirements: 'JavaScript, React, Node.js, MongoDB',
      employer: employer._id,
    },
    {
      title: 'QA Engineer (Manual Testing)',
      company: 'TestPro',
      location: 'Lahore',
      type: 'Full-time',
      salary: '70,000 - 100,000 PKR',
      description: 'Test web apps manually, write test cases and report bugs.',
      requirements: 'Manual Testing, Test Cases, Bug Reporting',
      employer: employer._id,
    },
    {
      title: 'UI Developer (React + Tailwind)',
      company: 'PixelWorks',
      location: 'Remote',
      type: 'Part-time',
      salary: '50,000 - 80,000 PKR',
      description: 'Build responsive pages with React and Tailwind CSS.',
      requirements: 'React, Tailwind CSS, HTML, CSS',
      employer: employer._id,
    },
    {
      title: 'Full Stack Developer (MERN)',
      company: 'TechZone',
      location: 'Lahore',
      type: 'Full-time',
      salary: '120,000 - 180,000 PKR',
      description: 'Build and maintain full-stack web apps using the MERN stack.',
      requirements: 'MongoDB, Express, React, Node.js',
      employer: employer._id,
    },
    {
      title: 'QA Intern (Manual Testing)',
      company: 'QualityHub',
      location: 'Lahore',
      type: 'Internship',
      salary: '20,000 PKR',
      description: 'Learn manual testing, write test cases and report bugs in real projects.',
      requirements: 'Manual Testing, Test Cases, Bug Reporting',
      employer: employer._id,
    },
    {
      title: 'Web Developer Intern',
      company: 'DigitalCraft',
      location: 'Lahore',
      type: 'Internship',
      salary: '25,000 PKR',
      description: 'Help build websites with HTML, CSS and JavaScript.',
      requirements: 'HTML, CSS, JavaScript',
      employer: employer._id,
    },
  ]);
  console.log('Seed done. Seeker: seeker@demo.local / 123456 | Employer: employer@demo.local / 123456');
  process.exit(0);
}

seed().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
