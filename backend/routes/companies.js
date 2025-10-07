import express from 'express';
import Company from '../models/Company.js';


const router = express.Router();


// GET /api/companies?search=&industry=&location=
router.get('/', async (req, res) => {
try {
const { search, industry, location } = req.query;
const filter = {};


if (search) {
const re = new RegExp(search, 'i');
filter.$or = [{ name: re }, { description: re }, { website: re }];
}
if (industry) filter.industry = industry;
if (location) filter.location = location;


const companies = await Company.find(filter).limit(200);
res.json(companies);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
});


export default router;