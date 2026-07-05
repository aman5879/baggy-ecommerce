const userModel = require('../models/user_model');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');


const registerUser = async (req, res) => {
    try {
        const { fullname, email, password } = req.body;

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            req.flash("error", "You already have an account. Please login.");
            return res.redirect("/");
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            fullname,
            email,
            password: hash
        });

        const token = generateToken(user);
        res.cookie("token", token);

        res.redirect("/shop");

    } catch (err) {
        req.flash("error", "Registration failed");
        res.redirect("/");
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) {
            req.flash("error", "Email or password incorrect");
            return res.redirect("/");
        }


        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            req.flash("error", "Email or password incorrect");
            return res.redirect("/");
        }

        const token = generateToken(user);
        res.cookie("token", token, {
            httpOnly: true
        });
        
        res.redirect("/shop");

    } catch (err) {
        req.flash("error", "Login failed");
        res.redirect("/");
    }
};

const logoutUser = async (req, res) => {
    res.clearCookie("token");
    res.redirect('/');
};


module.exports = { registerUser, loginUser, logoutUser };