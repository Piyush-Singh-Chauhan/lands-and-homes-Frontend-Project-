import User from "../model/User.js";

export const saveUserDetails = async (req, res) => {
  try {
    console.log("user details");
    
    const { fullName, email, phone, city } = req.body;

    // validation
    if (!fullName || !phone || !city) {
      return res.status(400).json({
        success: false,
        error: "Full name, phone and city are required",
      });
    }

    // create user
    const user = new User({ fullName, email, phone, city });
    await user.save();

    return res.status(201).json({ success: true, user });
  } catch (err) {
    console.error("Save user error:", err);

    // handle duplicate phone error
    // if (err.code === 11000) {
    //   return res.status(400).json({
    //     success: false,
    //     error: "Phone number already exists",
    //   });
    // }

    // send actual error message
    return res.status(500).json({
      success: false,
      error: err.message || "Failed to save user details",
    });
  }
};
