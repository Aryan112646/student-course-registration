const Course = require("../models/Course");

const getCourses = async (req, res) => {
    try {
        const courses = [
            { courseName: "Web Development" },
            { courseName: "Data Structures" },
            { courseName: "Machine Learning" },
            { courseName: "Database Management" }
        ];

        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getCourses };