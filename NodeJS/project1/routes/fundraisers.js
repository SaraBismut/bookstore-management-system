const express = require('express');
const router = express.Router();
router.use(express.json());
const { FundraiserModel, validFundraiser } = require('../models/fundraisersModel');

function isAuthorized(userId) {
    // לבדוק קוד משתמש במסד נתונים או במערכות חיצוניות
    //const authorizedUsers = ['user1', 'user2']; // רשימה לדוגמה של משתמשים מורשים
    const adminId=['328335294'];
    const funraisersId=['4683','a57d'];
    return adminId.includes(userId)||funraisersId.includes(userId)
    //return adminId.includes(userId)
    //return authorizedUsers.includes(userId);
};

const checkAuthorization = (req, res, next) => {
    const userId = req.query.userId; // קוד המשתמש מתקבל כ-query parameter
    if (!isAuthorized(userId)) {
        return res.status(403).send('User not authorized');
    }
    next();
};

router.get('/', async(req, res)=>{
    try{
        const result= await FundraiserModel.find({})
        if (result.length === 0) 
           return res.status(404).send('No fundraisers found');
        res.json(result);
    }
    catch(err){
        res.status(500).send( 'Internal Server Error');
        console.error(err);
    }
});

router.get('/:fundraiserId', async(req, res) =>{
    try{
        const fundraiser = await FundraiserModel.find({_id:req.params.fundraiserId}).select(this.all);
        if (!fundraiser) 
            return res.status(404).send('Fundraiser not found');
        res.send(fundraiser);
    }
    catch(err){
        res.status(500).send( 'Internal Server Error');
        console.error(err);
    }
});

router.post('/',checkAuthorization, async (req,res)=>{
    let validBody=validFundraiser(req.body);
    if(validBody.error)
        return res.status(400).json(validBody.error.details);
    let fundraiser=new FundraiserModel(req.body);
    try {
        await fundraiser.save();
        res.status(201).json(fundraiser);
    } 
    catch (err) {
        res.status(500).send('Internal Server Error');
        console.error(err);
    }
});

router.put("/:fundraiserId",checkAuthorization, async (req,res)=>{
    let validBody=validFundraiser(req.body);
    if(validBody.error)
        return res.status(400).json(validBody.error.details);
    try {
        const updatedFundraiser = await FundraiserModel.findByIdAndUpdate(req.params.fundraiserId,req.body,{ new: true, runValidators: true });
        if (!updatedFundraiser) 
            return res.status(404).send('Fundraiser not found');
        res.json(updatedFundraiser);
    } catch (err) {
        res.status(500).send('Error updating fundraiser: ' + err.message);
        console.error(err);
    }
});

router.delete("/:fundraiserId",async (req,res)=>{
    try {
        const deletedFundraiser = await FundraiserModel.findByIdAndDelete(req.params.fundraiserId);
        if (!deletedFundraiser) 
            return res.status(404).send('Fundraiser not found');
        res.json(deletedFundraiser);
    } catch (err) {
        res.status(500).send('Error deleting fundraiser: ' + err.message);
        console.error(err);
    }
});

module.exports = router;