import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema(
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

    category:{
        type:String,
        enum:[
            "Workshop",
            "School Program",
            "Event",
            "Yoga Session",
            "Meditation",
            "General"
        ],
        default:"General"
    },

    description:String,

    images: [
        {
            url: { type: String, required: true },
            cloudinaryId: String,
            alt: String
        }
    ],

    featured:{
        type:Boolean,
        default:false
    },

    status:{
        type:String,
        enum:["Published","Draft"],
        default:"Published"
    },

    uploadedBy:String,

    views:{
        type:Number,
        default:0
    },

    metaTitle:String,
    metaDescription:String,
    metaKeywords:String,
    canonicalUrl:String,
    isDeleted:{
        type:Boolean,
        default:false
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    updatedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
},
{
timestamps:true
});

export default mongoose.model("Gallery",gallerySchema);
