const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    getProfile,
    updateProfile
} = require("../controllers/userController");


//user dashboard 
router.get(
    "/dashboard",
    authMiddleware,
    roleMiddleware("user"),
    (req, res) => {

        res.json({
            message: "Welcome User"
        });
    }
);


// Get Own Profile
router.get(
    "/profile",
    authMiddleware,
    roleMiddleware("user"),
    getProfile
);

// Update Personal Info
router.put(
    "/profile",
    authMiddleware,
    roleMiddleware("user"),
    updateProfile
);

module.exports = router;