import mongoose from 'mongoose';
const driveSchema = new mongoose.Schema({company:{type:String,required:true},role:{type:String,required:true},description:{type:String,default:''},location:{type:String,default:'On campus'},minCgpa:{type:Number,default:0},branches:{type:[String],default:[]},maxBacklogs:{type:Number,default:0},deadline:{type:Date,required:true},package:{type:String,default:'Not disclosed'},active:{type:Boolean,default:true},createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'}},{timestamps:true});
driveSchema.index({company:'text',role:'text',description:'text'});
export default mongoose.model('Drive',driveSchema);
