const mongoose = require('mongoose');
const Joi = require('joi'); 

const donorSchema = new mongoose.Schema({
    name: String,
    telephone: String
});

const donorModel = mongoose.model("donors", donorSchema);

exports.DonorModel = donorModel;

exports.validDonor = (_bodyData) => {
    let joiSchema = Joi.object({
        name: Joi.string().min(2).max(20).required(), 
        telephone: Joi.string().min(8).max(12)
    });
    return joiSchema.validate(_bodyData);
};