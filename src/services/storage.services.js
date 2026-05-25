const ImageKit = require("@imagekit/nodejs/index.js")

const client = new ImageKit({
    privateKey : process.env.IMAGEKIT_URL
})


async function uploadFile(buffer){
    const response = await client.files.upload({
        file:buffer.toString('base64'),
        fileName:"music",
        folder:"music"
    })
    return response
}
 
module.exports = uploadFile 