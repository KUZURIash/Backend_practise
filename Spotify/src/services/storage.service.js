const { ImageKit } =require ("@imagekit/nodejs")


const ImageKitClient = new ImageKit({
privateKey : "private_gA3F4TuWnCkanliAiVyrImlHnHY=",
 urlEndpoint: "https://ik.imagekit.io/ayush0684",
 publicKey: "public_d6LXOCGpdq93aNLoOT5Tq8sbbo8="
})

async function uploadFile(file){
    const result = await ImageKitClient.files.upload({
        file,
        fileName : "music_" + Date.now(),
        folder : "spotify_backend/music"
    })
    return result;

}

module.exports = uploadFile;