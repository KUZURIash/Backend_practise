const {ImageKit} = require("@imagekit/nodejs");

const imagekit = new ImageKit({
 privateKey : "private_gA3F4TuWnCkanliAiVyrImlHnHY=",
 urlEndpoint: "https://ik.imagekit.io/ayush0684",
 publicKey: "public_d6LXOCGpdq93aNLoOT5Tq8sbbo8="
});

async function uploadFile(buffer) {
    console.log("Uploading file...");
    const result = await imagekit.files.upload({
        file : buffer.toString("base64"),
        fileName : "file.jpg",
    });
    return result;
}


module.exports = uploadFile;