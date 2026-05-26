const express = require('express')
const router = express.Router()
const musicMiddleware = require('../middleware/music.middleware')
const musicController = require('../controller/music.controller')
const albumMiddleware = require('../middleware/album.middleware')
const albumController = require('../controller/album.controller')
const multer = require('multer')
const upload = multer({Storage: multer.memoryStorage})




router.post("/create",upload.single('music'), musicMiddleware.musicMiddleware, musicController.createMusic )
router.get("/view",  musicController.viewMusic)
router.post("/createalbum",albumMiddleware.albumMiddleware, albumController.createAlbum)
router.get("/album",albumMiddleware.albumMiddleware, albumController.album)


module.exports = router