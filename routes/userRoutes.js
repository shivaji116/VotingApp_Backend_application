const express=require('express');
const router=express.Router();

const User=require('../models/user');
const {jwtAuthMiddleWare,generateToken}=require('../jwt');

//route to add a new User (POST)
router.post('/signup',async(req,res)=>{
    try{
        const data=req.body //assuming the req body contains user data
        
        // Check if user is trying to register as admin
         if (data.role === 'admin') {
            const adminExists = await User.findOne({ role: 'admin' });

            if (adminExists) {
            return res.status(400).json({error: 'Admin already exists. Only one admin is allowed.'});
            }
        }

        //create a naeUser decument using mongoose model
        const newUser=new User(data);

        //save the new person to the database
        const response=await newUser.save();
        console.log('data saved');

        const payload={
            id:response.id,
        }
        console.log(JSON.stringify(payload));
        const token=generateToken(payload);
        console.log("Token is ",token);

        res.status(200).json({response:response,token:token})
    }catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error'});
    }
})

//login route (POST)
router.post('/login',async (req,res)=>{
    try{
        //extract aadharCardNumber and password from req body
        const {aadharCardNumber,password}=req.body;
        
        //Find the user  by aadharCardNumber
        const user=await User.findOne({aadharCardNumber:aadharCardNumber})

        //If user does not exist or password did not match
        if(!user || !(await user.comparePassword(password))){
            return res.status(401).json({error:'Invalid username or password'});
        }

        //generate token
        const payload={
            id:user.id
        }
        const token=generateToken(payload);

        //return this token as response
        res.json({token})
    }catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error'});
    }
})

//profile route (GET)
router.get('/profile',jwtAuthMiddleWare,async (req,res)=>{
    try{
        const userData=req.user;
        const userId=userData.id;
        const user=await User.findById(userId);
        res.status(200).json({user})
    }catch(err){
         console.log(err);
          res.status(500).json({error:'Internal server error'});
    }
})

//update password (PUT)
router.put('/profile/password',jwtAuthMiddleWare,async (req,res)=>{
try{
    //extract the id from the token
    const userId=req.user.id;
    //extract current and new password from user
    const {currentPassword,newPassword}=req.body;

    //find the user by id
    const user=await User.findById(userId);

    //If user does not exist or password did not match
    if(!(await user.comparePassword(currentPassword))){
        return res.status(401).json({error:'Invalid username or password'});
    }

    user.password=newPassword;
    await user.save();
    console.log("password updated");
    res.status(200).json({message:"Password Updated"});

}catch(err){
    console.log(err);
    res.status(500).json({error:'Internal server error'});
}

})

module.exports = router;



