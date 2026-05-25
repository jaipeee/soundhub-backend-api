const musicModel = require('../models/music.model')
const uploadFile = require('../services/storage.services')

async function createMusic(req, res) {
    try {
        const decode = req.user
        const buffer = req.file.buffer
        const upload = await uploadFile(buffer)

        const music = await musicModel.create({
            title: req.body.title,
            artist: decode.id,
            url: upload.url
        })

        res.status(201).json({
            msg: "Music uploaded successfully",
            music: {
                title: music.title,
                url: music.url
            }
        })
    } catch (error) {
        res.status(500).json({
            msg: "Something went wrong while uploading music"
        })
    }
}

module.exports = { createMusic }
