
const router = express.Router();
router.use(express.json());
const groups = require('../data/groups');

router.get('/', function(req, res) {
  res.send(groups);
});

router.get('/:campaignId', function(req, res) {
    try{
        const groups1 = groups.filter((g) => g.campaignId == req.params.campaignId);
        if (groups1.length == 0) 
            return res.status(404).send('No groups found for the given campaign');        
        res.send(groups1);
    }catch (error) {
        res.status(404).send(error.message);
    }
});

router.get('/:r1/:r2', function(req, res) {
    try{
        const r1 = parseFloat(req.params.r1);
        const r2 = parseFloat(req.params.r2);    
        if (isNaN(r1) || isNaN(r2)) {
            return res.status(400).send('Both r1 and r2 must be valid numbers');
        }
        const groups2 = groups.filter((g) => g.destination >= r1 && g.destination <= r2);
        if (groups2.length === 0) 
            return res.status(404).send('No groups found in the specified range');
        res.send(groups2);
    }catch (error) {
        res.status(500).send('An error occurred while fetching donations.');
    }
});

router.post('/', function(req, res) {
    try{
        const { campaignId, destination } = req.body;
        if (!campaignId || !destination) {
            return res.status(400).send('Both campaignId and destination are required');
        }
        const newGroup = {};
        newGroup.id = workers.length + 1; 
        newGroup.campaignId = req.body.campaignId; 
        newGroup.destination = req.body.destination;
        groups.push(newGroup);
        res.status(201).send(newGroup);
    }catch (error) {
        res.status(500).send('An error occurred while creating the donation.');
    }
});

router.put('/:groupId', function(req, res) {
    try{
        const group = groups.find((g) => g.id == req.params.groupId);
        if (!group) 
            return res.status(404).send('Group not found');
        if (!req.body.campaignId && !req.body.destination) {
            return res.status(400).send('At least one field must be provided for update');
        }
        Object.assign(group, req.body);
        res.send(group);
    }catch (error) {
        res.status(500).send('An error occurred while updating the donation.');
    }
});


router.delete('/:groupId', function(req, res) {
    try{
        const groupIndex = groups.findIndex((g) => g.id == req.params.groupId);
        if (groupIndex == -1) 
            return res.status(404).send('Group not found');
        const deletedGroup = groups.splice(groupIndex, 1);
        res.send(deletedGroup);
    } catch (error) {
        res.status(500).send('An error occurred while deleting the donation.');
    }
});

module.exports = router;