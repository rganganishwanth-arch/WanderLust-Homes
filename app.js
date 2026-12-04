if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}
const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const ExpressError=require("./utils/Errorhandling.js");
const AsyncWrap=require("./utils/WrapAsync.js");
const {listingSchema,reviewSchema}=require("./schema.js");
const Review = require("./models/review.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const MongoStore = require("connect-mongo").MongoStore;
const session=require("express-session");
const flash=require("connect-flash");
const User=require("./models/user.js");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const localmongoose=require("passport-local-mongoose");
const dburl=process.env.ATLAS_DB;

main().then(()=>{
    console.log("connected to Db");
})

async function main() {
    await mongoose.connect(dburl);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"public")));



const store = MongoStore.create({
    mongoUrl: dburl,
    crypto: {
        secret:process.env.SERECT
    },
    touchAfter: 24 * 3600
});
const sessionOptions={
    store,
    secret:process.env.SERECT,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxage:1000*60*60*24*3,
        httpOnly:true,
    }
};



app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.updated=req.flash("updated");
    res.locals.Deleted=req.flash("Deleted");
    res.locals.error = req.flash("error");
    res.locals.info = req.flash("info");
    res.locals.currUser=req.user;
    next();
});

app.get("/", (req, res) => {
    res.render("listings/home.ejs");
});



app.use("/listing", listingRouter);
app.use("/listing/:id/reviews",reviewRouter);
app.use("/",userRouter);

app.use((err, req, res, next) => {
     if (res.headersSent) {
        return next(err);
    }
    let { statusCode = 500, message = "Something went wrong" } = err;
    res.status(statusCode).render("error.ejs", { err: { message } });
});
const PORT = process.env.PORT || 9080;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
