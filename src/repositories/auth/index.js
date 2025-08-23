const { User } = require("../../model/userModel/index")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.createUser = async (name,email,password) =>{
    if(!name||!email||!password){
        return {
            data:null,
            message:"Required fields are missing",
            statusCode:400
        }
    }
    const hashedPassword = await bcrypt.hash(password,10);
    if(!hashedPassword){
        return {
            data:null,
            message:"Password not hashed",
            statusCode:400
        }
    }

    let user = await this.checkExistingUser(email);

    if(user){
        return {
            data:null,
            message:"Already Registered",
            statusCode:400
        }
    }

    user = await User.create({name:name,email:email,password:hashedPassword});


    return {
        data:user,
        message:"Registerd",
        statusCode:201
    }
}

exports.checkExistingUser = async (email) =>{
    if(!email){
        return {
            data:null,
            message:"Required fields are missing",
            statusCode:400
        }
    }
    return await User.findOne({email:email})
}

exports.updateUser = async (id,email,updatedData) =>{
    if(!email){
        if(id){
            return await User.findByIdAndUpdate(id,{$set:updatedData})
        }
    }else if(!id){
        if(email){
            return await User.findOneAndUpdate({email:email},{$set:updatedData})
        }
    }
}
exports.deleteUser = async (email,id) =>{
    if(id){
        return await User.findByIdAndDelete(id)
    }else{
        return await User.findOneAndDelete({email:email})
    }
}

exports.loginUser = async (email,password)=>{
    if(!email||!password){
        return {
            data:null,
            message:"Required fields are missing",
            statusCode:400
        }
    }

    const user = await User.findOne({email:email});

    if(!user){
        return {
            data:null,
            message:"User does not exists",
            statusCode:404
        }
    }

    const passwordCheck = await bcrypt.compare(password,user.password);

    if(!passwordCheck){
        return {
            data:null,
            message:"User does not Exists",
            statusCode:400
        }
    }


    const token = await jwt.sign({id:user.id},process.env.SECRET);

    return {
        data:token,
        message:"Logged In",
        statusCode:200
    }
}