const express = require("express");
const router = express.Router();
const {
  getUsers,
  readUsers,
  updateUserById,
  readUserById,
  deleteByUserId,
} = require("../controller/userController");

router.get("/users", getUsers);
router.post("/users", readUsers);
router.put("/users/:id", updateUserById);
router.get("/users/:id", readUserById);
router.delete("/users/:id", deleteByUserId);

module.exports = router;
