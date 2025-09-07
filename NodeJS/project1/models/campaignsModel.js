const mongoose = require('mongoose');
const Joi = require('joi'); 

const campaignSchema=new mongoose.Schema({
    name:String,
    startDate:Date,
    endDate:Date,
    destination:Number
})
const campaignModel = mongoose.model("campaigns",campaignSchema);
exports.CampaignModel=campaignModel;

exports.validCampaign=(_bodyData)=>{
    let joiSchema=Joi.object({
    name:Joi.string().min(2).max(20).required(),
    startDate: Joi.date().greater(new Date()).required(),  
    endDate: Joi.date().greater(Joi.ref('startDate')).required(),  
    destination:Joi.number().positive().required()
    })
    return joiSchema.validate(_bodyData);
}