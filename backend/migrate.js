const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs').promises;
const path = require('path');

// Load env vars
dotenv.config();

// Load models
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Post = require('./models/Post');

// Connect to DB
mongoose.connect(process.env.MONGO_URI);

// Read JSON data
const readJsonData = async (fileName) => {
  const filePath = path.join(__dirname, 'data', fileName);
  const data = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(data);
};

// Import data into DB
const importData = async () => {
  try {
    const projects = await readJsonData('projects.json');
    const skills = await readJsonData('skills.json');
    const posts = await readJsonData('posts.json');

    // Clear existing data
    await Project.deleteMany();
    await Skill.deleteMany();
    await Post.deleteMany();
    console.log('Data destroyed...');

    // Insert new data
    await Project.insertMany(projects);
    await Skill.insertMany(skills);
    await Post.insertMany(posts);

    console.log('Data imported successfully!');
    process.exit();
  } catch (error) {
    console.error('Error with data import:', error);
    process.exit(1);
  }
};

// Destroy data from DB
const deleteData = async () => {
  try {
    await Project.deleteMany();
    await Skill.deleteMany();
    await Post.deleteMany();
    console.log('Data destroyed successfully!');
    process.exit();
  } catch (error) {
    console.error('Error with data destruction:', error);
    process.exit(1);
  }
};

if (process.argv[2] === '-i') {
  importData();
} else if (process.argv[2] === '-d') {
  deleteData();
} else {
    console.log('Please use the -i flag to import data or -d to delete data.');
    process.exit();
}
