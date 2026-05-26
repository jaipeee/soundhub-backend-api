const jwt = require('jsonwebtoken')
const albumModel = require('../models/album.model')

async function albumMiddleware(req, res, next) {
    try {
        const id = req.params.id
        const token = req.cookies.token
    if (!token) {
            return res.status(401).json({
                msg: "Please login to continue"
            })
    }
    const decode = await jwt.verify(token, process.env.JWT_TOKEN)
    req.user = decode
    next()

    } catch (error) {
        res.status(500).json({
            msg: "Something went wrong while checking user"
        })
    }
}


module.exports = {albumMiddleware}