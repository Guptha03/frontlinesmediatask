import { useEffect, useState } from 'react'

export default function useCompanies(url = '/companies.json') {
  const [companies, setCompanies] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Failed to load data')
        return res.json()
      })
      .then(data => {
        if (mounted) {
          setCompanies(data)
          setFiltered(data)
          setLoading(false)
        }
      })
      .catch(err => {
        if (mounted) {
          setError(err.message)
          setLoading(false)
        }
      })
    return () => (mounted = false)
  }, [url])

  function applyFilters({ q = '', location = 'All', industry = 'All', sort = '' }) {
    let list = companies.slice()

    if (q) {
      const qLower = q.toLowerCase()
      list = list.filter(c => c.name.toLowerCase().includes(qLower))
    }
    if (location && location !== 'All') {
      list = list.filter(c => c.location === location)
    }
    if (industry && industry !== 'All') {
      list = list.filter(c => c.industry === industry)
    }
    if (sort === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sort === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name))
    }

    setFiltered(list)
  }

  return { companies, filtered, loading, error, applyFilters }
}
