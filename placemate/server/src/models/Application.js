import mongoose from 'mongoose';
const schema=new mongoose.Schema({student:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},drive:{type:mongoose.Schema.Types.ObjectId,ref:'Drive',required:true},status:{type:String,enum:['Applied','Shortlisted','Interview','Selected','Rejected'],default:'Applied'},notes:{type:String,default:''}},{timestamps:true});
schema.index({student:1,drive:1},{unique:true});
export default mongoose.model('Application',schema);
