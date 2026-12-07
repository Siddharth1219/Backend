const {ImageKit} = require("@imagekit/nodejs");

const imagekit = new ImageKit({

    privateKey:process.env.IMAGE_PRIVATE_KEY,  // Use the private key from the environment variables

})


async function uploadFile(buffer) {

    console.log(buffer);

    const result = await imagekit.files.upload({
        file: buffer.toString("base64"),  // Convert the buffer to a base64 string before uploading
        fileName: "image.jpg"
    });
    return result;
}
module.exports = { uploadFile };