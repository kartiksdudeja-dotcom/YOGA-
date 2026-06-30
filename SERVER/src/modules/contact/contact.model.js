import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true,
        trim:true
    },

    email:{
        type:String,
        required:true,
        lowercase:true,
        trim:true
    },

    phone:String,

    subject:{
        type:String,
        default:"General Inquiry"
    },

    message:{
        type:String,
        required:true
    },

    status:{
        type:String,
        enum:["New","Read","Replied","Closed"],
        default:"New"
    },

    replyMessage:String,

    repliedAt:Date,

    isDeleted:{ type:Boolean, default:false }
},
{ timestamps:true }
);

export default mongoose.model("Contact", contactSchema);
