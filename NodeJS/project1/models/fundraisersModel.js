const mongoose = require('mongoose');
const Joi = require('joi'); 

const fundraiserSchema=new mongoose.Schema({
    name:String,
    fundraiserGroup:{type:mongoose.Schema.Types.ObjectId ,ref:'groups'},
    destination:Number
    })

const fundraiserModel = mongoose.model("fundraisers",fundraiserSchema);
exports.FundraiserModel=fundraiserModel;

exports.validFundraiser = (_bodyData) => {
    let joiSchema = Joi.object({
        name: Joi.string().min(2).max(20).required(), 
        fundraiserGroup: Joi.string().required(),
        destination:Joi.number().positive().required()
    });
    return joiSchema.validate(_bodyData);
};