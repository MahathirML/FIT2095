const admin = require("firebase-admin");
const db = admin.firestore();

// Function to increment Create counter
async function incrementCreateCount() {
    await db.collection('MahathirFIT2095').doc('crudOperations').set({
        createCount: admin.firestore.FieldValue.increment(1)
    }, { merge: true });
}

// Function to increment Retrieve counter
async function incrementRetrieveCount() {
    await db.collection('MahathirFIT2095').doc('crudOperations').set({
        retrieveCount: admin.firestore.FieldValue.increment(1)
    }, { merge: true });
}

// Function to increment Update counter
async function incrementUpdateCount() {
    await db.collection('MahathirFIT2095').doc('crudOperations').set({
        updateCount: admin.firestore.FieldValue.increment(1)
    }, { merge: true });
}

// Function to increment Delete counter
async function incrementDeleteCount() {
    await db.collection('MahathirFIT2095').doc('crudOperations').set({
        deleteCount: admin.firestore.FieldValue.increment(1)
    }, { merge: true });
}

// Function to get all the CRUD operation stats
async function getStats() {
    const docRef = db.collection('MahathirFIT2095').doc('crudOperations');
    const doc = await docRef.get();

    if (!doc.exists) {
        // If stats document doesn't exist, initialize it with zeros
        await docRef.set({
            createCount: 0,
            retrieveCount: 0,
            updateCount: 0,
            deleteCount: 0
        });
        return {
            createCount: 0,
            retrieveCount: 0,
            updateCount: 0,
            deleteCount: 0
        };
    }

    return doc.data();
}

module.exports = {
    incrementCreateCount,
    incrementRetrieveCount,
    incrementUpdateCount,
    incrementDeleteCount,
    getStats
};
