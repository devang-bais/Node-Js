const mongoose = require("mongoose");
async function connectMongodb() {
  mongoose
  .connect("mongodb://127.0.0.1:27017/app 1")
  .then(() => console.log("MongoDb connected successfully"))
  .catch((err) => console.log("MongoDb error", err));

};
module.exports = {
  connectMongodb
};
  