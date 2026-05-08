const User = require("../models/User");

// Get Own Profile
exports.getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id).select("-password");

        res.status(200).json(user);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// Update Personal Info
exports.updateProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({
                message: "User Not Found"
            });
        }

        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;

        await user.save();

        res.status(200).json({
            message: "Profile Updated Successfully",
            user
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};