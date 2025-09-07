const mongoose = require('mongoose');
const Joi = require('joi');

const donationSchema=new mongoose.Schema({
    donorId:{type:mongoose.Schema.Types.ObjectId ,ref:'donors'},
    fundraiserId:{type:mongoose.Schema.Types.ObjectId ,ref:'fundraisers'},
    date:Date,
    sum:Number
    })
const donationModel = mongoose.model("donations",donationSchema);
exports.DonationModel=donationModel;

exports.validDonation = (_bodyData) => {
    const joiSchema = Joi.object({
        donorId: Joi.string().required(),
        fundraiserId: Joi.string().required(),
        date: Joi.date().greater(new Date()).required(),
        sum: Joi.number().positive().required()
    });
    return joiSchema.validate(_bodyData);
};
