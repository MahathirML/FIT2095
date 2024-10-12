const constants = require("../models/constants"); // Importing constants
const Package = require("../models/Package"); // Mongoose Package model
const Driver = require("../models/Driver"); // Mongoose Driver model
const path = require("path");
const {getStats} = require("./statsController")

// Importing stats functions from statsController.js
const statsController = require("./statsController");

module.exports = {
    addDriver: async function(req, res) {
        try {
            const newDriver = new Driver({
                driver_name: req.body.driver_name,
                driver_department: req.body.driver_department,
                driver_licence: req.body.driver_licence,
                driver_isActive: req.body.driver_isActive, // Convert to boolean
                assigned_packages: req.body.assigned_packages // Array of package IDs (optional)
            });

            // Save the driver to the database
            const savedDriver = await newDriver.save();

            // Increment the create count
            await statsController.incrementCreateCount();
            
            // Respond with JSON containing MongoDB ID and generated driver_id
            res.status(201).json({
                id: savedDriver._id,        // MongoDB ObjectId
                driver_id: savedDriver.driver_id // Custom driver_id
            });
        } catch (err) {
            res.status(500).json({ message: "Error adding driver", error: err });
        }
    },
  
    getDrivers: async function(req, res) {
        try {
            const drivers = await Driver.find().populate('assigned_packages');  // Populate package details if referenced

            // Increment the retrieve count
            await statsController.incrementRetrieveCount();

            res.status(200).json(drivers);  // Respond with the list of drivers in JSON format
        } catch (err) {
            res.status(500).json({ message: "Error fetching drivers", error: err });
        }
    },
  
    deleteDriver: async function(req, res) {
        try {
            const driverId = req.body._id;

            // Ensure that driverId is provided
            if (!driverId) {
                return res.status(400).json({ message: "Driver ID (_id) is required" });
            }

            // Delete the driver by ID and return the deletion result
            const result = await Driver.deleteOne({ _id: driverId });
            const packageResult = await Package.deleteMany({ driver_id: driverId });

            // Increment the delete count
            await statsController.incrementDeleteCount();

            // Respond with a JSON object containing the deletion result
            res.status(200).json({
                acknowledged: result.acknowledged,
                deletedCount: result.deletedCount + packageResult.deletedCount
            });
        } catch (err) {
            res.status(500).json({ message: "Error deleting driver", error: err });
        }
    },
  
    updateDriver: async function(req, res) {
        try {
            const driverId = req.body._id;  // Get the driver ID from the route parameters
            const driver_licence = req.body.driver_licence;
            const driver_department = req.body.driver_department;

            // Find the driver by ID and update the licence and department
            const updatedDriver = await Driver.findByIdAndUpdate(
                driverId,
                { driver_licence, driver_department },  // Update these fields
                { new: true, runValidators: true }  // Return the updated document and run validators
            );

            // Check if the driver exists
            if (!updatedDriver) {
                return res.status(404).json({ status: "Driver ID not found" });
            }

            // Increment the update count
            await statsController.incrementUpdateCount();

            // Return the updated driver details
            res.status(200).json({
                status: "Driver updated successfully",
            });
        } catch (err) {
            res.status(500).json({ message: "Error updating driver", error: err });
        }
    },

    addPackage: async function(req, res) {
        try {
            const { package_title, package_weight, package_destination, description, isAllocated, driver_id } = req.body;

            // Create a new Package instance
            const newPackage = new Package({
                package_title,
                package_weight,
                package_destination,
                description,
                isAllocated,
                driver_id
            });

            // Save the package to the database
            const savedPackage = await newPackage.save();

            // If the package is allocated to a driver, update the driver's assigned_packages array
            if (driver_id) {
                await Driver.findByIdAndUpdate(driver_id, {
                    $push: { assigned_packages: savedPackage._id }
                });
            }

            // Increment the create count
            await statsController.incrementCreateCount();

            // Respond with JSON containing MongoDB ID and generated package_id
            res.status(201).json({
                id: savedPackage._id,
                package_id: savedPackage.package_id
            });
        } catch (err) {
            res.status(500).json({ message: "Error adding package", error: err });
        }
    },

    // f. List All Packages
    getPackages: async function(req, res) {
        try {
            const packages = await Package.find().populate('driver_id');  // Populate driver details if referenced

            // Increment the retrieve count
            await statsController.incrementRetrieveCount();

            res.status(200).json(packages);  // Respond with the list of packages in JSON format
        } catch (err) {
            res.status(500).json({ message: "Error fetching packages", error: err });
        }
    },

    // g. Delete Package by ID
    deletePackage: async function(req, res) {
        try {
            const packageId = req.params.packageId;

            // Ensure that packageId is provided
            if (!packageId) {
                return res.status(400).json({ message: "Package ID is required" });
            }

            // Delete the package by ID
            const result = await Package.deleteOne({ _id: packageId });

            // Initialize driverResult with a default structure to handle cases where no drivers are updated
            let driverResult = { deletedCount: 0 };

            // If the package was deleted, then remove it from the assigned_packages array of the drivers
            if (result.deletedCount > 0) {
                driverResult = await Driver.updateMany(
                    { assigned_packages: packageId },
                    { $pull: { assigned_packages: packageId } }
                );
            }

            // Increment the delete count
            await statsController.incrementDeleteCount();

            // Respond with JSON containing the deletion result
            res.status(200).json({
                acknowledged: result.acknowledged,
                deletedCount: (result.deletedCount || 0) + (driverResult.deletedCount || 0)
            });
        } catch (err) {
            res.status(500).json({ message: "Error deleting package", error: err });
        }
    },

    // h. Update Package Destination by ID
    updatePackageDestination: async function(req, res) {
        try {
            const { _id, package_destination } = req.body;  // Get package ID and new destination from request body

            // Find the package by ID and update the destination
            const updatedPackage = await Package.findByIdAndUpdate(
                _id,
                { package_destination },  // Update the destination
                { new: true, runValidators: true }  // Return the updated document and run validators
            );

            // Check if the package exists
            if (!updatedPackage) {
                return res.status(404).json({ status: "Package ID not found" });
            }

            // Increment the update count
            await statsController.incrementUpdateCount();

            // Return the updated package details
            res.status(200).json({
                status: "Package updated successfully"
            });
        } catch (err) {
            res.status(500).json({ message: "Error updating package", error: err });
        }
    },
    getStats: async function(req, res) {
        try {
            const stats = await getStats();  // Fetch stats asynchronously
            
            // Respond with the stats data as JSON
            res.status(200).json({ stats });
        } catch (err) {
            console.error("Error fetching stats:", err);
            res.status(500).json({ message: "Error fetching stats", error: err });
        }
    },
    getPackagesByDriverId: async function (req, res) {
        try {
          const driverId = req.params.driverId;
          const packages = await Package.find({ driver_id: driverId });
          res.status(200).json(packages);
        } catch (err) {
          res.status(500).json({ message: 'Error fetching packages', error: err });
        }
      },

    getDriverByPackageId: async function (req, res) {
        try {
          const driverId = req.params.driverId;
          const driver = await Driver.findById(driverId);
          if (!driver) {
            return res.status(404).json({ message: 'Driver not found' });
          }
          res.status(200).json(driver);
        } catch (err) {
          res.status(500).json({ message: 'Error fetching driver details', error: err });
        }
      }
           
};
