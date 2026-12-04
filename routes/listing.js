const express=require("express");
const router=express.Router();
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const ExpressError=require("../utils/Errorhandling.js");
const AsyncWrap=require("../utils/WrapAsync.js");
const {listingSchema}=require("../schema.js");
const flash=require("connect-flash");
const { isLoggedIn } = require("../utils/middleware.js");
const listingcontroller=require("../controller/listings.js");
const multer=require("multer");
const {storage}=require("../configuration.js")
const upload=multer({storage});

const validatelisting=(req,res,next)=>{
    let {error}=listingSchema.validate(req.body);
    if(error){
        let errmsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400, errmsg);
    }else{
        next();
    }
};

//-----route-/ listing----------
router.route("/")
.get(AsyncWrap(listingcontroller.index))
.post(
    isLoggedIn,
    upload.single("image"),
    validatelisting,
    AsyncWrap(listingcontroller.listre)
);

//------newlisting-----------
router.get("/new",isLoggedIn,AsyncWrap(listingcontroller.listnew));

//--------route-/:id--show,update,delete-----------

router.route("/:id")
.get(AsyncWrap(listingcontroller.listshow))
.put(isLoggedIn,upload.single("image"),validatelisting,AsyncWrap(listingcontroller.listupdated))
.delete(isLoggedIn,AsyncWrap(listingcontroller.listdelete));

//-------edit-----------------
router.get("/:id/edit",isLoggedIn,AsyncWrap(listingcontroller.listedit));

module.exports=router;