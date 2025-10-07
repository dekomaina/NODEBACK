const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Connect to MongoDB - FIXED: corrected option name
mongoose.connect("mongodb://127.0.0.1:27017/schooldb", {
    useNewUrlParser: true,  // FIXED: was 'userNewUrlParser'
    useUnifiedTopology: true
})
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.error("Failed to connect", err));

// Define student schema - MOVED: define schema before creating model
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String
});

// Create Student model - FIXED: only define once
const Student = mongoose.model("Student", studentSchema);

// REMOVED: Duplicate model creation and test data creation
// This was causing conflicts and should be done after connection is established

// Route to add a new student (CREATE) - FIXED: consistent endpoint naming
app.post("/students", async (req, res) => {  // FIXED: changed to plural "/students"
    try {
        const { name, age, email } = req.body;
        const student = new Student({ name, age, email });
        await student.save();
        res.send("Successfully saved");  // FIXED: spelling
    } catch (err) {
        res.status(500).send("Error saving: " + err);
    }
});

// Route to get students (READ) - FIXED: consistent endpoint naming
app.get("/students", async (req, res) => {  // FIXED: changed to "/students" (singular)
    try {
        const students = await Student.find();  // FIXED: variable name consistency
        res.json(students);
    } catch (err) {
        res.status(500).send("Error fetching: " + err);
    }
});

app.listen(3000, () => {
    console.log("Server is running at http://localhost:3000")  // FIXED: added port number
});