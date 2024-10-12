const mongoose = require('mongoose');

// Define the driver schema
const driverSchema = new mongoose.Schema({
    driver_id: {
        type: String,
        required: true,
        unique: true,
        default: function() {
            // Two random digits
            const randomDigits = Math.floor(Math.random() * 90) + 10;

            const firstTwoIdDigits = "33";

            // Three random uppercase letters
            const randomLetters = String.fromCharCode(
                65 + Math.floor(Math.random() * 26),
                65 + Math.floor(Math.random() * 26),
                65 + Math.floor(Math.random() * 26)
            );

            return `D${randomDigits}-${firstTwoIdDigits}-${randomLetters}`;
        }
    },
    driver_name: {
        type: String,
        required: [true, 'Driver name is required'],
        minlength: [3, 'Driver name must be at least 3 characters long'],
        maxlength: [20, 'Driver name must be at most 20 characters long'],
    },
    driver_department: {
        type: String,
        required: [true, 'Driver department is required'],
    },
    driver_licence: {
        type: String,
        required: [true, 'Driver license is required'],
        minlength: [5, 'Driver license must be exactly 5 characters long'],
        maxlength: [5, 'Driver license must be exactly 5 characters long'],
        match: [/^[A-Za-z0-9]+$/, 'Package destination must contain only alphanumeric characters']
    },
    driver_isActive: {
        type: Boolean,
    },
    driver_createdAt: {
        type: Date,
        default: Date.now
    },
    assigned_packages: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Package',
        required: false
    }]
    
});

// Create and export the Driver model
module.exports = mongoose.model('Driver', driverSchema);
