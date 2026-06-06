const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const role = require("../middleware/roleMiddleware");

const { createStore, getAllStores, getStoreById, getOwnerStores} =require("../controllers/storeController");

router.post("/", auth, role("ADMIN"), createStore );

router.get("/", getAllStores );

router.get("/:id", getStoreById );

router.get("/owner/my-stores",auth,role("STORE_OWNER"), getOwnerStores );

module.exports = router;