const mongoose = require('mongoose');

const ownerSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  password: String,
  products: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  picture: String,
  gstin: String
});

module.exports = mongoose.model('Owner', ownerSchema);
