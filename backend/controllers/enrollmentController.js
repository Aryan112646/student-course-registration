const Enrollment = require("../models/Enrollment");

const enrollStudent = async (req, res) => {
    try {
        const { studentEmail, courseName } = req.body;

        const newEnrollment = new Enrollment({
            studentEmail,
            courseName
        });

        await newEnrollment.save();

        res.status(201).json({
            message: "Course enrolled successfully",
            enrollment: newEnrollment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { enrollStudent };