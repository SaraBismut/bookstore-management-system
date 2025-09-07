const express = require('express');
const router = express.Router();
router.use(express.json());
const campaigns = require('../data/campaigns');

router.get('/', function(req, res) {
  res.send(campaigns);
});

router.get('/:campaignId', function(req, res){
    const campaign = campaigns.find((c) => c.id == req.params.campaignId);
    if (!campaign) 
        return res.status(404).send('Campaign not found');
    res.send(campaign);
});

router.post('/', function(req, res) {
    const { name, startDate, endDate, destination } = req.body;
    if (!name || !startDate || !endDate || !destination || startDate>new Date().getDate || endDate<startDate) {
        return res.status(400).send('All fields are required and must be correct');
    }
    const newcampaign = {}
    newcampaign.id = campaigns.length + 1; 
    newcampaign.name = req.body.name; 
    newcampaign.startDate = req.body.startDate; 
    newcampaign.endDate = req.body.endDate;
    newcampaign.destination = req.body.destination;
    campaigns.push(newcampaign);
    res.status(201).send(newcampaign);
});

router.put('/:campaignId', function(req, res) {
    const campaign = campaigns.find((c) => c.id == req.params.campaignId);
    if (!campaign) return res.status(404).send('Campaign not found');
    const { name, startDate, endDate, destination } = req.body;
    if (!name && !startDate && !endDate && !destination) {
        return res.status(400).send('At least one field must be provided for update');
    }
    Object.assign(campaign, req.body);
    res.send(campaign);
});

router.delete('/:campaignId', function(req, res) {
    const campaignIndex = campaigns.findIndex((d) => d.id == req.params.campaignId);
    if (campaignIndex == -1) 
        return res.status(404).send('Campaign not found');
    const deletedCampaign = campaigns.splice(campaignIndex, 1);
    res.send(deletedCampaign);
});

module.exports = router;