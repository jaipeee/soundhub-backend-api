const mongoose = require('mongoose')

const musicSchema = mongoose.Schema({
    title:{
        type: String,
        required : true
    },
    artist:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required : true
    },
    url:{
        type:String,
    }
})

const musicModel = mongoose.model('music', musicSchema)

module.exports = musicModel