const express = require('express');
const router = express.Router();
router.use(express.json());
const {DonorModel, validDonor } = require('../models/donorsModel');

router.get('/', async(req, res)=>{
    try{
        const result= await DonorModel.find({})
        if (result.length === 0) 
           return res.status(404).send('No donors found');
        res.json(result);
    }
    catch (err) {
    console.error(err); 
    res.status(500).send('Internal Server Error');
    }
});

router.get('/:donorId', async(req, res) =>{
    try{
        const donor = await DonorModel.find({_id:req.params.donorId}).select(this.all);
        if (!donor) 
            return res.status(404).send('Donor not found');
        res.send(donor);
    }
    catch (err) {
        console.error(err); 
        res.status(500).send('Internal Server Error');
    }
});

router.post('/', async (req,res)=>{
    const validBody=validDonor(req.body);
    if(validBody.error)
        return res.status(400).json(validBody.error.details);
    const donor=new DonorModel(req.body);
    try {
        await donor.save();
        res.status(201).json(donor); 
    } 
    catch (err) {
        console.error(err); 
        res.status(500).send('Internal Server Error');
    }
});

router.put("/:donorId", async (req,res)=>{
    const validBody=validDonor(req.body);
    if(validBody.error)
        return res.status(400).json(validBody.error.details);
    try {
        const donor = await DonorModel.findByIdAndUpdate(req.params.donorId, req.body, { new: true, runValidators: true });
        if (!donor) 
            return res.status(404).send('Donor not found');
        res.json(donor);
    } 
    catch (err) {
        console.error(err); 
        res.status(500).send('Internal Server Error');
    }
});

router.delete("/:donorId",async (req,res)=>{
    try {
        const data = await DonorModel.findByIdAndDelete(req.params.donorId);
        if (!data)
            return res.status(404).send('Donor not found');
        res.json(data);
    } 
    catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

module.exports = router;