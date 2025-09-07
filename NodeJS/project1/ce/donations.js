const express = require('express');
const router = express.Router();
router.use(express.json());
const donations = require('../data/donations');

router.get('/', function(req, res) {
    res.send(donations);
});

router.get('/donor/:donorId', function(req, res) {
    try {
        const donationsByDonor = donations.filter((d) => d.donorId == req.params.donorId);
        if (donationsByDonor.length == 0) {
            return res.status(404).send('No donations found for this donor.');
        }
        res.send(donationsByDonor);
    } catch (error) {
        res.status(500).send('An error occurred while fetching donations.');
    }
});

router.get('/fundraiser/:fundraiserId', function(req, res) {
    try {
        const donationsByFundraiser = donations.filter((d) => d.fundraiserId == req.params.fundraiserId);
        if (donationsByFundraiser.length == 0) {
            return res.status(404).send('No donations found for this fundraiser.');
        }
        res.send(donationsByFundraiser);
    } catch (error) {
        res.status(500).send('An error occurred while fetching donations.');
    }
});

router.get('/:r1/:r2', function(req, res) {
    try {
        const r1 = parseFloat(req.params.r1);
        const r2 = parseFloat(req.params.r2);
        if (isNaN(r1) || isNaN(r2)) {
            return res.status(400).send('Both r1 and r2 should be valid numbers.');
        }
        const donationsInRange = donations.filter((d) => d.sum >= r1 && d.sum <= r2);
        if (donationsInRange.length == 0) {
            return res.status(404).send('No donations found in this range.');
        }
        res.send(donationsInRange);
    } catch (error) {
        res.status(500).send('An error occurred while fetching donations.');
    }
});

router.get('/max', function(req, res) {
    try {
        if (donations.length === 0) {
            return res.status(404).send('No donations found.');
        }
        const maxDonation = donations.reduce((max, d) => (d.sum > max.sum ? d : max));
        res.send(maxDonation);
    } catch (error) {
        res.status(500).send('An error occurred while fetching the maximum donation.');
    }
});

router.get('/min', function(req, res) {
    try {
        if (donations.length === 0) {
            return res.status(404).send('No donations found.');
        }
        const minDonation = donations.reduce((min, d) => (d.sum < min.sum ? d : min));
        res.send(minDonation);
    } catch (error) {
        res.status(500).send('An error occurred while fetching the minimum donation.');
    }
});

router.post('/', function(req, res) {
    try {
        if (!req.body.donorId || !req.body.sum || req.body.sum<=0) {
            return res.status(400).send('donorId and sum are required correct fields.');
        }
        const newDonation = {
            id: donations.length + 1,
            donorId: req.body.donorId,
            sum: req.body.sum
        };
        donations.push(newDonation);
        res.status(201).send(newDonation); // Return the newly created donation
    } catch (error) {
        res.status(500).send('An error occurred while creating the donation.');
    }
});

router.put('/:donationId', function(req, res) {
    try {
        const donation = donations.find((d) => d.id == req.params.donationId);
        if (!donation) return res.status(404).send('Donation not found.');
        Object.assign(donation, req.body);
        res.send(donation);
    } catch (error) {
        res.status(500).send('An error occurred while updating the donation.');
    }
});

router.delete('/:donationId', function(req, res) {
    try {
        const donationIndex = donations.findIndex((d) => d.id == req.params.donationId);
        if (donationIndex == -1) return res.status(404).send('Donation not found.');
        donations.splice(donationIndex, 1);
        res.send({ message: 'Donation deleted successfully.'});
    } catch (error) {
        res.status(500).send('An error occurred while deleting the donation.');
    }
});

module.exports = router;