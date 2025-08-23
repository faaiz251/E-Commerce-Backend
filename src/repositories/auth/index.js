const { User } = require("../../model/userModel")

exports.createUser = async (name,email,password) =>{
    if(!name||!email||!password){
        return {
            data:null,
            message:"Required fields are missing",
            statusCode:400
        }
    }
    return await User.create({name:name,email:email,password:password});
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

