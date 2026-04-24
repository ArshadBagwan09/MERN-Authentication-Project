const User = require("../models/User");
const bcrypt = require("bcryptjs");

// SIGNUP
exports.signup = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.json({ message: "All fields required" });
  }

  const userExist = await User.findOne({ email });
  if (userExist) {
    return res.json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    firstName,
    lastName,
    email,
    password: hashedPassword
  });

  await user.save();

  res.json({ message: "Signup Success" });
};

// SIGNIN
exports.signin = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.json({ message: "User not found" });
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return res.json({ message: "Wrong password" });
  }

  res.json({ message: "Login Success" });
};