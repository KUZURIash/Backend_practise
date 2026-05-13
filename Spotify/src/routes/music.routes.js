const express = require('express');
const musicController = require('../controller/music.controller');
const multer = require('multer');
const authMiddleware = require('../middlewares/auth.middleware');

const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

// Use .authArtist here
router.post('/upload', authMiddleware.authArtist, upload.single("music"), musicController.createMusic);

// Use .authArtist here
router.post('/album', authMiddleware.authArtist, musicController.createAlbum);

// Use .authUser here
router.get('/', authMiddleware.authUser, musicController.getAllMusics);

router.get('/album', authMiddleware.authUser, musicController.getAllAlbums);

router.get('/albums/:albumId', authMiddleware.authUser, musicController.getAlbumById);

module.exports = router;