const joi=require("joi");

module.exports.listingSchema=joi.object({
    listing :joi.object({
        title:joi.string().required(),
        description:joi.string().required(),
        price:joi.number().required().min(0),
        location:joi.string().required(),
        country:joi.string().required(),
        category: joi.string().valid(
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
            "Winter Fun"
        ).required(),
        image: joi.object({
        url: joi.string().allow("", null)}).allow(null),
    }).required(),
});

module.exports.reviewSchema=joi.object({
    review:joi.object({
        rating:joi.number().required(),
        comment:joi.string().required()
    }).required(),
});