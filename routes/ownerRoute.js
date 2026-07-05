const express = require('express');
const ownerModel = require('../models/owner_model');
const router = express.Router();

if (process.env.NODE_ENV === "development") {
  router.post("/create", async (req, res) => {
    let { fullname, email, password } = req.body;
    const user = await ownerModel.findOne({ email: email });

    if (user) {
      return res.status(500).send("owner already exist");
    }

    const owner = await ownerModel.create({
      fullname,
      email,
      password
    });

    res.status(201).json({
      success: true,
      message: "Owner create sucessfully",
      owner
    });
  });
}

// router.get("/login", (req, res) => {
//   res.render("owner-login");
// });

router.get("/admin", (req, res) => {
  let success = req.flash("success");
  res.render("createproducts", {success});
});

module.exports = router;