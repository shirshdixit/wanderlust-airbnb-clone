const Listing = require("../models/listing");
const { geocodeListing } = require("../utils/geocode");
const expressError = require("../utils/expressError");

module.exports.index = async (req, res) => {
    const listings = await Listing.find({});
    res.render("listings/home.ejs", { listings });
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.newEntry = async (req, res) => {
    if (!req.file) {
        throw new expressError(400, "Listing image is required");
    }

    let url = req.file.path;
    let filename = req.file.filename;
    const geocodingData = await geocodeListing(req.body.listing);

    let newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };
    newListing.geometry = geocodingData.geometry;
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};

module.exports.previewLocation = async (req, res) => {
    const { location = "", country = "" } = req.query;

    if (!location.trim() || !country.trim()) {
        return res.status(400).json({ error: "Location and country are required" });
    }

    const geocodingData = await geocodeListing({ location, country });
    res.json(geocodingData);
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            },
        })
        .populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
};

module.exports.renderUpdateForm = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist");
        return res.redirect("/listings");
    }
    res.render("listings/edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        throw new expressError(404, "Listing you requested for does not exist");
    }

    listing.set(req.body.listing);
    const geocodingData = await geocodeListing(req.body.listing);
    listing.geometry = geocodingData.geometry;

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
    }

    await listing.save();
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    if (!deletedListing) {
        throw new expressError(404, "Listing you requested for does not exist");
    }

    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};

module.exports.find = async (req, res) => {
    let {search} = req.body; 

    let listings = await Listing.find({ $or: [
        { title: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { country: { $regex: search, $options: "i" } }
    ] });

    res.render("listings/search.ejs", { listings, search });
};
