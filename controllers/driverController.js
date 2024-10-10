const constants = require("../models/constants");
const Driver = require("../models/Driver"); // Assuming Driver is your Mongoose model
const Package = require("../models/Package");
const path = require("path");
const statsController = require("./statsController"); // Importing stats functions from statsController.js

module.exports = {
  getDriverCount: async function () {
    try {
      const driverCount = await Driver.countDocuments(); // Count the number of documents in the Driver collection
      await statsController.incrementRetrieveCount(); // Increment retrieve count
      return driverCount;
    } catch (error) {
      console.error("Error counting drivers:", error);
    }
  },

  getAllDrivers: async function (req, res) {
    try {
      const driversDatabase = await Driver.find(); // Fetch all drivers from the database
      await statsController.incrementRetrieveCount(); // Increment retrieve count
      res.render(path.join(constants.VIEWS_PATH, "driverViews/drivers.html"), { db: driversDatabase });
    } catch (error) {
      console.error("Error fetching drivers:", error);
      res.redirect(constants.URL_PREFIX + "/error");
    }
  },

  showAddDriverForm: function (req, res) {
    res.sendFile(path.join(constants.VIEWS_PATH, "driverViews/add_driver.html"));
  },

  addDriver: async function (req, res) {
    const { driver_name, driver_department, driver_licence, driver_isActive } = req.body;

    // Validation for missing fields
    if (!driver_name || !driver_department || !driver_licence || driver_isActive === undefined) {
      return res.redirect(constants.URL_PREFIX + "/invalid_data");
    }

    // Validation for driver_name
    if (driver_name.length < 3 || driver_name.length > 20 || !/^[A-Za-z\s]+$/.test(driver_name)) {
      console.log("Name issue");
      return res.redirect(constants.URL_PREFIX + "/invalid_data");
    }

    // Validation for driver_licence
    if (driver_licence.length !== 5 || !/^[A-Za-z0-9]+$/.test(driver_licence)) {
      console.log("Licence issue");
      return res.redirect(constants.URL_PREFIX + "/invalid_data");
    }

    const driverIsActive = driver_isActive === "true";

    try {
      // Create and save new driver in MongoDB
      const newDriver = new Driver({
        driver_name,
        driver_department,
        driver_licence,
        driver_isActive: driverIsActive
      });

      await newDriver.save();
      await statsController.incrementCreateCount(); // Increment create count
      res.redirect(constants.URL_PREFIX + "/drivers");
    } catch (error) {
      console.error("Error adding driver:", error);
      res.redirect(constants.URL_PREFIX + "/error");
    }
  },

  showDepartmentForm: function (req, res) {
    res.sendFile(path.join(constants.VIEWS_PATH, "driverViews/choose_dept.html"));
  },

  filterDriversByDepartment: async function (req, res) {
    const { driver_department } = req.body;

    if (!driver_department) {
      return res.redirect(constants.URL_PREFIX + "/invalid_data");
    }

    try {
      const filteredDrivers = await Driver.find({ driver_department });
      await statsController.incrementRetrieveCount(); // Increment retrieve count
      res.render(path.join(constants.VIEWS_PATH, "driverViews/dept_drivers.html"), {
        department: driver_department,
        db: filteredDrivers
      });
    } catch (error) {
      console.error("Error filtering drivers:", error);
      res.redirect(constants.URL_PREFIX + "/error");
    }
  },

  showDeleteDriverForm: function (req, res) {
    res.sendFile(path.join(constants.VIEWS_PATH, "driverViews/delete_driver.html"));
  },

  deleteDriverByPost: async function (req, res) {
    const { driver_id } = req.body;

    if (!driver_id) {
      return res.redirect(constants.URL_PREFIX + "/invalid_data");
    }

    try {
      const result = await Driver.findOneAndDelete({ _id: driver_id });
      const packageResult = await Package.deleteMany({ driver_id: driver_id });
      await statsController.incrementDeleteCount(); // Increment delete count
      
      if (result) {
        res.redirect(constants.URL_PREFIX + "/drivers");
      } else {
        res.redirect(constants.URL_PREFIX + "/invalid_data");
      }
    } catch (error) {
      console.error("Error deleting driver:", error);
      res.redirect(constants.URL_PREFIX + "/error");
    }
  }
};
