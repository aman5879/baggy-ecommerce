const userModel = require('../models/user_model');
const jwt = require('jsonwebtoken');

module.exports = async (req, res, next) => {
    res.locals.user = null;

    if (!req.cookies.token) {
        req.flash("error", "You need to login first");
        return res.redirect("/");
    } else {
        try {
            let decode = jwt.verify(req.cookies.token, process.env.JWT_KEY);
            let user = await userModel.findOne({ email: decode.email }).select("-password");

            res.locals.user = user;
            req.user = user;
            next();
        } catch (err) {
            res.locals.user = null;
            req.flash("error", "something went wrong");
            res.redirect("/");
        }
    }
}