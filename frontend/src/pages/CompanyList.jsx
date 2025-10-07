
import React, { useMemo, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchCompanies } from "../store/companySlice";
import CompanyCard from "../components/CompanyCard";



export default function CompanyList() {
  const dispatch = useDispatch();
  const { companies, status, error } = useSelector((state) => state.company);
  // Add filters state for UI
  const [filters, setFilters] = useState({ search: '', industry: '', location: '' });

  // Fetch companies when filters change
  useEffect(() => {
    // Build params object for API
    const params = {};
    if (filters.search) params.search = filters.search;
    if (filters.industry) params.industry = filters.industry;
    if (filters.location) params.location = filters.location;
    dispatch(fetchCompanies(params));
  }, [dispatch, filters]);


  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;


  // Sorting state
  const [sortOption, setSortOption] = useState("name-asc");


  // For filter dropdowns, get all unique industries and locations from the full list (not filtered)
  const allIndustries = useMemo(
    () => [
      ...new Set((companies || []).map((c) => c.industry).filter(Boolean)),
    ],
    [companies]
  );
  const allLocations = useMemo(
    () => [
      ...new Set((companies || []).map((c) => c.location).filter(Boolean)),
    ],
    [companies]
  );

  // Sort logic
  const sortedCompanies = useMemo(() => {
    const sorted = [...companies];
    switch (sortOption) {
      case "name-asc":
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case "name-desc":
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      case "size-asc":
        return sorted.sort((a, b) =>
          parseInt(a.size) > parseInt(b.size) ? 1 : -1
        );
      case "size-desc":
        return sorted.sort((a, b) =>
          parseInt(a.size) < parseInt(b.size) ? 1 : -1
        );
      default:
        return sorted;
    }
  }, [companies, sortOption]);

  // Pagination after sorting
  const totalPages = Math.ceil(sortedCompanies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentCompanies = sortedCompanies.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="p-6 max-w-9xl mx-auto min-h-screen bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-pink-500">
          Explore Companies
        </h1>
        
      </header>

      {/* Filters + Sorting (Horizontal) */}
      <section className="mb-8 flex flex-wrap gap-4 items-center justify-between">
        {/* Search */}
        <input
          type="search"
          placeholder="🔍 Search companies..."
          value={filters.search}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, search: e.target.value }))
          }
          className="flex-1 min-w-[200px] p-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-pink-400 outline-none"
        />

        {/* Industry */}
        <select
          value={filters.industry}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, industry: e.target.value }))
          }
          className="p-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        >
          <option value="">All industries</option>
          {allIndustries.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>

        {/* Location */}
        <select
          value={filters.location}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, location: e.target.value }))
          }
          className="p-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-purple-400 outline-none"
        >
          <option value="">All locations</option>
          {allLocations.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>

        {/* Sorting */}
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="p-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-green-400 outline-none"
        >
          <option value="name-asc">Name (A–Z)</option>
          <option value="name-desc">Name (Z–A)</option>
          <option value="size-asc">Size (Small → Large)</option>
          <option value="size-desc">Size (Large → Small)</option>
        </select>
      </section>

      {/* Company Grid */}
      <section>
        {status === 'loading' && (
          <div className="text-center py-12 text-lg animate-pulse">
            ⏳ Loading companies...
          </div>
        )}
        {error && (
          <div className="text-center py-12 text-red-600 font-semibold">
            ❌ {error}
          </div>
        )}
        {status !== 'loading' && !error && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {currentCompanies.map((c) => (
                <CompanyCard key={c._id} c={c} />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 rounded-lg border bg-white shadow-sm hover:bg-gray-100 disabled:opacity-50"
                >
                  ⬅ Prev
                </button>

                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1 rounded-lg border shadow-sm ${
                      currentPage === i + 1
                        ? "bg-gradient-to-r from-blue-500 to-pink-500 text-white"
                        : "bg-white hover:bg-gray-100"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(p + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 rounded-lg border bg-white shadow-sm hover:bg-gray-100 disabled:opacity-50"
                >
                  Next ➡
                </button>
              </div>
            )}
          </>
        )}

        {status !== 'loading' && companies.length === 0 && (
          <div className="text-center py-12 text-gray-500">
             No companies found.
          </div>
        )}
      </section>
    </div>
  );
}
