const express = require('express');
const router = express.Router();
const Person = require('./person');

// POST route to add a person
router.post('/signup', async (req, res) => {
    try {
        const data = req.body; // Person data from request

        // Create new Person document
        const newPerson = new Person(data);

        // Save to database
        const response = await newPerson.save();
        console.log('Data saved');

        res.status(200).json({
            message: 'Signup successful',
            data: response
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
