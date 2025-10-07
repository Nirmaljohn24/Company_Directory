import mongoose from 'mongoose';


const companySchema = new mongoose.Schema({
name: { type: String, required: true },
industry: { type: String },
location: { type: String },
size: { type: String },
website: { type: String },
description: { type: String }
});


export default mongoose.model('Company', companySchema);