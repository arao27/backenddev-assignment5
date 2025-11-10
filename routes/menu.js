const express = require("express");
const router = express.Router();
const menuItems = require("../data/menuItems");
const { menuValidationRules, validateMenu } = require("../middleware/validator");

// GET all menu items
router.get("/", (req, res) => {
  res.status(200).json(menuItems);
});

// GET a menu item by ID
router.get("/:id", (req, res) => {
  const item = menuItems.find(m => m.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: "Menu item not found" });
  res.status(200).json(item);
});

// POST a new menu item
router.post("/", menuValidationRules, validateMenu, (req, res) => {
  const newItem = { id: Date.now(), ...req.body };
  menuItems.push(newItem);
  res.status(201).json(newItem);
});

// PUT update a menu item
router.put("/:id", menuValidationRules, validateMenu, (req, res) => {
  const index = menuItems.findIndex(m => m.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Menu item not found" });
  menuItems[index] = { id: menuItems[index].id, ...req.body };
  res.status(200).json(menuItems[index]);
});

// DELETE a menu item
router.delete("/:id", (req, res) => {
  const index = menuItems.findIndex(m => m.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Menu item not found" });
  menuItems.splice(index, 1);
  res.status(200).json({ message: "Menu item deleted" });
});

module.exports = router;