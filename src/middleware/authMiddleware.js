
const jwt =require('jsonwebtoken')
const User=require('../modules/user/userModel')  
// Middleware for protected routes::


const authMiddleware=async(req,res,next)=>{
    try {
    //   Get authorization Header:
    const authHeader=req.headers.authorization;
    if(!authHeader) return res.status(400).json({message:"Please provide token!"});

    // Extracting the token
    const tokenParts=authHeader.split(' ');
    const token=tokenParts[1]; //This is the actual token

    // Now verifying the 
    const decoded=jwt.verify(token,process.env.JWT_SECRET);

    const userData=await User.findById(decoded.id).select("Username email role") //User find 

    if(!userData) return res.status(400).json({message:"No user Matched!!"});

    req.user=userData

    next(); //next middleware/Controller ma Move garna
    } catch (error) {
            return res.status(403).json({ message: "Token invalid", error: error.message });
    }
}


// Middleware to check user role
const roleMiddleware=(allowedRoles)=>{  //allowedROles vitra roles ko array hunxa
    return(req,res,next)=>{
        if(!req.user){
            return res.status(400).json({message:"Authentication required!"});
        }
        // Checking if user role is allowed!!!!
        if(!allowedRoles.includes(req.user.role)){
             return res.status(403).json({ message: "Access denied!" });
        }
        next();
    }

}

module.exports={authMiddleware,roleMiddleware}