const User = require("../models/User");

// Get All Users
exports.getAllUsers = async (req, res) => {

    try {

        const users = await User.find();

        res.status(200).json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// Delete User
exports.deleteUser = async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "User Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// Update User Role
exports.updateRole = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).json({
                message: "User Not Found"
            });
        }

        user.role = req.body.role;

        await user.save();

        res.status(200).json({
            message: "User Role Updated",
            user
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};