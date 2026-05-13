const musicModel = require('../models/music.model');
const albumModel = require('../models/album.model');
const uploadFile = require('../services/storage.service');
const jwt = require('jsonwebtoken');

async function createMusic(req,res){

    const token = req.cookies.token;
   

    const { title } = req.body;
    const file  = req.file;

    

    const result = await uploadFile(file.buffer.toString("base64"));
    const music = await musicModel.create({
        uri : result.url,
        title,
        artist : req.user.id
    })
    
    res.status(201).json({
        message : "Music created successfully",
        music : {
            id : music._id,
            uri : music.uri,
            title : music.title,
            artist : music.artist
        }
    })

    }
  
async function createAlbum(req,res){
    const token = req.cookies.token;//request.cookie se token nikal rahe hai
    
   
        const {title,musics} = req.body;//request.body se title aur musics nikal rahe hai

        const album = await albumModel.create({
            title,
            musics : musics,
            artist : req.user.id
        })//album create kar rahe hai
        
        res.status(201).json({
            message : "Album created successfully",
            album : {
                id : album._id,
                title : album.title,
                musics : album.musics,
                artist : album.artist
            }
        })
    }

async function getAllMusics(req,res){
    const musics = await musicModel
    .find()
    .skip(1)
    .limit(2)
    .populate('artist','username')//music collection se sabhi musics nikal rahe hai aur artist ke username ko populate kar rahe hai

    res.status(200).json({
        message : "Musics fetched successfully",
        musics : musics
    })

}

async function getAllAlbums(req,res){
    const albums = await albumModel.find().select("title artist ").populate('artist','username')//album collection se sabhi albums nikal rahe hai aur artist ke username ko populate kar rahe hai aur musics ke title ko populate kar rahe hai

    res.status(200).json({
        message : "Albums fetched successfully",
        albums : albums
    })

}

async function getAlbumById(req,res){
    const albumId = req.params.id;//request.params se album id nikal rahe hai
    
    const album = await albumModel.findById(albumId).populate("album","username email").populate('artist','username')//album collection se album id ke basis par album nikal rahe hai aur musics ke title ko populate kar rahe hai aur artist ke username ko populate kar rahe hai
    res.status(200).json({
        message : "Album fetched successfully",
        album : album
    })
}

module.exports = {createMusic , createAlbum ,getAllMusics,getAllAlbums,getAlbumById}//controller ke functions ko export kar rahe hai taki unhe routes me use kar sake