import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
{
    title:{
        type:String,
        required:true,
        trim:true
    },

    slug:{
        type:String,
        unique:true,
        lowercase:true
    },

    description:String,

    shortDescription:String,

    eventType:{
        type:String,
        enum:["Workshop","Seminar","Retreat","Class","Webinar","Other"],
        default:"Workshop"
    },

    venue:String,

    address:String,

    city:String,

    isOnline:{
        type:Boolean,
        default:false
    },

    onlineLink:String,

    startDate:Date,

    endDate:Date,

    startTime:String,

    endTime:String,

    capacity:Number,

    registeredCount:{ type:Number, default:0 },

    price:{ type:Number, default:0 },

    isFree:{ type:Boolean, default:true },

    coverImage:String,

    galleryImages:[String],

    speakers:[String],

    tags:[String],

    featured:{ type:Boolean, default:false },

    status:{
        type:String,
        enum:["Draft","Published","Cancelled","Completed"],
        default:"Draft"
    },

    metaTitle:String,
    metaDescription:String,
    isDeleted:{ type:Boolean, default:false },
    createdBy:{ type:mongoose.Schema.Types.ObjectId, ref:"User" },
    updatedBy:{ type:mongoose.Schema.Types.ObjectId, ref:"User" }
},
{ timestamps:true }
);

export default mongoose.model("Event", eventSchema);
