// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema(
//   {
//     fullName: { type: String, required: true },
//     email: { type: String },
//     phone: { type: String, required: true, unique: true },
//     city: { type: String, required: true },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("User", userSchema);



import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String },
    phone: { type: String, required: true }, 
    city: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
