const express = require('express');
const router = express.Router();
router.use(express.json());
const donors = require('../data/donors');

router.get('/', function(req, res) {
    res.send(donors);
});

router.get('/:donorId', function(req, res) {
    try {
        const donor = donors.find(d => d.id == req.params.donorId);
        if (!donor) {
            throw new Error('Donor not found');
        }
        res.send(donor);
    } catch (error) {
        res.status(404).send(error.message);
    }
});

router.post('/', function(req, res) {
    try {
        if (!req.body.name || !req.body.telephone) {
            throw new Error('Name and telephone are required');
        }
        const newDonor = {
            id: donors.length + 1,
            name: req.body.name,
            telephone: req.body.telephone,
        };   
        donors.push(newDonor);
        res.status(201).send(newDonor);
    } catch (error) {
        res.status(400).send(error.message);
    }
});

router.put('/:donorId', function(req, res) {
    try {
        const donor = donors.find(d => d.id == req.params.donorId);
        if (!donor) {
            throw new Error('Donor not found');
        }
        Object.assign(donor, req.body);
        res.send(donor);
    } catch (error) {
        res.status(404).send(error.message);
    }
});

router.delete('/:donorId', function(req, res) {
    try {
        const donorIndex = donors.findIndex(d => d.id == req.params.donorId);
        if (donorIndex === -1) {
            throw new Error('Donor not found');
        }
        donors.splice(donorIndex, 1);
        res.send({ message: 'Donor deleted successfully.' });
    } catch (error) {
        res.status(404).send(error.message);
    }
});

module.exports = router;
