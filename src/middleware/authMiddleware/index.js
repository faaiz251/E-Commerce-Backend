const jwt = require("jsonwebtoken");

function authMiddleware(req,res,next){
    try {
        const authHeader = req.headers.authorization;

    if(!authHeader||!authHeader.startsWith("Bearer ")){
        return {
            data:null,
            message:"Token does not exist",
            statusCode:400
        }
    }

    const token = authHeader.split(' ').[1];

    const decodedToken = jwt.verify(token,process.env.SECRET);

    if(!decodedToken){
        return {
            data:null,
            message:"Token not verified",
            statusCode:400
        }
    }

    req.userId = decodedToken.id;

    next();
    } catch (error) {
        console.error(error);
    }
}

module.exports= {
    authMiddleware
}