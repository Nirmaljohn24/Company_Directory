import React from 'react'


export default function CompanyCard({ c }) {
return (
<article className="bg-white rounded-2xl shadow p-4 flex flex-col gap-3">
<h3 className="text-lg font-semibold">{c.name}</h3>
<p className="text-sm text-gray-600">{c.industry} • {c.location} • {c.size}</p>
<p className="text-sm line-clamp-3">{c.description}</p>
<a href={c.website} target="_blank" rel="noreferrer" className="mt-auto text-sm underline">Visit</a>
</article>
)
}