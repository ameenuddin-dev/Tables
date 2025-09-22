import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useState, useMemo } from 'react';

function DataTable({ url, onRowClick }) {
  // Fetch data using React Query
  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['data', url],
    queryFn: async () => {
      const res = await axios.get(url);
      return res.data;
    },
  });

  //Search + Pagination + Sorting states
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const rowsPerPage = 5;

  // Columns
  const columns = data.length ? Object.keys(data[0]) : [];

  // Filter by name
  const filteredData = useMemo(() => {
    if (!search) return data;
    return data.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);

  // Sort data
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];

      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
      }

      return sortConfig.direction === 'asc'
        ? aVal.toString().localeCompare(bVal.toString())
        : bVal.toString().localeCompare(aVal.toString());
    });
  }, [filteredData, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(sortedData.length / rowsPerPage);
  const paginatedData = sortedData.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  // Handle column header click for sorting
  const handleSort = (col) => {
    setSortConfig((prev) => {
      if (prev.key === col) {
        return {
          key: col,
          direction: prev.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      return { key: col, direction: 'asc' };
    });
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">Error: {error.message}</p>;

  return (
    <div className="w-full">
      {/* Search */}
      <div className="mb-4 flex justify-between items-center">
        <input
          type="text"
          placeholder="Search by name..."
          className="border px-3 py-2 rounded w-1/3"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <p className="text-gray-600">
          Page {page} of {totalPages || 1}
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 bg-white shadow-md">
          <thead>
            <tr className="bg-gray-200 text-left">
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-4 py-2 border cursor-pointer select-none"
                  onClick={() => handleSort(col)}
                >
                  {col.toUpperCase()}
                  {sortConfig.key === col && (
                    <span className="ml-1">
                      {sortConfig.direction === 'asc' ? '▲' : '▼'}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, idx) => (
              <tr
                key={idx}
                className="hover:bg-blue-100 cursor-pointer"
                onClick={() => onRowClick(row)}
              >
                {columns.map((col) => (
                  <td key={col} className="px-4 py-2 border">
                    {typeof row[col] === 'object'
                      ? JSON.stringify(row[col])
                      : row[col]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/*  Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default DataTable;
