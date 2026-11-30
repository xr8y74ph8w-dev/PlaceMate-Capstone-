import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true}, email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  password:{type:String,required:true}, role:{type:String,enum:['student','admin'],default:'student'},
  branch:{type:String,default:''}, cgpa:{type:Number,min:0,max:10,default:0}, backlogs:{type:Number,min:0,default:0}
},{timestamps:true});
export default mongoose.model('User',userSchema);
