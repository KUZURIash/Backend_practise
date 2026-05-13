const jwt = require('jsonwebtoken');

async function authArtist(req,res,next){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET || "af361675ea6165b942c927b2fb402a125d02c02a9d7c9cfaa562c3ef1d7b2e85")
        if (decoded.role !== "artist"){
            return res.status(403).json({
                message : "You dont have access to create the music"
            })
        }

        req.user = decoded;
        next();
    }
    catch(err){
        console.log(err);
        return res.status(401).json({
            message : "Unauthorized1"
        })
    }
}

async function authUser(req,res,next){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET || "af361675ea6165b942c927b2fb402a125d02c02a9d7c9cfaa562c3ef1d7b2e85")

        if (decoded.role !== "user"){
            return res.status(403).json({
                message : "You dont have access to listen the music"
            })
        }

        req.user = decoded; //decoded token me se user ki information nikal ke req.user me store kar rahe hai taki aage ke middleware ya controller me use kar sake req.user se user ki information nikal ke use kar sakte hai 
        next();
    }
    catch(err){
        console.log(err);
        return res.status(401).json({
            message : "Unauthorized1"
        })
    }
}

module.exports = {authArtist , authUser};//authArtist aur authUser functions ko export kar rahe hai taki unhe routes me use kar sake