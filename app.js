if(process.env.NODE_ENV!="production"){
require('dotenv').config()
}

const express= require("express");
const app = express();
const mongoose = require("mongoose");
// const Listing = require("./models/listing.js");
const path = require ("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
// const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
// const {listingSchema, reviewSchema} =require("./schema.js");
// const Review = require("./models/review.js");
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash =require("connect-flash");
const passport =require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js")
const userRouter = require("./routes/user.js")
app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);




app.use(express.static(path.join(__dirname,"/public")));

// const helmet = require("helmet");

// app.use(
//   helmet.contentSecurityPolicy({
//     useDefaults: true,
//     directives: {
//       defaultSrc: ["'self'"],
//       imgSrc: ["'self'", "data:", "https:"],
//       scriptSrc: ["'self'", "'unsafe-inline'"],
//       styleSrc: ["'self'", "'unsafe-inline'"],
//     },
//   })
// );
// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";


const dbUrl = process.env.ATLASDB_URL;

 const store = MongoStore.create({
  mongoUrl: dbUrl,
// mongoUrl: MONGO_URL,

  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 60 * 60,
})
store.on("error",(err)=>{
    console.log("session store error",err);
})
const sessionOptions={
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie :{
        expires : Date.now()+7*24*60*60*1000,
        maxAge: 7*24*60*60*1000,
        httpOnly:true,

    }
}
app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()))

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currentUser=req.user;
    
    next(); 
})

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
//  const dbUrl = process.env.ATLASDB_URL;

main()
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) =>{
    console.log(err);

});



async function main() {
    // await mongoose.connect(MONGO_URL);
    await mongoose.connect(dbUrl);
    
}
// app.set("view engine","ejs");
// app.set("views", path.join(__dirname, "views"));
// app.use(express.urlencoded({extended:true}));
// app.use(methodOverride("_method"));
// app.engine("ejs", ejsMate);

// app.use(express.static(path.join(__dirname,"/public")));


app.use((err, req, res, next) => {
    const { statusCode = 500, message="Something went wrong" } = err;
    res.status(statusCode).render("error.ejs", {message});
    // res.status(statusCode).send(message);
});  

app.use("/listings",listings);
app.use("/listings/:id/reviews",reviews);
app.use("/",userRouter);

app.listen(8080, () =>{
    console.log("server is running on port 8080");
});



// const helmet = require("helmet");


// app.use(
//   helmet.contentSecurityPolicy({
//     useDefaults: true,
//     directives: {
//       "default-src": ["'self'"],
//       "img-src": ["'self'", "data:"],
//       "script-src": ["'self'", "'unsafe-inline'"],
//       "style-src": ["'self'", "'unsafe-inline'"],
//     },
//   })
// );





// app.get("/testListing", async (req, res) => {
//     let sampleListing = new Listing ({
//         title : "My new Villa",
//         description: "By the beach",
//         price: 1000000,
//         location: "calingute, Goa",
//         country : "India",
//     });
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("successful");



//     // res.render("/listings/index.ejs", { allListings });
//  });
// const store = MongoStore.create({
//   mongoUrl: dbUrl,
// // mongoUrl: MONGO_URL,
   
//   crypto: {
//     secret: process.env.SECRET,
//   },
//   touchAfter: 24 * 60 * 60,
// })
// store.on("error",(err)=>{
//     console.log("session store error",err);
// })
// const sessionOptions={
//     store,
//     secret: process.env.SECRET,
//     resave: false,
//     saveUninitialized: true,
//     cookie :{
//         expires : Date.now()+7*24*60*60*1000,
//         maxAge: 7*24*60*60*1000,
//         httpOnly:true,

//     }
// }


// app.get("/", (req, res)=> {
//     res.send("Hello,Hi I am root");
// });
// app.use(session(sessionOptions));
// app.use(flash());

// app.use(passport.initialize());
// app.use(passport.session());
// passport.use(new LocalStrategy(User.authenticate()))

// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());

// app.get("/demouser",async(req,res)=>{
//     let fakeUser = new User({
//         emali: "student@gmail.com",
//         username: "delta_student",
//     })
//     let registerUser = await User.register(fakeUser, "helloworld");
//     res.send(registerUser);
// })

// app.use((req,res,next)=>{
//     res.locals.success=req.flash("success");
//     res.locals.error=req.flash("error");
//     res.locals.currentUser=req.user;
    
//     next(); 
// })

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
// // const dbUrl = process.env.ATLASDB_URL;

// main()
// .then(() => {
//     console.log("Connected to MongoDB");
// })
// .catch((err) =>{
//     console.log(err);

// });



// async function main() {
//     // await mongoose.connect(MONGO_URL);
//     await mongoose.connect(dbUrl);
    
// }
// app.set("view engine","ejs");
// app.set("views", path.join(__dirname, "views"));
// app.use(express.urlencoded({extended:true}));
// app.use(methodOverride("_method"));
// app.engine("ejs", ejsMate);


// const validationListing = (req,res,next)=>{
//       let {error} = listingSchema.validate(req.body);
    
//     if(error){
//         let errMsg = error.details.map((el) => el.message).join(",");
//         throw new ExpressError(400, errMsg);
//     }else{
//         next();
//     }

// }

// const validateReview = (req,res,next)=>{
//       let {error} = reviewSchema.validate(req.body);
    
//     if(error){
//         let errMsg = error.details.map((el) => el.message).join(",");
//         throw new ExpressError(400, errMsg);
//     }else{
//         next();
//     }

// }
// app.use(express.static(path.join(__dirname,"/public")));

// //index route
// app.get("/listings", wrapAsync(async(req,res)=>{
//     const allListings = await Listing.find({});
//     res.render("./listings/index.ejs",{ allListings });
// }))
// //New Route
// app.get("/listings/new", (req, res) => {
//     res.render("./listings/new.ejs");
// });

// //Show route
// app.get("/listings/:id", wrapAsync(async (req, res) => {
//     let {id} = req.params;
//     const listing = await Listing.findById(id).populate("reviews");
//     res.render("./listings/show.ejs",{ listing });
// }));
// //Create route
// app.post(
//     "/listings", 
//     validationListing,
//     wrapAsync(async (req, res, next) => {
//     const newListings = new Listing(req.body.listing);
//     await newListings.save();
//     res.redirect("/listings");
    
// }));
// //Edit route
// app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
//     let {id} = req.params;
//     const listing = await Listing.findById(id);
//     res.render("./listings/edit.ejs",{ listing });
// }));
// //Update route
// app.put("/listings/:id",
//     validationListing,
//     wrapAsync(async (req, res) => {
//        let {id} = req.params;
//      await Listing.findByIdAndUpdate(id,{...req.body.listing});
//      // Check image field

//  res.redirect(`/listings/${id}`);
    
//     }));

// //Delete route
// app.delete("/listings/:id", wrapAsync(async (req, res) => {
//     let {id} = req.params;
//    let deletedListing = await Listing.findByIdAndDelete(id);
//    console.log(deletedListing);
//    res.redirect("/listings");
//    }));


// app.all("*", (req, res, next) => {
//     next(new ExpressError(404, "Page Not Found!"));
// });
// Error-handling middleware
// app.use((err, req, res, next) => {
//     const { statusCode = 500, message="Something went wrong" } = err;
//     res.status(statusCode).render("error.ejs", {message});
//     // res.status(statusCode).send(message);
// });  

// app.use("/listings",listings);
// app.use("/listings/:id/reviews",reviews);
// app.use("/",userRouter);


// //Review
// //post review
// app.post("/listings/:id/reviews",validateReview, wrapAsync(async(req,res)=>{
//     let listing =await Listing.findById(req.params.id); 
//     let newReview = new Review(req.body.review);
//     listing.reviews.push(newReview);
//     await newReview.save();
//     await listing.save();
//     console.log("new review saved ");
    
//     res.redirect(`/listings/${listing._id}`);
// }))

// //Delete Review route
// app.delete("/listings/:id/reviews/:reviewId", 
//   wrapAsync(async(req,res)=>{
//   let{id,reviewId}=req.params;
//   await Listing.findByIdAndUpdate(id,{$pull:{review: reviewId}})
//   await Review.findByIdAndDelete(reviewId);
//   res.redirect(`/listings/${id}`)
// })) 



// app.listen(8080, () =>{
//     console.log("server is running on port 8080");
// });
// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const Listing = require("./models/listing.js");

// app.set("view engine", "ejs"); // ✅ Set the default engine
// app.set("views", __dirname + "/views"); // ✅ Tell Express where to find views

// app.get("/", (req, res) => {
//     res.send("Hello, Hi, I am root");
// });

// app.get("/testlistings", async (req, res) => {
//     let sampleListing = new Listing({
//         title: "My new Villa",
//         description: "By the beach",
//         price: 1000000,
//         location: "calingute, Goa",
//         country: "India",
//     });
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.render("successful"); // ✅ This now works after view engine is set
// });

// const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";

// main()
//     .then(() => console.log("Connected to MongoDB"))
//     .catch((err) => console.log(err));

// async function main() {
//     await mongoose.connect(MONGO_URL);
// }

// app.listen(8080, () => {
//     console.log("server is running on port 8080");
// });

// Load .env only in development
// if (process.env.NODE_ENV !== "production") {
//     require('dotenv').config();
// }

// const mongoose = require("mongoose");
// const session = require("express-session");
// const MongoStore = require("connect-mongo");

// // ✅ Use fallback for local DB
// const dbUrl = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";

// // Connect to MongoDB
// async function main() {
//     await mongoose.connect(dbUrl);
// }
// main()
//     .then(() => console.log("✅ Connected to MongoDB"))
//     .catch(err => console.error("❌ MongoDB connection error:", err));

// // Session store
// const store = MongoStore.create({
//     mongoUrl: dbUrl,
//     crypto: {
//         secret: process.env.SECRET
//     },
//     touchAfter: 24 * 60 * 60 // in seconds
// });

// store.on("error", (err) => {
//     console.error("❌ Session store error:", err);
// });

// const sessionOptions = {
//     store,
//     secret: process.env.SECRET || "thisshouldbeabettersecret",
//     resave: false,
//     saveUninitialized: true,
//     cookie: {
//         expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 1 week
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//         httpOnly: true
//     }
// };

// app.use(session(sessionOptions));
