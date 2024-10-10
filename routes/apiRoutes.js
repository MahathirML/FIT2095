const express = require("express");
const apiController = require("../controllers/apiController");

const router = express.Router();

router.post("/drivers/add", apiController.addDriver);
router.get("/drivers", apiController.getDrivers);
router.delete("/drivers/delete", apiController.deleteDriver);
router.put("/drivers/update", apiController.updateDriver);

router.post("/packages/add", apiController.addPackage);        
router.get("/packages", apiController.getPackages);          
router.delete("/packages/delete/:packageId", apiController.deletePackage);
router.put("/packages/update", apiController.updatePackageDestination);

module.exports = router;