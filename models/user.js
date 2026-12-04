const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const passportlocal=require("passport-local-mongoose").default;
const userSchema=new Schema({
    email:{
        type:String,
        required:true
    }
});

userSchema.plugin(passportlocal);

module.exports=mongoose.model("User",userSchema);