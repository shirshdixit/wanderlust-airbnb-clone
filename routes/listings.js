const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require('multer')
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(isLoggedIn, upload.single("listing[image]"), validateListing, wrapAsync(listingController.newEntry));

//Add a new property
router.get("/new", isLoggedIn, listingController.renderNewForm);
router.get("/preview-location", isLoggedIn, wrapAsync(listingController.previewLocation));
router.post("/search", wrapAsync(listingController.find));

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(isLoggedIn, isOwner, upload.single("listing[image]"),validateListing, wrapAsync(listingController.updateListing))
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

//Update Form Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderUpdateForm));

module.exports = router;
