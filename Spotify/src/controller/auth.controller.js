const userModel = require('../models/user.model');
const jsonwebtoken = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

async function registerUser(req,res){
    const {username,email,password,role="user"} = req.body;
    
    const isUserAlreadyExists = await userModel.findOne({
        $or : [
            {username},
            {email}
        ]
    })
    if(isUserAlreadyExists){
        return res.status(400).json({
            message : "User already exists"
        })
    }

    const hash =await bcrypt.hash(password,10);

    const user = await userModel.create({
        username,
        email,
        password : hash,
        role
    })
    const token = jsonwebtoken.sign({
        id : user._id,
        role : user.role,
    },process.env.JWT_SECRET || "af361675ea6165b942c927b2fb402a125d02c02a9d7c9cfaa562c3ef1d7b2e85")

    res.cookie("token",token)

    res.status(201).json({
        message : "User registered successfully",
        user : {
            id : user._id,
            username : user.username,
            email : user.email,
            role : user.role
        }
    })
}

async function loginUser(req,res){
    const {username,email,password} = req.body;

    const user = await userModel.findOne({
        $or : [
            {username},
            {email}
        ]
    })
    if(!user){
        return res.status(400).json({
            message : "User does not exist"
        })
    }

    const isPasswordCorrect = await bcrypt.compare(password,user.password);//this is used to compare the password entered by the user with the hashed password stored in the database
    if(!isPasswordCorrect){
        return res.status(400).json({
            message : "Invalid credentials"
        })
    }
    const token = jsonwebtoken.sign({
        id : user._id,
        role : user.role,
    },process.env.JWT_SECRET || "af361675ea6165b942c927b2fb402a125d02c02a9d7c9cfaa562c3ef1d7b2e85")

    res.cookie("token",token)
    
    res.status(200).json({
        message : "User logged in successfully",
        user : {
            id : user._id,
            username : user.username,
            email : user.email,
            role : user.role
        }
    })
}
async function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message : "User logged out successfully",
       
    })
}
module.exports = {registerUser,loginUser,logoutUser};//controller ke functions ko export kar rahe hai taki unhe routes me use kar sake