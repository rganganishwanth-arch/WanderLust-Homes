const express=require("express");
const router = express.Router({ mergeParams: true });
const User=require("../models/user.js");
const passport=require("passport");
const {saveRedirectUrl}=require("../utils/middleware.js");
const usercontroller=require("../controller/user.js");

router.route("/signup")
.get(usercontroller.sinupget)
.post(usercontroller.signuppost);

router.route("/login")
.get(usercontroller.loginget)
.post(saveRedirectUrl,
    passport.authenticate("local",{
        failureRedirect: "/login",
        failureFlash: true
    }),usercontroller.loginppost
);

router.get("/logout",usercontroller.logout);


module.exports=router;