const { createUser } = require("../../repositories/auth");
const { asyncHandler } = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse/index")

exports.register = asyncHandler(async(req,res)=>{
    const {name,email,password} = req.body;
    
    const result = await createUser(name,email,password);

    const {message,data,statusCode} = result

    return res.status(statusCode).json(new ApiResponse(statusCode,data,message))
})

exports.login = asyncHandler(async(req,res)=>{
    const {email,password} = req.body;

    const result = await 
})