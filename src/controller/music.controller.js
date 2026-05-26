const jwt = require('jsonwebtoken')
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

async function viewMusic(req, res){
    try{
        const token = req.cookies.token
        if (!token) {
            return res.status(401).json({
                msg: "Please login to continue"
            })
        }
        const decode = await jwt.verify(token, process.env.JWT_TOKEN)
        if (!decode) {
            return res.status(401).json({
                msg: "invalid credential"
            })
        }
        const music = await musicModel.find().populate('artist', "username")

        res.status(200).json({
            msg: "Music fetched successfully",
            music: music.map((song) => ({
                title: song.title,
                artist: song.artist.username,
                url: song.url
            }))
        })

    } catch (error){
        res.status(500).json({
            msg: "Something went wrong while fetching music",
        })
    }
}

module.exports = { createMusic, viewMusic }
