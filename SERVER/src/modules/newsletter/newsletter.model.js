import mongoose from "mongoose";

const newsletterSchema = new mongoose.Schema(
{
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },

    name:String,

    isSubscribed:{ type:Boolean, default:true },

    subscribedAt:{ type:Date, default:Date.now },

    unsubscribedAt:Date,

    source:{
        type:String,
        enum:["Website","CRM","Manual"],
        default:"Website"
    },

    tags:[String],

    isDeleted:{ type:Boolean, default:false }
},
{ timestamps:true }
);

export default mongoose.model("Newsletter", newsletterSchema);
