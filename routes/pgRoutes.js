const express = require("express");

const router = express.Router();

const { addPG ,getAllPGs,searchPGs,filterPGs,getSinglePG,updatePG,deletePG,getOwnerPGs} = require("../controllers/pgController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const upload = require("../middleware/uploadMiddleware");
router.post(
  "/add",
  authMiddleware,
  authorizeRoles("owner"),
  upload.array("images", 5), // Allow up to 5 image uploads

  addPG
);
router.get("/", getAllPGs);
router.get("/search",searchPGs)
router.get("/filter", filterPGs);
router.get(
  "/my-pgs",
  authMiddleware,
  authorizeRoles("owner"),
  getOwnerPGs
);
router.get("/:id", getSinglePG);
router.put("/:id", authMiddleware, updatePG);
router.delete("/:id",authMiddleware,authorizeRoles("owner"), deletePG);
module.exports = router;