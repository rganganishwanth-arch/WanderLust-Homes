const express=require("express");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const ExpressError=require("../utils/Errorhandling.js");
const AsyncWrap=require("../utils/WrapAsync.js");
const {reviewSchema}=require("../schema.js");
const router = express.Router({ mergeParams: true });
const { isLoggedIn } = require("../utils/middleware.js");
const reviewcontroller=require("../controller/review.js");

const validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        let errmsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400, errmsg);
    }else{
        next();
    }
};


router.post("/",isLoggedIn,validateReview,AsyncWrap(reviewcontroller.reviewpo));

router.delete("/:reviewId", isLoggedIn, AsyncWrap(reviewcontroller.reviewdelete));


module.exports=router;