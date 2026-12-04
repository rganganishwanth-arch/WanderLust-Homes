const mongoose = require("mongoose");
const Schema =mongoose.Schema;
const Review=require("./review.js");
const listingSchema= new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    image:{
        url:String,
        filename:String,
    },
    price:Number,
    location:String,
    country:String,
    category: {
    type: String,
    enum: [
        "Trending",
        "Exciting Experiences",
        "Magical",
        "Top Rated Stays",
        "Favorites",
        "Unique Adventures",
        "Night Escapes",
        "Nature Retreats",
        "Luxury",
        "Home",
        "Destinations",
        "Premium",
        "Royal",
        "Wellness",
        "Hot Tubs",
        "Romantic",
        "Food Experiences",
        "Wildlife",
        "Sunny Escapes",
        "Winter Fun",
    ],
    required: true
},
    geometry: {
        type: {
            type: String,
            enum: ["Point"],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
    review:[{
        type:Schema.Types.ObjectId,
        ref:"review",
    },],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    
});
listingSchema.post("findOneAndDelete",async(req,res)=>{
    if(Listing){
        await Review.deleteMany({_id:{$in:Listing.reviews}});
    }
});
const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;