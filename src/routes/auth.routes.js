const express = require('express')
const router = express.Router()
const authController = require('../controller/auth.controller')
const authMiddleware = require("../middleware/auth.middleware")
const musicMiddleware = require("../middleware/music.middleware")

router.post("/register",authMiddleware.authMiddleware, authController.registerUser)
router.post("/login", authController.loginUser)



module.exports = router