const mongoose =require("mongoose");
const userSchema= new mongoose.Schema({
    name:{type:String,require:true},
    email:{type:email,require:true,unique:true},
    passcode:{type:String,require:true}
});

module.exports=mongoose.model("User",userSchema);