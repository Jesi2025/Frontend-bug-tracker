import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useBugs } from '@hooks/useBugs'
import { useBugStore } from '@store/bugStore'
import { formatRelativeTime } from '@utils/date'
import './BugList.css'

const BugList = () => {
  const { filters } = useBugStore()
  const [page, setPage] = useState(1)
  const { data, isLoading } = useBugs(filters, page, 20)

  if (isLoading) return <div>Loading...</div>

  return (
    <div className="bug-list">
      <div className="page-header">
        <h1 className="page-title">All Bugs</h1>
        <Link to="/bugs/new" className="btn btn-primary">
          Create New Bug
        </Link>
      </div>

      <div className="bugs-table-container">
        <table className="bugs-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Assigned To</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {data?.data.map(bug => (
              <tr key={bug.id}>
                <td>
                  <Link to={`/bugs/${bug.id}`} className="bug-id">
                    #{bug.id.slice(0, 8)}
                  </Link>
                </td>
                <td>
                  <Link to={`/bugs/${bug.id}`} className="bug-title">
                    {bug.title}
                  </Link>
                </td>
                <td>
                  <span className={`status-badge status-${bug.status}`}>{bug.status}</span>
                </td>
                <td>
                  <span className={`priority-badge priority-${bug.priority}`}>{bug.priority}</span>
                </td>
                <td>{bug.assignedTo?.name || 'Unassigned'}</td>
                <td>{formatRelativeTime(bug.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data && data.pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="btn"
          >
            Previous
          </button>
          <span>
            Page {page} of {data.pagination.totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(data.pagination.totalPages, p + 1))}
            disabled={page === data.pagination.totalPages}
            className="btn"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default BugList
