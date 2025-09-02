// backend/middleware/authMiddleware.js

const admin = require("firebase-admin");
const User = require("../models/User");

// This function is now correct.
exports.protect = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decodedToken = await admin.auth().verifyIdToken(token);
      req.user = decodedToken; // Attaches Firebase user { uid, email, ... }
      next();
    } catch (error) {
      console.error("Error while verifying token:", error);
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, no token" });
  }
};

// Middleware for role-based authorization - UPDATED
exports.authorize = (...roles) => {
  return async (req, res, next) => {
    // Find the user in MongoDB using the UID from the token
    const mongoUser = await User.findOne({ firebaseUid: req.user.uid });

    if (!mongoUser || !roles.includes(mongoUser.role)) {
      return res.status(403).json({
        message: `User role '${mongoUser?.role}' is not authorized to access this route`,
      });
    }
    next();
  };
};
