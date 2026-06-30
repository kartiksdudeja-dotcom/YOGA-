import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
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

    youtubeUrl:{
        type:String,
        required:true
    },

    thumbnailUrl:String,

    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category"
    },

    tags:[String],

    duration:String,

    featured:{
        type:Boolean,
        default:false
    },

    status:{
        type:String,
        enum:["Published","Draft"],
        default:"Published"
    },

    views:{
        type:Number,
        default:0
    },

    metaTitle:String,
    metaDescription:String,
    isDeleted:{ type:Boolean, default:false },
    createdBy:{ type:mongoose.Schema.Types.ObjectId, ref:"User" },
    updatedBy:{ type:mongoose.Schema.Types.ObjectId, ref:"User" }
},
{ timestamps:true }
);

export default mongoose.model("Video", videoSchema);
