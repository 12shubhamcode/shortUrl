const User = require("../models/userSchema");
const { setUser } = require("../services/auth");

// 🧩 User signup
async function handleUserSignUp(req, res) {
  const { name, email, password } = req.body;

  try {
    await User.create({ name, email, password });
    return res.redirect("/login");
  } catch (error) {
    console.error("Signup error:", error);
    if (!res.headersSent) {
      return res.status(500).send("Signup failed. Please try again.");
    }
  }
}

// 🧩 User login
async function handleUserLogin(req, res) {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, password });

    // Case 1 — invalid credentials
    if (!user) {
      return res.render("login", { error: "Invalid Username or Password" });
    }

    // Case 2 — valid login
    const token = setUser({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
    });

    // Redirect after cookie
    return res.redirect("/");
  } catch (error) {
    console.error("Login error:", error);

    // Prevent double-send if headers already went out
    if (!res.headersSent) {
      return res.status(500).send("Login failed. Please try again.");
    }
  }
}

module.exports = { handleUserSignUp, handleUserLogin };
