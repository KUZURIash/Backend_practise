const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const musicRoutes = require('./routes/music.routes');

const app = express();

app.use(express.json());
app.use(cookieParser());//this is used to parse the cookies from the incoming requests


app.use('/api/auth', authRoutes);//this is used to route the requests to the auth routes
app.use('/api/music', musicRoutes);//this is used to route the requests to the music routes
module.exports = app;