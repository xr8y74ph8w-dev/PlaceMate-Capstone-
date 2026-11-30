import {Router} from 'express';import bcrypt from 'bcryptjs';import jwt from 'jsonwebtoken';import User from '../models/User.js';import {protect} from '../middleware/auth.js';
const router=Router();
const tokenFor=(user)=>jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});
router.post('/register',async(req,res,next)=>{try{const{name,email,password}=req.body;if(!name||!email||!password)return res.status(400).json({message:'Name, email and password required'});if(password.length<6)return res.status(400).json({message:'Password must be at least 6 characters'});if(await User.findOne({email}))return res.status(409).json({message:'Email already registered'});const hashed=await bcrypt.hash(password,12);const user=await User.create({name,email,password:hashed});res.status(201).json({token:tokenFor(user),user:{id:user._id,name:user.name,email:user.email,role:user.role}});}catch(e){next(e);}});
router.post('/login',async(req,res,next)=>{try{const{email,password}=req.body;const user=await User.findOne({email});if(!user||!(await bcrypt.compare(password,user.password)))return res.status(401).json({message:'Incorrect email or password'});res.json({token:tokenFor(user),user:{id:user._id,name:user.name,email:user.email,role:user.role}});}catch(e){next(e);}});
router.get('/me',protect,(req,res)=>res.json({user:req.user}));
export default router;
