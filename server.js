const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// MongoDB connection with updated options
mongoose.connect("mongodb://127.0.0.1:27017/school_app")
.then(() => {
    console.log("Connected to MongoDB");
})
.catch(err => {
    console.error("MongoDB connection error:", err);
});
app.post('/add-user', async (req, res) => {
    const { name, email, age } = req.body;

    try {
        const newUser = new Student({ name, email, age });
        await newUser.save();
        res.status(201).send({ message: 'User added successfully' });
    } catch (err) {
        res.status(500).send({ error: 'Failed to add user' });
    }
});

// Add a basic route to test the server
app.get('/', (req, res) => {
    res.json({ message: 'Server is running!' });
});
// Get all students
app.get('/users', async (req, res) => {
    try {
        const users = await Student.find();
        res.json(users);
    } catch (err) {
        res.status(500).send('Error fetching users');
    }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});