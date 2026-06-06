const db=require("../config/db");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const {secretKey}=require("../config/keys");

//Register User
exports.register=async(req,res)=>{
    const {name,email,password,role}=req.body;
    const hashedPassword=await bcrypt.hash(password,10);

    await db.execute("INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
    [name,email,hashedPassword,role]);
    res.status(201).json({message:'User registered successfully'});
}

//Login User
exports.login=async(req,res)=>{
    const {email,password}=req.body;
    const rows =await db.execute("SELECT * FROM users WHERE email=?", [email]);
    if(rows.length===0){
        return res.status(404).json({message:'User not found'});
    }
    const user=rows[0];
    const match=await bcrypt.compare(password,user.password);
    if(!match){
        return res.status(401).json({message:'Invalid credentials'});
    }
    const token=jwt.sign({id:user.id,role:user.role},secretKey,{expiresIn:'1h'});
    res.json({token,user:{id:user.id,name:user.name,email:user.email,role:user.role}});
}