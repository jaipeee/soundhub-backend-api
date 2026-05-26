const albumModel = require('../models/album.model')

async function createAlbum(req, res) {
    const decode = req.user
    if (!decode || decode.role !== "artist") {
        return res.status(403).json({
                msg: "Only artists can create album"
            })
    }
    const {title, music}=req.body
    const album = await albumModel.create({
        title, music, artist:decode.id
    })

    res.status(201).json({
            msg: "album created successfully",
            album: {
                title: album.title,
            }
        })
}

async function album(req, res) {
    const decode = req.user
    if (!decode) {
        return res.status(403).json({
                msg: "Only artists can create album"
            })
    }
    const album = await albumModel.find().populate('artist', "username email role")
    res.status(200).json({
        msg: "Album fetched successfully",
        album
    })
}


module.exports = {createAlbum, album}
