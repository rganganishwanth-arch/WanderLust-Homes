const Review = require("../models/review");
const Listing = require("../models/listing");
module.exports.reviewpo = async (req, res) => {
    let list = await Listing.findById(req.params.id);
    if (!list) {
        req.flash("error", "Listing doesn't exist!");
        return res.redirect("/listing");
    }
    let newreview = new Review(req.body.review);
    newreview.author = req.user._id;
    list.review.push(newreview);
    await newreview.save();
    await list.save();
    req.flash("success", "✅Your Review Is Added!!");
    res.redirect(`/listing/${list._id}`);
};

module.exports.reviewdelete = async (req, res) => {
    let { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (!review) {
        req.flash("error", "Review doesn't exist!");
        return res.redirect(`/listing/${id}`);
    }
    if (!review.author || !review.author.equals(req.user._id)) {
        req.flash("error", "You can delete only your own review!");
        return res.redirect(`/listing/${id}`);
    }
    await Listing.findByIdAndUpdate(id, {
        $pull: { review: reviewId }
    });
    await Review.findByIdAndDelete(reviewId);
    req.flash("Deleted", "🔴Your Review Is Deleted!!");
    res.redirect(`/listing/${id}`);
};