import React, { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'


const CompanyContext = createContext();


export function useCompanies() {
return useContext(CompanyContext);
}


export default function CompanyProvider({ children }) {
const [companies, setCompanies] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');
const [filters, setFilters] = useState({ search: '', industry: '', location: '' });


useEffect(() => {
fetchCompanies();
}, [filters]);


async function fetchCompanies() {
setLoading(true);
setError('');
try {
const params = {};
if (filters.search) params.search = filters.search;
if (filters.industry) params.industry = filters.industry;
if (filters.location) params.location = filters.location;


const res = await axios.get('http://localhost:5000/api/companies', { params });
setCompanies(res.data);
} catch (err) {
console.error(err);
setError('Failed to load companies');
} finally {
setLoading(false);
}
}


const value = { companies, loading, error, filters, setFilters };
return <CompanyContext.Provider value={value}>{children}</CompanyContext.Provider>
}