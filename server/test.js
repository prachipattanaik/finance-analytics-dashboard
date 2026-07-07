import mongoose from "mongoose";

mongoose.connect(
  "mongodb+srv://prachp:2407@cluster0.wxquooj.mongodb.net/finance?retryWrites=true&w=majority&appName=Cluster0"
)
.then(() => {
  console.log("Connected!");
  process.exit(0);
})
.catch(err => {
  console.log(err);
  process.exit(1);
});