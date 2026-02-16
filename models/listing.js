            const mongoose = require("mongoose");
            const Schema = mongoose.Schema;

    const listingSchema = new mongoose.Schema({
    title: String,
    description: String,
    price: Number,
    location: String,
    country: String,
    image: {
        filename: {
        type: String,
        default: "listingimage"
        },
        url: {
        type: String,
        default: "https://images.unsplash.com/photo-1505691938895-1758d7feb511"
        }
    }
    });

            const Listing = mongoose.model("Listing", listingSchema);
            module.exports = Listing;