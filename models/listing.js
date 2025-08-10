const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const { string } = require("joi");



const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  // image: {
  //   url: String,
  //   // type: String,
  //    //default: "https://unsplash.com/photos/3d-render-modern-building-exterior-2MA8dFvOMec",
  //    //set: (v) => v === "" ? "https://unsplash.com/photos/3d-render-modern-building-exterior-2MA8dFvOMec" : v,
  //    filename: String
  // },
  image: {
  // url: {
  //   type: String,
  //   default: "https://plus.unsplash.com/premium_photo-1661915661139-5b6a4e4a6fcc?q=80&w=1267&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   set: (v) =>
  //     v === "" ? "https://plus.unsplash.com/premium_photo-1661915661139-5b6a4e4a6fcc?q=80&w=1267&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" : v,
  // },
  // filename: String,
  url: String,
  filename: String,
},

  price: Number,
  location: String,
  country: String,
  reviews:[
    {
    type: Schema.Types.ObjectId,
    ref: 'Review'
  },
],
  owner:{
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
    geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  }
});





listingSchema.post("findOneAndDelete",async(listing)=>{
  if(listing){
    await Review.deleteMany({_id:{$in: listing.reviews}});
  }
  })



const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;

// const mongoose = require("mongoose");
// const Schema = mongoose.Schema;

// const listingSchema = new Schema({
//   title: {
//     type: String,
//     required: true,
//   },
//   description: String,
//   image: {
//     filename: String,
//     url: String,
//   },
//   price: Number,
//   location: String,
//   country: String,
// });

// module.exports = mongoose.model("Listing", listingSchema);
