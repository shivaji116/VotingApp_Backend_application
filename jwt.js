const jwt=require('jsonwebtoken')

const jwtAuthMiddleWare=(req,res,next)=>{
    //first check request headers are authorised or not
    const authorization=req.headers.authorization;
    if(!authorization) return res.status(401).json({error:'Token Not Found'});


    //Extract the jwt token from the request headders
    const token=req.headers.authorization.split(' ')[1];
    if(!token) return res.status(401).json({error:'Unauthorized'});


    try{
        //verify the jwt token
        const decoded=jwt.verify(token,process.env.JWT_SECRET);

        //Attach user information to the request object
        req.user=decoded
        next();

    }catch(err){
        console.log(err);
        res.status(401).json({error:'invalid token'});
    }


}

//function to generate json webtoken
const generateToken=(userData)=>{
    //generate a new jwt token using user data
    return jwt.sign(userData,process.env.JWT_SECRET,{expiresIn:30000});
}
module.exports={jwtAuthMiddleWare,generateToken};