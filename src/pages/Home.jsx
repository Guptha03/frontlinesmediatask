import React, { useState } from 'react'
import useCompanies from '../hooks/useCompanies'
import Filters from '../components/Filters'
import CompanyCard from '../components/CompanyCard'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'

export default function Home() {
  const { companies, filtered, loading, error, applyFilters } = useCompanies('/companies.json')
  const [page, setPage] = useState(1)
  const perPage = 8
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageData = filtered.slice((page - 1) * perPage, page * perPage)

  if (loading) return <Loader />
  if (error) return <div className="text-red-600 p-6">Error: {error}</div>

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-semibold">Companies Directory</h1>
        <p className="text-sm text-gray-600">Filter by name, location, industry. Client-side pagination included.</p>
      </header>

      <Filters companies={companies} onApply={(filters) => { applyFilters(filters); setPage(1); }} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {pageData.length === 0 ? (
          <div className="col-span-full text-center text-gray-600">No companies match your filters.</div>
        ) : pageData.map(c => <CompanyCard key={c.id} company={c} />)}
      </div>

      <div className="mt-6 flex justify-center">
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  )
}
