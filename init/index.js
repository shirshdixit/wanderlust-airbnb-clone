const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const { geocodeListing } = require("../utils/geocode.js");

main()
  .then(() => {
    console.log("connection successful");
   })
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDb = async () => {
    await Listing.deleteMany({});
    const listingsWithGeometry = [];

    for (const obj of initData.data) {
        try {
            const geocodingData = await geocodeListing({
                location: obj.location,
                country: obj.country,
            });

            listingsWithGeometry.push({
                ...obj,
                owner: "69a9f55edbfa9ec8a6c755c3",
                geometry: geocodingData.geometry,
            });
        } catch (err) {
            err.message = `Failed to geocode "${obj.location}, ${obj.country}": ${err.message}`;
            throw err;
        }
    }

    initData.data = listingsWithGeometry;
    await Listing.insertMany(initData.data);
    console.log("Data initialized");
};

initDb();
