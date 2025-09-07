const express = require('express');
const router = express.Router();
router.use(express.json());
const { GroupModel, validGroup } = require('../models/groupsModel');

router.get('/', async(req, res)=>{
    try{
        const result= await GroupModel.find({})
        if (result.length === 0) 
           return res.status(404).send('No groups found');
        res.json(result);
    }
    catch(err){
        res.status(500).send( 'Internal Server Error');
        console.error(err);
    }
});

router.get('/:groupId', async(req, res) =>{
    try{
        const group = await GroupModel.find({_id:req.params.groupId}).select(this.all);
        if (!group) 
            return res.status(404).send('Group not found');
        res.send(group);
    }
    catch(err){
        res.status(500).send( 'Internal Server Error');
        console.error(err);
    }
});

router.post('/', async (req,res)=>{
    let validBody=validGroup(req.body);
    if(validBody.error)
        return res.status(400).json(validBody.error.details);
    const group = new GroupModel(req.body);
    try {
        await group.save();
        res.status(201).json(group);
    } 
    catch (err) {
        res.status(500).send('Error saving group: ' + err.message);
        console.error(err);
    }
});

router.put("/:groupId", async (req,res)=>{
    let validBody=validGroup(req.body);
    if(validBody.error)
        return res.status(400).json(validBody.error.details);
    try {
        const updatedGroup = await GroupModel.findByIdAndUpdate(req.params.groupId,req.body,{ new: true, runValidators: true });
        if (!updatedGroup) 
            return res.status(404).send('Group not found');
        res.json(updatedGroup);
    } 
    catch (err) {
        res.status(500).send('Error updating group: ' + err.message);
        console.error(err);
    }
});

router.delete("/:groupId",async (req,res)=>{
    try {
        const deletedGroup = await GroupModel.findByIdAndDelete(req.params.groupId);
        if (!deletedGroup) 
            return res.status(404).send('Group not found');
        res.json(deletedGroup);
    } 
    catch (err) {
        res.status(500).send('Error deleting group: ' + err.message);
        console.error(err);
    }
});

module.exports = router;