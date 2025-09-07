const router = express.Router();
router.use(express.json());
const fundraisers = require('../data/fundraisers');

router.get('/', function(req, res) {
    res.send(fundraisers);
});

router.get('/:fundraiserId', function(req, res) {
    try {
        const fundraiser = fundraisers.find(w => w.id == req.params.fundraiserId);
        if (!fundraiser) {
            throw new Error('Fundraiser not found');
        }
        res.send(fundraiser);
    } catch (error) {
        res.status(404).send(error.message);
    }
});

router.post('/', function(req, res) {
    try {
        if (!req.body.name || !req.body.fundraiserGroup) {
            throw new Error('Name and fundraiser group are required');
        }       
        const newFundraiser = {
            id: fundraisers.length + 1,
            name: req.body.name,
            telephone: req.body.fundraiserGroup,
        };
        fundraisers.push(newFundraiser);
        res.status(201).send(newFundraiser);
    } catch (error) {
        res.status(400).send(error.message);
    }
});

router.put('/:fundraiserId', function(req, res) {
    try {
        const fundraiser = fundraisers.find(w => w.id == req.params.fundraiserId);
        if (!fundraiser) {
            throw new Error('Fundraiser not found');
        }
        Object.assign(fundraiser, req.body);
        res.send(fundraiser);
    } catch (error) {
        res.status(404).send(error.message);
    }
});

router.delete('/:fundraiserId', function(req, res) {
    try {
        const fundraiserIndex = fundraisers.findIndex(w => w.id == req.params.fundraiserId);
        if (fundraiserIndex === -1) {
            throw new Error('Fundraiser not found');
        }
        fundraisers.splice(fundraiserIndex, 1);
        res.send({ message: 'Fundraiser deleted successfully.'});
    } catch (error) {
        res.status(404).send(error.message);
    }
});

module.exports = router;
