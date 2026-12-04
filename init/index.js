const mongoose=require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const MongoURL="mongodb://localhost:27017/web";
main().then(()=>{
    console.log("connected to Db");
})
main().then(()=>{
    console.log("connected to Db");
})
.catch((err)=>{
    console.log(err);
})
async function main() {
    await mongoose.connect(MongoURL);
}

const intDb=async()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj,owner:"6b0da9b3ac7be88204d9dec0"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};
intDb();