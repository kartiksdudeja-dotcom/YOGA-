import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
{
    siteName:{ type:String, default:"Trikaya Yoga" },
    siteTagline:{ type:String, default:"Heal Through Yoga" },
    siteEmail:String,
    sitePhone:String,
    siteAddress:String,
    siteLogo:String,
    siteFavicon:String,

    socialLinks:{
        facebook:{ type:String, default:"" },
        instagram:{ type:String, default:"" },
        youtube:{ type:String, default:"" },
        twitter:{ type:String, default:"" },
        linkedin:{ type:String, default:"" },
        whatsapp:{ type:String, default:"" }
    },

    seoTitle:String,
    seoDescription:String,
    seoKeywords:String,
    googleAnalyticsId:String,

    maintenanceMode:{ type:Boolean, default:false },

    updatedBy:{ type:mongoose.Schema.Types.ObjectId, ref:"User" }
},
{ timestamps:true }
);

export default mongoose.model("Settings", settingsSchema);
