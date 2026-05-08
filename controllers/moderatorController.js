const User = require("../models/User");

// View All Users
exports.viewUsers = async (req, res) => {

    try {

       const users = await User.find({
    role: { $ne: "admin" }
}).select("-password");

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// Moderate Content
exports.moderateContent = async (req, res) => {

    try {

        res.status(200).json({
            message: "Content Moderated Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};