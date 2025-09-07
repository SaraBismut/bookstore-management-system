//const express = require('express');
//const router = express.Router();
//router.use(express.json());
//const { DonationModel, validDonation } = require('../models/donationsModel');
//const { type } = require('os');

//router.get('/', async(req, res)=>{
//    if(req.query.type==null){
//        try{
//            const result= await DonationModel.find({})
//            if (result.length === 0) 
//               return res.status(404).send('No donations found');
//            res.json(result);
//        }
//        catch(err){
//            console.error(err);
//            res.status(500).send( 'Internal Server Error');
//        }
//    }
//
//})

//router.get('/:donationId', async(req, res) =>{
//    try {
//        const donation = await DonationModel.findById(req.params.donationId);
//        if (!donation) 
//            return res.status(404).send('Donation not found');
//        res.send(donation);
//    } 
//    catch (err) {
//        console.error(err);
//        res.status(500).send('Internal Server Error');
//    }
//});

//// בקשה עבור תרומה מינימלית
//router.get('/', async (req, res) => {
//    const type = req.query.type;
//
//    if (type === 'minimum') {
//        try {
//            const result = await DonationModel.aggregate([
//                { $group: { _id: null, minDonation: { $min: "$sum" } } }
//            ]);
//
//            if (result.length === 0) {
//                return res.status(404).json({ error: 'No donations found' });
//            }
//
//            // לקבל את הסכום המינימלי
//            const minDonation = result[0].minDonation;
//
//            // למצוא את התרומה עם הסכום המינימלי
//            const donationWithMinSum = await DonationModel.findOne({ sum: minDonation });
//
//            if (!donationWithMinSum) {
//                return res.status(404).json({ error: 'No donation found with minimum sum' });
//            }
//
//            return res.json(donationWithMinSum);
//        } catch (err) {
//            console.error(err);
//            return res.status(500).json({ error: 'Internal Server Error' });
//        }
//    }
//
//    // כאן תוכל להוסיף לוגיקה עבור סוגים אחרים
//    if(type === 'maximum'){
//        console.log("maximum");
//        try {
//            const result = await DonationModel.aggregate([
//                { $group: { _id: null, maxDonation: { $max: "$sum" } } }
//            ]);
//            console.log(result,result[0].maxDonation);
//            if (result.length === 0) {
//                return res.status(404).send('No donations found');
//            }
//    
//            res.json({ maxDonation: result[0].maxDonation });
//        } catch (err) {
//            console.error(err);
//            res.status(500).send('Internal Server Error');
//        }
//    }
//});

//// החזרת התרומה המינימלית
//router.get('/minimum-donation', async (req, res) => {
//    try {
//        const result = await DonationModel.aggregate([
//            { $group: { _id: null, minDonation: { $min: "$sum" } } }
//        ]);
//
//        if (result.length === 0) {
//            return res.status(404).send('No donations found');
//        }
//
//        res.json({ minDonation: result[0].minDonation });
//    } 
//    catch (err) {
//        console.error(err);
//        res.status(500).send('Internal Server Error');
//    }
//});

//// החזרת התרומה המקסימלית
//router.get('/max', async (req, res) => {
//    try {
//        const result = await DonationModel.aggregate([
//            { $group: { _id: null, maxDonation: { $max: "$sum" } } }
//        ]);
//
//        if (result.length === 0) {
//            return res.status(404).send('No donations found');
//        }
//
//        res.json({ maxDonation: result[0].maxDonation });
//    } catch (err) {
//        console.error(err);
//        res.status(500).send('Internal Server Error');
//    }
//});

//// קבלת תרומות של תורם מסויים
//router.get('/donor/:donorId', async (req, res) => {
//    const { donorId } = req.params;
//    try {
//        const donations = await DonationModel.find({ donorId:mongoose.Types.ObjectId(donorId) });
//        if (donations.length === 0) {
//            return res.status(404).send('No donations found for this donor');
//        }
//        res.json(donations);
//    } 
//    catch(err) {
//        console.error(err);
//        res.status(500).send('Internal Server Error');
//    }
//});

//// קבלת תרומות של מגייס כספים מסויים
//router.get('/fundraiser/:fundraiserId', async (req, res) => {
//    const { fundraiserId } = req.params;
//
//    try {
//        const donations = await DonationModel.find({ fundraiserId: mongoose.Types.ObjectId(fundraiserId) });
//
//        if (donations.length === 0) {
//            return res.status(404).send('No donations found for this fundraiser');
//        }
//
//        res.json(donations);
//    } catch (err) {
//        console.error(err);
//        res.status(500).send('Internal Server Error');
//    }
//});

//router.post('/', async (req,res)=>{
//    const validBody = validDonation(req.body);
//    if (validBody.error)
//        return res.status(400).json(validBody.error.details);
//    try {
//        const donation = new DonationModel(req.body);
//        await donation.save();
//        res.status(201).json(donation);
//    }
//     catch (err) {
//        console.error(err);
//        res.status(500).send('Internal Server Error');
//    }
//})

//router.put("/:donatinId", async (req,res)=>{
//    const validBody = validDonation(req.body);
//    if (validBody.error)
//        return res.status(400).json(validBody.error.details);
//    try {
//        const data = await DonationModel.findByIdAndUpdate(req.params.donatinId, req.body, { new: true });
//        if (!data) 
//            return res.status(404).send('Donation not found');
//        res.json(data);
//    } 
//    catch (err) {
//        console.error(err);
//        res.status(500).send('Internal Server Error');
//    }
//})

//router.delete("/:donatinId",async (req,res)=>{
//    try {
//        const data = await DonationModel.findByIdAndDelete(req.params.donatinId);
//        if (!data)
//            return res.status(404).send('Donation not found');
//        res.json(data);
//    } 
//    catch (err) {
//        console.error(err);
//        res.status(500).send('Internal Server Error');
//    }
//})
//
//module.exports = router;

//const express = require('express');
//const router = express.Router();
//router.use(express.json());
//const { DonationModel } = require('../models/donationsModel');
//
//// בקשה עבור תרומות
//router.get('/', async (req, res) => {
//    const type = req.query.type;
//    console.log(type);
//    if (!type) {
//        try {
//            const result = await DonationModel.find({});
//            if (result.length === 0) return res.status(404).send('No donations found');
//            return res.json(result);
//        } catch (err) {
//            console.error(err);
//            return res.status(500).send('Internal Server Error');
//        }
//    }
//
//    // בקשה עבור תרומה מינימלית
//    if (type === 'minimum') {
//            try {
//            const result = await DonationModel.find().sort({ sum: 1 }).limit(1);
//            
//            if (result.length === 0) {
//                return res.status(404).json({ error: 'No donations found' });
//            }
//
//            return res.json(result[0]); // החזרת כל פרטי התרומה המינימלית
//        } catch (err) {
//            console.error(err);
//            return res.status(500).json({ error: 'Internal Server Error' });
//        }
//    }
//
//    if (type === 'maximum') {
//        try {
//            const result = await DonationModel.find().sort({ sum: -1 }).limit(1);
//
//            if (result.length === 0) {
//                return res.status(404).json({ error: 'No donations found' });
//            }
//
//            return res.json(result[0]); // החזרת כל פרטי התרומה המקסימלית
//        } catch (err) {
//            console.error(err);
//            return res.status(500).json({ error: 'Internal Server Error' });
//        }
//    }
//
//
//    // כאן תוכל להוסיף לוגיקה עבור סוגים אחרים
//    return res.status(400).send('Invalid query parameter type');
//});

//// בקשה עבור תרומה ספציפית
//router.get('/:donationId', async (req, res) => {
//    try {
//        const donation = await DonationModel.findById(req.params.donationId);
//        if (!donation) return res.status(404).send('Donation not found');
//        return res.send(donation);
//    } catch (err) {
//        console.error(err);
//        return res.status(500).send('Internal Server Error');
//    }
//});

// קבלת תרומות של תורם מסויים
//router.get('/:donorId', async (req, res) => {
//    const type=req.query.type;
//    if(type==='get_donations_of_donor'){
//        const { donorId } = req.params;
//        try {
//            const donations = await DonationModel.find({ donorId:mongoose.Types.ObjectId(donorId) });
//            if (donations.length === 0) {
//                return res.status(404).send('No donations found for this donor');
//            }
//            res.json(donations);
//        } 
//        catch(err) {
//            console.error(err);
//            res.status(500).send('Internal Server Error');
//        }
//    }
//
//});
//const mongoose = require('mongoose'); // ודא שאתה מייבא את mongoose

const express = require('express');
const router = express.Router();
router.use(express.json());
const mongoose = require('mongoose');
const { DonationModel, validDonation } = require('../models/donationsModel');

router.get('/donor/:donorId', async (req, res) => {

        const { donorId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(donorId)) {
            return res.status(400).json({ error: 'Invalid donorId format' });
        }

        try {   
            d=new mongoose.Types.ObjectId(donorId);
      
            const donations = await DonationModel.find({donorId: d});

            if (donations.length === 0) {
                return res.status(404).json({ error: 'No donations found for this donor' });
            }
            return res.status(200).json(donations);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    }
    // else {
    //    return res.status(400).json({ error: 'Invalid query type' });
    //}
//}
);


// קבלת תרומות של מגייס כספים מסויים
router.get('/fundraiser/:fundraiserId', async (req, res) => {
    const { fundraiserId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(fundraiserId)) {
        return res.status(400).json({ error: 'Invalid donorId format' });
    }

    try {
        f=new mongoose.Types.ObjectId(fundraiserId); 
     
        const donations = await DonationModel.find({ fundraiserId: f });

        if (donations.length === 0) {
            return res.status(404).send('No donations found for this fundraiser');
        }

        res.json(donations);
    } catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

router.get('/max', async (req, res) => {
    try {
        const result = await DonationModel.find().sort({ sum: -1 }).limit(1);

        if (result.length === 0) {
            return res.status(404).json({ error: 'No donations found' });
        }

        return res.json(result[0]); // החזרת כל פרטי התרומה המקסימלית
    } 
    catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.get('/min', async (req, res) => {
    try {
        const result = await DonationModel.find().sort({ sum: 1 }).limit(1);

        if (result.length === 0) {
            return res.status(404).json({ error: 'No donations found' });
        }

        return res.json(result[0]); // החזרת כל פרטי התרומה המקסימלית
    } 
    catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.get('/', async(req, res)=>{
    if(req.query.type==null){
        try{
            const result= await DonationModel.find({})
            if (result.length === 0) 
               return res.status(404).send('No donations found');
            res.json(result);
        }
        catch(err){
            console.error(err);
            res.status(500).send( 'Internal Server Error');
        }
    }

});

router.get('/getById/:donationId', async(req, res) =>{
    try {
        const donation = await DonationModel.findById(req.params.donationId);
        if (!donation) 
            return res.status(404).send('Donation not found');
        res.send(donation);
    } 
    catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

router.post('/', async (req,res)=>{
    const validBody = validDonation(req.body);
    if (validBody.error)
        return res.status(400).json(validBody.error.details);
    try {
        const donation = new DonationModel(req.body);
        await donation.save();
        res.status(201).json(donation);
    }
     catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

router.put("/:donatinId", async (req,res)=>{
    const validBody = validDonation(req.body);
    if (validBody.error)
        return res.status(400).json(validBody.error.details);
    try {
        const data = await DonationModel.findByIdAndUpdate(req.params.donatinId, req.body, { new: true });
        if (!data) 
            return res.status(404).send('Donation not found');
        res.json(data);
    } 
    catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

router.delete("/:donatinId",async (req,res)=>{
    try {
        const data = await DonationModel.findByIdAndDelete(req.params.donatinId);
        if (!data)
            return res.status(404).send('Donation not found');
        res.json(data);
    } 
    catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

module.exports = router;