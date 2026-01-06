
const express = require("express");
const router = express.Router();

const upload = require("../middleware/multer");
const scan = require("../middleware/fileScan");
const controller = require("../controllers/uploadController");

router.post("/", upload.single("file"), scan, controller.uploadFile);
router.get("/history", controller.history);
router.delete("/:public_id", controller.deleteFile);

module.exports = router;

