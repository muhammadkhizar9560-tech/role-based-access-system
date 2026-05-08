const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    viewUsers,
    moderateContent
} = require("../controllers/moderatorController");

//moderator dashboard
router.get(
    "/dashboard",
    authMiddleware,
    roleMiddleware("moderator"),
    (req, res) => {

        res.json({
            message: "Welcome Moderator"
        });
    }
);

// View Users
router.get(
    "/users",
    authMiddleware,
    roleMiddleware("moderator"),
    viewUsers
);

// Moderate Content
router.post(
    "/moderate",
    authMiddleware,
    roleMiddleware("moderator"),
    moderateContent
);

module.exports = router;