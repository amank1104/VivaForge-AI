
const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");
const User = require("../models/User");

router.get("/profile", protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.json({
            success: true,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Could not fetch profile"
        });
    }
});

module.exports = router;
