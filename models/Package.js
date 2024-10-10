const mongoose = require('mongoose');

// Define the package schema
const packageSchema = new mongoose.Schema({
    package_id: {
        type: String,
        required: true,
        unique: true,
        default: function() {
            // Two random uppercase characters
            const randomChars = String.fromCharCode(
                65 + Math.floor(Math.random() * 26),
                65 + Math.floor(Math.random() * 26)
            );
            const initials = "ML";
            // Three random digits
            const randomDigits = Math.floor(100 + Math.random() * 900);

            return `P${randomChars}-${initials}-${randomDigits}`;
        }
    },
    package_title: {
        type: String,
        required: [true, 'Package title is required'],
        minlength: [3, 'Package title must be at least 3 characters long'],
        maxlength: [15, 'Package title must not exceed 15 characters'],
    },
    package_weight: {
        type: Number,
        required: [true, 'Package weight is required'],
        min: [0, 'Package weight must be greater than 0'],
        validate: {
            validator: function(v) {
                return v > 0; // Package weight must be positive
            },
            message: 'Package weight must be a positive number'
        }
    },
    package_destination: {
        type: String,
        required: [true, 'Package destination is required'],
        minlength: [5, 'Package destination must be at least 5 characters long'],
        maxlength: [15, 'Package destination must not exceed 15 characters'],
    },
    description: {
        type: String,
        required: false,
        maxlength: [30, 'Description must not exceed 30 characters']
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    isAllocated: {
        type: Boolean,
        default: false
    },
    driver_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Driver',
        default: null
    }
});

// Create and export the Package model
module.exports = mongoose.model('Package', packageSchema);
