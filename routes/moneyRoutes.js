const express = require("express");
const router = express.Router();
const Money = require("../models/Money");


// ADD ENTRY
router.post("/add", async (req, res) => {
  try {
    const {
      kosalaId,
      date,
      milkYield,
      amountPerLitre,
    } = req.body;


    const totalAmount =
      Number(milkYield) * Number(amountPerLitre);

    const money = await Money.create({
      kosalaId,
      date,
      milkYield,
      amountPerLitre,
      totalAmount,
    });

    res.json({
      success: true,
      money,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});


// GET ALL
router.get("/:kosalaId", async (req, res) => {
  try {
    const data = await Money.find({
      kosalaId: req.params.kosalaId,
    }).sort({ date: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;
