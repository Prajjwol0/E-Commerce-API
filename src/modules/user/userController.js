const User = require('./userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Register User:
exports.registerUser = async (req, res) => {
  try {
    const { username, phone, email, role, password } = req.body;

    // Validations:
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Username, email, and password are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exist" });

    // Hash the password:
    const hashedPassword = await bcrypt.hash(password, 8);

    // Create a new user:
    const newUser = new User({
      username,
      phone,
      email,
      password: hashedPassword,
      role: role || 'user'
    });

    await newUser.save();
    res.status(201).json({ message: "User registered", newUser });

  } catch (error) {
    res.status(500).json({ message: "Server Error: ", error: error.message });
  }
};

// Login User
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Email or Password incorrect" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Email or Password incorrect" });

    // If email and password are correct:
    // Create JWT:
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '4d' }
    );

    res.status(200).json({ message: `Login Successfully, Your role is: ${user.role}`, token });

  } catch (error) {
    res.status(500).json({ message: "Server Error: ", error: error.message });
  }
};

// GET USER PROFILE
exports.getProfile = async (req, res) => {
  try {
    // req.user is added by auth middleware
    const user = await User.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ user });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Logout User
exports.logoutUser = (req, res) => {
  res.status(200).json({ message: "Logged out successfully" });
};
