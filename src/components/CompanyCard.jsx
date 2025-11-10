import React from 'react'

export default function CompanyCard({ company }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition">
      <h3 className="font-semibold text-lg">{company.name}</h3>
      <p className="text-sm text-gray-600">{company.industry} • {company.location}</p>
      <p className="mt-2 text-sm">Employees: <span className="font-medium">{company.employees}</span></p>
      <a href={company.website} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-blue-600">Website</a>
    </div>
  )
}
