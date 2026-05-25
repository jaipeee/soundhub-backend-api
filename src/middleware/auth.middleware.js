const authModel = require('../models/auth.model')


async function authMiddleware(req, res, next) {
    try {
        const { username, email } = req.body
        const isUserAvailable = await authModel.findOne({
            username, email
        })

        if (isUserAvailable) {
            return res.status(409).json({
                msg: "User already exists"
            })
        }

        next()
    } catch (error) {
        res.status(500).json({
            msg: "Something went wrong while checking user"
        })
    }
}


module.exports = { authMiddleware }
