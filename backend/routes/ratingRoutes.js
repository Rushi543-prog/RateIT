const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const role = require("../middleware/roleMiddleware");

const { addRating, updateRating, deleteRating, getStoreRatings, getOwnerRatings } = require("../controllers/ratingController" );

router.post("/", auth, role("USER"), addRating);

router.put("/:id", auth, role("USER"), updateRating);

router.delete("/:id", auth, role("USER"), deleteRating);

router.get( "/store/:storeId", getStoreRatings);

router.get("/owner", auth, role("STORE_OWNER"), getOwnerRatings);

module.exports = router;