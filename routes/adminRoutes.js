const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const{
    getAllUsers,
    deleteUser,
    updateRole,
} = require("../controllers/adminController")

//Admin dashboard
router.get(
    "/dashboard",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {

        res.json({
            message: "Welcome Admin"
        });
    }
);

// Get All Users
router.get(
    "/users",
    authMiddleware,
    roleMiddleware("admin"),
    getAllUsers
);

// Delete User
router.delete(
    "/users/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteUser
);

// Update User Role
router.put(
    "/users/:id",
    authMiddleware,
    roleMiddleware("admin"),
    updateRole
);

module.exports = router;