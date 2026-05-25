const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const authModel = require('../models/auth.model')

async function registerUser(req, res) {
    try {
        const { username, email, password, role = "user" } = req.body

        const hash = await bcrypt.hash(password, 10)

        const user = await authModel.create({
            username, email, password: hash, role
        })

        const token = await jwt.sign({
            id: user._id,
            role: user.role
        }, process.env.JWT_TOKEN)

        res.cookie("token", token)
        res.status(201).json({
            msg: "User registered successfully",
            user: {
                username: user.username,
                email: user.email,
                role: user.role
            }
        })
    } catch (error) {
        res.status(500).json({
            msg: "Something went wrong while registering user"
        })
    }
}

async function loginUser(req, res) {
    try {
        const { username, email, password } = req.body
        const user = await authModel.findOne({
            $or: [
                { username },
                { email }
            ]
        })

        if (!user) {
            return res.status(404).json({
                msg: "User not found"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(401).json({
                msg: "Incorrect password"
            })
        }

        const token = await jwt.sign({
            id: user._id,
            role: user.role
        }, process.env.JWT_TOKEN)

        res.cookie("token", token)
        res.status(200).json({
            msg: "Login successful",
            user: {
                username: user.username,
                email: user.email,
                role: user.role
            }
        })
    } catch (error) {
        res.status(500).json({
            msg: "Something went wrong while logging in"
        })
    }

}


module.exports = { registerUser, loginUser }
