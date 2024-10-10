const express = require("express");
const driverController = require("../controllers/driverController");

const router = express.Router();

router.get("/", driverController.getAllDrivers);
router.get("/add", driverController.showAddDriverForm);
router.post("/add", driverController.addDriver);
router.get("/by-department", driverController.showDepartmentForm);
router.post("/by-department", driverController.filterDriversByDepartment);
router.get("/delete", driverController.showDeleteDriverForm);
router.post("/delete", driverController.deleteDriverByPost);

module.exports = router;
