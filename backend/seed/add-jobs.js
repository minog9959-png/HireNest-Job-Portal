// Sirf 5 nayi jobs add karta hai — kuch delete NAHI karta.
// `npm run seed` dobara mat chalana: wo pehle saari jobs aur users delete kar deta hai.
// Ye script sirf wohi jobs add karti hai jo pehle se nahi hain, is liye dobara chalane par duplicate nahi banti.
// Local aur live aik hi Atlas database use karte hain, is liye aik dafa chalane se dono jagah jobs aa jayengi.
// Chalane ka tareeqa (backend folder me): node seed/add-jobs.js
// Atlas SRV lookup router ke DNS se block ho sakti hai (querySrv ECONNREFUSED) — is liye Node ko Google DNS use karne ko kaha gaya hai, jaisa server.js me hai.
require('dns').setServers(['8.8.8.8', '8.8.4.4']);
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Job = require('../models/Job');

const NEW_JOBS = [
  {
    title: 'Backend Developer (Node.js)',
    company: 'DevHub',
    location: 'Lahore',
    type: 'Full-time',
    salary: '100,000 - 150,000 PKR',
    description: 'Build REST APIs with Node.js and Express, and connect them to MongoDB.',
    requirements: 'Node.js, Express, MongoDB, REST APIs',
  },
  {
    title: 'React Developer',
    company: 'SoftTech',
    location: 'Remote',
    type: 'Full-time',
    salary: '90,000 - 130,000 PKR',
    description: 'Build fast and clean user interfaces with React.',
    requirements: 'React, JavaScript, HTML, CSS',
  },
  {
    title: 'Junior MERN Developer',
    company: 'CodeNest',
    location: 'Lahore',
    type: 'Full-time',
    salary: '60,000 - 90,000 PKR',
    description: 'Work on full-stack features with MongoDB, Express, React and Node.js.',
    requirements: 'JavaScript, React, Node.js, MongoDB',
  },
  {
    title: 'QA Engineer (Manual Testing)',
    company: 'TestPro',
    location: 'Lahore',
    type: 'Full-time',
    salary: '70,000 - 100,000 PKR',
    description: 'Test web apps manually, write test cases and report bugs.',
    requirements: 'Manual Testing, Test Cases, Bug Reporting',
  },
  {
    title: 'UI Developer (React + Tailwind)',
    company: 'PixelWorks',
    location: 'Remote',
    type: 'Part-time',
    salary: '50,000 - 80,000 PKR',
    description: 'Build responsive pages with React and Tailwind CSS.',
    requirements: 'React, Tailwind CSS, HTML, CSS',
  },
  {
    title: 'Full Stack Developer (MERN)',
    company: 'TechZone',
    location: 'Lahore',
    type: 'Full-time',
    salary: '120,000 - 180,000 PKR',
    description: 'Build and maintain full-stack web apps using the MERN stack.',
    requirements: 'MongoDB, Express, React, Node.js',
  },
  {
    title: 'QA Intern (Manual Testing)',
    company: 'QualityHub',
    location: 'Lahore',
    type: 'Internship',
    salary: '20,000 PKR',
    description: 'Learn manual testing, write test cases and report bugs in real projects.',
    requirements: 'Manual Testing, Test Cases, Bug Reporting',
  },
  {
    title: 'Web Developer Intern',
    company: 'DigitalCraft',
    location: 'Lahore',
    type: 'Internship',
    salary: '25,000 PKR',
    description: 'Help build websites with HTML, CSS and JavaScript.',
    requirements: 'HTML, CSS, JavaScript',
  },
];

async function addJobs() {
  await mongoose.connect(process.env.MONGO_URI);
  const employer = await User.findOne({ email: 'employer@demo.local' });
  if (!employer) {
    console.log('Demo employer nahi mila. Pehle `npm run seed` se demo data banao, phir ye script chalao.');
    process.exit(1);
  }
  let added = 0;
  for (const job of NEW_JOBS) {
    const exists = await Job.findOne({ title: job.title, company: job.company });
    if (exists) {
      console.log('Pehle se hai, skip:', job.title, '-', job.company);
      continue;
    }
    await Job.create({ ...job, employer: employer._id });
    console.log('Add ho gayi:', job.title, '-', job.company);
    added += 1;
  }
  const total = await Job.countDocuments({});
  console.log(`Done. ${added} nayi jobs add hui, total jobs ab: ${total}`);
  process.exit(0);
}

addJobs().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
