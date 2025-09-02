const User = require("../models/User");

// @desc    Register or sync user from Firebase to MongoDB
// @route   POST /api/users/sync
// @access  Private
exports.syncUser = async (req, res) => {
  // req.user now contains the decoded token from the protect middleware
  const { uid, email } = req.user;

  try {
    // Check if the user already exists in our database
    let user = await User.findOne({ firebaseUid: uid });

    // If user does not exist, create a new one
    if (!user) {
      console.log(`User with UID ${uid} not found. Creating new user...`);
      user = new User({
        firebaseUid: uid,
        email: email,
        role: "user", // Assign a default role
      });
      await user.save();
      console.log("New user successfully created in MongoDB.");
    }

    // Return the user from our database (which includes the role)
    res.status(200).json({
      _id: user._id,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error("Server error during user sync:", error);
    res.status(500).json({ message: "Server error during user sync" });
  }
};
