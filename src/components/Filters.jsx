import React, { useState, useEffect } from 'react'

export default function Filters({ companies = [], onApply }) {
  const [q, setQ] = useState('')
  const [location, setLocation] = useState('All')
  const [industry, setIndustry] = useState('All')
  const [sort, setSort] = useState('')

  const locations = ['All', ...Array.from(new Set(companies.map(c => c.location)))].filter(Boolean)
  const industries = ['All', ...Array.from(new Set(companies.map(c => c.industry)))].filter(Boolean)

  useEffect(() => {
    const timer = setTimeout(() => {
      onApply({ q, location, industry, sort })
    }, 200)
    return () => clearTimeout(timer)
  }, [q, location, industry, sort])

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="Search by name..."
        className="p-2 border rounded shadow-sm min-w-[200px]"
      />
      <select value={location} onChange={e => setLocation(e.target.value)} className="p-2 border rounded">
        {locations.map(l => <option key={l} value={l}>{l}</option>)}
      </select>
      <select value={industry} onChange={e => setIndustry(e.target.value)} className="p-2 border rounded">
        {industries.map(i => <option key={i} value={i}>{i}</option>)}
      </select>
      <select value={sort} onChange={e => setSort(e.target.value)} className="p-2 border rounded">
        <option value="">Sort</option>
        <option value="name-asc">Name A → Z</option>
        <option value="name-desc">Name Z → A</option>
      </select>
    </div>
  )
}
