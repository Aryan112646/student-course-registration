const Student = require("../models/Student");

// Register student
const registerStudent = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const newStudent = new Student({
            name,
            email,
            password
        });

        await newStudent.save();

        res.status(201).json({
            message: "Student registered successfully",
            student: newStudent
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Login student
const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;

        const student = await Student.findOne({ email, password });

        if (!student) {
            return res.status(404).json({
                message: "Invalid email or password"
            });
        }

        res.status(200).json({
            message: "Login successful",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { registerStudent, loginStudent };