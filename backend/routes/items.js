const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

//post , add items

router.post("/", async (req, res) => {
  try {
    const item = new Item(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

//get items

router.get("/", async (req, res) => {
  const { q, status, page, limit } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (q)
    filter.$or = [
      { name: new RegExp(q, "i") },
      { description: new RegExp(q, "i") },
      { location: new RegExp(q, "i") },
    ];
  const items = await Item.find(filter).sort({ createdAt: -1 });
  res.json(items);
});

//put item by id - update

router.put("/:id", async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(item);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// DELETE item by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ error: "Item not found" });
    res.json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
