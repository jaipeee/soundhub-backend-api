const mongoose = require('mongoose')

const authSchema = new mongoose.Schema({
    username :{
        type : String,
        required : true,
        unique : true
    },
    email:{
        type : String,
        required : true,
        unique : true
    },
    password:{
        type : String,
        required : true,
    },
    role:{
        type : String,
        enum : ["artist" , "user"],
        default : "user"

    }
})

const authModel = mongoose.model('user', authSchema)

module.exports = authModel