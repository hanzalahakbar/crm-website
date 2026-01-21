import { ChevronUpIcon, ChevronDownIcon } from '@heroicons/react/24/outline'

const Table = ({
  columns,
  data,
  onRowClick,
  sortColumn,
  sortDirection,
  onSort,
  loading = false,
  emptyMessage = 'No data available',
}) => {
  const handleSort = (column) => {
    if (!column.sortable || !onSort) return
    onSort(column.key)
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-700">
      <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-700">
        {/* Header */}
        <thead className="bg-neutral-50 dark:bg-neutral-800">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                onClick={() => handleSort(column)}
                className={`
                  px-4 py-3 text-left text-xs font-semibold
                  text-neutral-500 dark:text-neutral-400
                  uppercase tracking-wider
                  ${column.sortable ? 'cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-200' : ''}
                  ${column.width || ''}
                `}
              >
                <div className="flex items-center gap-1">
                  {column.label}
                  {column.sortable && sortColumn === column.key && (
                    sortDirection === 'asc'
                      ? <ChevronUpIcon className="w-4 h-4" />
                      : <ChevronDownIcon className="w-4 h-4" />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody className="bg-white dark:bg-neutral-900 divide-y divide-neutral-200 dark:divide-neutral-700">
          {loading ? (
            // Loading skeleton
            [...Array(5)].map((_, i) => (
              <tr key={i}>
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3">
                    <div className="animate-pulse h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-3/4" />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            // Empty state
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-12 text-center text-sm text-neutral-500 dark:text-neutral-400"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            // Data rows
            data.map((row, rowIndex) => (
              <tr
                key={row.id || rowIndex}
                onClick={() => onRowClick?.(row)}
                className={`
                  hover:bg-neutral-50 dark:hover:bg-neutral-800
                  transition-colors duration-150
                  ${onRowClick ? 'cursor-pointer' : ''}
                `}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-4 py-3 text-sm text-neutral-900 dark:text-neutral-100"
                  >
                    {column.render
                      ? column.render(row[column.key], row)
                      : row[column.key]
                    }
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

// Pagination component
export const TablePagination = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
}) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1
  const endItem = Math.min(currentPage * itemsPerPage, totalItems)

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-neutral-200 dark:border-neutral-700">
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Showing <span className="font-medium">{startItem}</span> to{' '}
        <span className="font-medium">{endItem}</span> of{' '}
        <span className="font-medium">{totalItems}</span> results
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="
            px-3 py-1.5 text-sm font-medium rounded-md
            bg-white dark:bg-neutral-800
            border border-neutral-300 dark:border-neutral-600
            text-neutral-700 dark:text-neutral-300
            hover:bg-neutral-50 dark:hover:bg-neutral-700
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors duration-150
          "
        >
          Previous
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="
            px-3 py-1.5 text-sm font-medium rounded-md
            bg-white dark:bg-neutral-800
            border border-neutral-300 dark:border-neutral-600
            text-neutral-700 dark:text-neutral-300
            hover:bg-neutral-50 dark:hover:bg-neutral-700
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors duration-150
          "
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Table
