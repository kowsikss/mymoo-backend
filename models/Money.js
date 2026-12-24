const mongoose = require("mongoose");

const moneySchema = new mongoose.Schema(
  {
    kosalaId: {
      type: String,
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    milkYield: {
      type: Number,
      required: true,
    },

    amountPerLitre: {
      type: Number,
      required: true,
    },

    totalAmount: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Money", moneySchema);
