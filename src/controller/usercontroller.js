const User =require("../models/User");
const bcrypt= require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res)=>{
    const {name,email,password}=req.body;

    const existingUser=await User.findOne({email});

    if(existingUser){
        return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword=bcrypt.hash(password,10);

    const user= await User.create({
        name,
        hashedPassword,
        email
    });

    res.status(201).json({
        message: "User registered",
        user: user
      });
}


exports.login = async (req, res) => {
    const { email, password } = req.body;
  
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });
  
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });
  
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
  
    res.json({ token });
  };


  exports.profile = async (req, res) => {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  };