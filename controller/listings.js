const Listing=require("../models/listing");
const mbxgeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const maptoken=process.env.MAP_BOX;
const geocodingclient = mbxgeocoding({ accessToken:maptoken });

const getLocationGeometry = async (location, country) => {
    const geoData = await geocodingclient.forwardGeocode({
        query: `${location}, ${country}`,
        limit: 1
    }).send();
    const geometry = geoData.body.features[0]?.geometry;
    const coordinates = geometry?.coordinates;

    if (
        geometry?.type !== "Point" ||
        !Array.isArray(coordinates) ||
        coordinates.length !== 2 ||
        !coordinates.every(Number.isFinite) ||
        coordinates[0] < -180 ||
        coordinates[0] > 180 ||
        coordinates[1] < -90 ||
        coordinates[1] > 90
    ) {
        return null;
    }

    return geometry;
};

module.exports.index = async (req, res) => {
    let {category,search}=req.query;
    let filter={};
    if(category){
        filter.category=category;
    }
    if (search && search.trim() !== "") {
        filter.$or = [
            { title: { $regex: search.trim(), $options: "i" } },
            { location: { $regex: search.trim(), $options: "i" } },
            { country: { $regex: search.trim(), $options: "i" } }
        ];
    }
    const allListings=await Listing.find(filter);
    res.render("listings/index.ejs", {
        allListings,
        selectedCategory: category,
        searchTerm: search || ""
    });
};

module.exports.listnew=async(req,res)=>{
    res.render("listings/new.ejs");
};

module.exports.listshow=async(req,res)=>{
    let {id}=req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "review",
            populate: {
                path: "author"
            }
        })
        .populate("owner");
    if(!listing){
        req.flash("error","Listing Doesn't Exists!!");
        return res.redirect("/listing");
    }
    res.render("listings/show.ejs", {
    listing,
    mapToken: process.env.MAP_BOX
});
};

module.exports.listre = async (req, res) => {
    console.log("LISTRE CONTROLLER IS RUNNING");
    if (!req.file) {
        req.flash("error", "Please upload an image for the listing.");
        return res.redirect("/listing/new");
    }
    // Get Cloudinary image details
    let url = req.file.secure_url;
    let filename = req.file.public_id;
    console.log("Image URL:", url);
    console.log("Image filename:", filename);
    const list = new Listing(req.body.listing);
    list.owner = req.user._id;
    // Save Cloudinary image details
    list.image = {
        url: url,
        filename: filename
    };
    const geometry = await getLocationGeometry(
        list.location,
        list.country
    );
    if (!geometry) {
        req.flash(
            "error",
            "Could not find map coordinates for that location. Check the location and country and try again."
        );
        return res.redirect("/listing/new");
    }
    list.geometry = geometry;
    await list.save();
    console.log("LISTING SAVED SUCCESSFULLY");
    req.flash("success", "✅ Your Listing Is Added Successfully!!");
    res.redirect("/listing");
};



module.exports.listedit=async(req,res)=>{
    let {id}=req.params;
    const listing= await Listing.findById(id).populate("review");
    if(!listing){
        req.flash("error","⛔Listing Doesn't Exists!!");
        return res.redirect("/listing");
    }
    res.render("listings/edit.ejs",{listing});
};

module.exports.listupdated=async(req,res)=>{
    let {id}=req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error","⛔Listing Doesn't Exists!!");
        return res.redirect("/listing");
    }

    const geometry = await getLocationGeometry(
        req.body.listing.location,
        req.body.listing.country
    );
    if (!geometry) {
        req.flash("error", "Could not find map coordinates for that location. Check the location and country and try again.");
        return res.redirect(`/listing/${id}/edit`);
    }

    listing.set(req.body.listing);
    listing.geometry = geometry;
    if (req.file) {
        listing.image = {
            url: req.file.path,
            filename: req.file.filename
        };
    }
    await listing.save();
    req.flash("updated","✓Listing Is Updated!!");
    res.redirect(`/listing/${id}`);
};
module.exports.listdelete=async(req,res)=>{
    let {id}=req.params;
    const del=await Listing.findByIdAndDelete(id);
    req.flash("Deleted","🔴Listing Is Deleted!!");
    res.redirect("/listing");
};