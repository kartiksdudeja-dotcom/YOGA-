import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true,
        trim:true
    },

    designation:String,

    location:String,

    photo:String,

    rating:{
        type:Number,
        min:1,
        max:5,
        default:5
    },

    message:{
        type:String,
        required:true
    },

    healthCondition:String,

    featured:{ type:Boolean, default:false },

    isApproved:{ type:Boolean, default:false },

    status:{
        type:String,
        enum:["Pending","Approved","Rejected"],
        default:"Pending"
    },

    isDeleted:{ type:Boolean, default:false },
    createdBy:{ type:mongoose.Schema.Types.ObjectId, ref:"User" },
    updatedBy:{ type:mongoose.Schema.Types.ObjectId, ref:"User" }
},
{ timestamps:true }
);

export default mongoose.model("Testimonial", testimonialSchema);
