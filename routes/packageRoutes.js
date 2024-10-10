const express = require("express");
const packageController = require("../controllers/packageController");

const router = express.Router();

router.get("/", packageController.getAllPackages);
router.get("/add", packageController.showAddPackageForm);
router.post("/add", packageController.addPackage);
router.get("/delete", packageController.showDeletePackageForm);
router.post("/delete", packageController.deletePackageByPost);

module.exports = router;
