const jwt = require('jsonwebtoken')

async function musicMiddleware(req, res, next) {
    try {
        const token = req.cookies.token

        if (!token) {
            return res.status(401).json({
                msg: "Please login to continue"
            })
        }

        const decode = jwt.verify(token, process.env.JWT_TOKEN)

        if (!decode || decode.role !== "artist") {
            return res.status(403).json({
                msg: "Only artists can create music"
            })
        }

        req.user = decode
        next()
    } catch (error) {
        res.status(401).json({
            msg: "Invalid or expired token"
        })
    }
}

module.exports = { musicMiddleware }
