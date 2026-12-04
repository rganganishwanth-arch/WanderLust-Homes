const User=require("../models/user");

module.exports.sinupget=(req,res)=>{
    res.render("users/signup.ejs");
};

module.exports.signuppost=async(req,res,next)=>{
    try{
        let {username,email,password}=req.body;
        const newUser=new User({email,username});
        const registerd=await User.register(newUser,password);
        req.login(registerd,(err)=>{
            if(err){
                return next(err);
            };
        req.flash("success","✅You have Registerd ");
        res.redirect("/listing");
    });
    }catch(err){
        req.flash("error","⛔"+err.message);
        res.redirect("/signup");
    }
};

module.exports.loginget=(req,res)=>{
    res.render("users/login.ejs");
};

module.exports.loginppost=(req, res) => {
        req.flash("success", "🕺You Have Logged In");
        let redirectUrl = res.locals.redirectUrl || "/listing";
        delete req.session.returnTo;
        res.redirect(redirectUrl);
};

module.exports.logout=(req,res,next)=>{
    req.logOut((err)=>{
        if(err){
            return next(err);
        };
    });
    req.flash("success","you are logged out");
    res.redirect("/listing");
};