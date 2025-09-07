const mongoose = require('mongoose');
const Joi = require('joi');

const groupSchema=new mongoose.Schema({
    campaignId:{type:mongoose.Schema.Types.ObjectId ,ref:'campaigns'},
    name:String,
    destination:Number
    });

const groupModel = mongoose.model("groups",groupSchema);
exports.GroupModel=groupModel;

exports.validGroup = (_bodyData) => {
    const joiSchema = Joi.object({
        campaignId: Joi.string().required(),
        name: Joi.string().min(2).max(20).required(),
        destination: Joi.number().positive().required()
    });
    return joiSchema.validate(_bodyData);
};