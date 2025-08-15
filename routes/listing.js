// const express =require("express");
// const router = express.Router();
// const wrapAsync = require("../utils/wrapAsync.js");
// const ExpressError = require("../utils/ExpressError.js");
// const {listingSchema} =require("../schema.js");
// const Listing = require("../models/listing.js");
// const {isLoggedIn, isOwner,validationListing} =require("../middleware.js")
// const multer  = require('multer')
// const{storage}= require("../cloudConfig.js");
// const upload = multer({ storage })


// const listingController = require("../controllers/listings.js");

// router
// .route("/")
// .get(wrapAsync(listingController.index))
// .post(
//     isLoggedIn,
//     upload.single("listing[image]"),
//     validationListing,
//     wrapAsync(listingController.createListing)
// );
// // .post(upload.single('listing[image]'),(req,res)=>{
// //     res.send(req.file);

// // })

// router.get("/new", isLoggedIn, listingController.renderNewForm);    
// router
// .route("/:id")
// .get(
//     wrapAsync(listingController.showListings))
// .put(
//     isLoggedIn,
//     isOwner,
//     upload.single("listing[image]"),
//     validationListing, 
//     wrapAsync(listingController.updateListings))

// .delete(
//     isLoggedIn, 
//     isOwner,
//     wrapAsync(listingController.destroyListings))
// //index route
// // router.get("/", wrapAsync(listingController.index)
// // )
// //New Route


// //Show route
// //Create route
// // router.post(
// //     "/", isLoggedIn,
// //     validationListing,
// //     wrapAsync(listingController.createListings));
// //Edit route
// router.get("/:id/edit",
//     isLoggedIn,
//      isOwner,
//      wrapAsync(listingController.renderEditForm));
// //Update route

// //Delete route

    
//    module.exports = router;

const express =require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema} =require("../schema.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner,validationListing} =require("../middleware.js")
const multer  = require('multer')
const{storage}= require("../cloudConfig.js");
const upload = multer({ storage })


const listingController = require("../controllers/listings.js");

router
.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    upload.single("listing[image]"),
    validationListing,
    wrapAsync(listingController.createListing)
);
// .post(upload.single('listing[image]'),(req,res)=>{
//     res.send(req.file);

// })

router.get("/new", isLoggedIn, listingController.renderNewForm);    
router
.route("/:id")
.get(
    wrapAsync(listingController.showListings))
.put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validationListing, 
    wrapAsync(listingController.updateListings))

.delete(
    isLoggedIn, 
    isOwner,
    wrapAsync(listingController.destroyListings))
//index route
// router.get("/", wrapAsync(listingController.index)
// )
//New Route


//Show route
//Create route
// router.post(
//     "/", isLoggedIn,
//     validationListing,
//     wrapAsync(listingController.createListings));
//Edit route
router.get("/:id/edit",
    isLoggedIn,
     isOwner,
     wrapAsync(listingController.renderEditForm));
//Update route

//Delete route

    
   module.exports = router;