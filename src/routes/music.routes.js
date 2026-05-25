const express = require('express')
const router = express.Router()
const musicMiddleware = require('../middleware/music.middleware')
const musicController = require('../controller/music.controller')
const multer = require('multer')
const upload = multer({Storage: multer.memoryStorage})




router.post("/create",upload.single('music'), musicMiddleware.musicMiddleware, musicController.createMusic )


module.exports = router