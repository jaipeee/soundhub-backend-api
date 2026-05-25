const mongoose = require('mongoose')

async function connectDb() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("database connected successfully")
    } catch (err) {
        console.log("Error: ", err)
    }
}

module.exports = connectDb