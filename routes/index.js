const express = require('express');
const router = express.Router();
const isLoggedIn = require('../middleware/isLoggedIn');
const userModel = require("../models/user_model");
const Product = require("../models/product_model");


router.get("/", (req, res) => {
    let error = req.flash("error");
    res.render('index', { error });
});

router.get("/shop", isLoggedIn, async (req, res) => {
    try {
        let success = req.flash("success");
        const products = await Product.find();
        res.render("shop", { products, success });
    } catch (err) {
        res.render("shop", { products: [], success: [] });
    }
});


router.get("/cart", isLoggedIn, async (req, res) => {
    try {
        const user = await userModel
            .findOne({ email: req.user.email })
            .populate("cart");

        res.render("cart", { cartItems: user.cart });

    } catch (err) {
        console.error(err);
        res.redirect("/shop");
    }
});


router.post("/addtocart/:productid", isLoggedIn, async (req, res) => {
    try {
        const user = await userModel.findOne({ email: req.user.email });

        if (!user) {
            req.flash("error", "User not found");
            return res.redirect("/shop");
        }

        if (!user.cart.includes(req.params.productid)) {
            user.cart.push(req.params.productid);
            await user.save();
        }

        req.flash("success", "Added to cart");
        res.redirect("/shop");

    } catch (err) {
        console.error(err);
        req.flash("error", "Something went wrong");
        res.redirect("/shop");
    }
});



module.exports = router;