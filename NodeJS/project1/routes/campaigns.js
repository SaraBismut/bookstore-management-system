const express = require('express');
const router = express.Router();
router.use(express.json());
const { CampaignModel, validCampaign } = require('../models/campaignsModel');
const { FundraiserModel } = require('../models/fundraisersModel');
const { GroupModel } = require('../models/groupsModel');
const { DonationModel } = require('../models/donationsModel');

function isAuthorized(userId) {
    // לבדוק קוד משתמש במסד נתונים או במערכות חיצוניות
    //const authorizedUsers = ['user1', 'user2']; // רשימה לדוגמה של משתמשים מורשים
    const adminId=['328335294'];
    //const funraisersId=['4683','a57d'];
//    return adminId.includes(userId)||funraisersId.includes(userId)
    return adminId.includes(userId)
    //return authorizedUsers.includes(userId);
};

const checkAuthorization = (req, res, next) => {
    const userId = req.query.userId; // קוד המשתמש מתקבל כ-query parameter
    if (!isAuthorized(userId)) {
        return res.status(403).send('User not authorized');
    }
    next();
};

router.get('/fundraisers/:campainId', async (req,res) => {
    try{
    console.log(req.params.campainId);
    const groups = await GroupModel.find({campaignId: req.params.campainId})
    console.log(groups);
    const fundraisers = await FundraiserModel.find({ fundraiserGroup:{$in:groups.map(group => group._id)} })
    res.send(fundraisers)
    }
    catch (error) {
        console.error(err);
        res.status(500).send(error)
    }
});

router.get('/donations/:campainId', async (req,res) => {
    try{
    console.log(req.params.campainId);
    const groups = await GroupModel.find({campaignId: req.params.campainId})
    console.log(groups);
    const fundraisers = await FundraiserModel.find({ fundraiserGroup:{$in:groups.map(group => group._id)} })
    const donation=await DonationModel.find({fundraiserId:{$in:fundraisers.map(fundraiser => fundraiser._id)}})
    res.send(donation)
    }
    catch (error) {
        console.error(err);
        res.status(500).send(error)
    }
});

router.get('/', async(req, res)=>{
    try{
        const result= await CampaignModel.find({})
        if (result.length === 0) 
           return res.status(404).send('No campaigns found');
        res.json(result);
    }
    catch(err){
        console.error(err);
        res.status(500).send( 'Internal Server Error');
    }
});

router.get('/:campaignId', async(req, res) =>{
    try{
        const campaign = await CampaignModel.find({_id:req.params.campaignId}).select(this.all);
        if (!campaign) 
            return res.status(404).send('Campaign not found');
        res.send(campaign);
    }
    catch(err){
        console.log(err);
        res.status(500).send( 'Internal Server Error');
    }
});

router.post('/',checkAuthorization, async (req,res)=>{
    const validBody=validCampaign(req.body);
    if(validBody.error)
        return res.status(400).json(validBody.error.details);   
    try{
        const campaign=new CampaignModel(req.body);
        await campaign.save();
        res.status(201).json(campaign); 
    }
    catch(err){
        console.error(err); 
        res.status(500).send('Internal Server Error');
    }
});

router.put("/:campaignId",checkAuthorization, async (req,res)=>{
    const validBody=validCampaign(req.body);
    if(validBody.error)
        return res.status(400).json(validBody.error.details);
    try {
        const data = await CampaignModel.findByIdAndUpdate(req.params.campaignId, req.body, { new: true });
        if (!data) return res.status(404).send('Campaign not found');
        res.json(data);
    } 
    catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

router.delete("/:campaignId",async (req,res)=>{
    try {
        const data = await CampaignModel.findByIdAndDelete(req.params.campaignId);
        if (!data) return res.status(404).send('Campaign not found');
        res.json(data);
    } 
    catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

module.exports = router;