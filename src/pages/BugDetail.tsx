import { useParams, Link } from 'react-router-dom'
import { useBug } from '@hooks/useBugs'
import { formatDateTime } from '@utils/date'
import './BugDetail.css'

const BugDetail = () => {
  const { id } = useParams<{ id: string }>()
  const { data: bug, isLoading } = useBug(id!)

  if (isLoading) return <div>Loading...</div>
  if (!bug) return <div>Bug not found</div>

  return (
    <div className="bug-detail">
      <Link to="/bugs" className="back-link">
        ← Back to Bugs
      </Link>

      <div className="bug-header">
        <div>
          <h1 className="bug-title">{bug.title}</h1>
          <p className="bug-id">ID: {bug.id}</p>
        </div>
        <div className="bug-badges">
          <span className={`status-badge status-${bug.status}`}>{bug.status}</span>
          <span className={`priority-badge priority-${bug.priority}`}>{bug.priority}</span>
          <span className={`severity-badge severity-${bug.severity}`}>{bug.severity}</span>
        </div>
      </div>

      <div className="bug-content">
        <div className="bug-main">
          <section className="section">
            <h2>Description</h2>
            <p>{bug.description}</p>
          </section>

          <section className="section">
            <h2>Comments ({bug.comments.length})</h2>
            {bug.comments.length === 0 ? (
              <p className="no-comments">No comments yet</p>
            ) : (
              <div className="comments-list">
                {bug.comments.map(comment => (
                  <div key={comment.id} className="comment">
                    <div className="comment-header">
                      <strong>{comment.author.name}</strong>
                      <span className="comment-date">{formatDateTime(comment.createdAt)}</span>
                    </div>
                    <p className="comment-content">{comment.content}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="bug-sidebar">
          <div className="info-card">
            <h3>Details</h3>
            <dl>
              <dt>Status</dt>
              <dd>{bug.status}</dd>

              <dt>Priority</dt>
              <dd>{bug.priority}</dd>

              <dt>Severity</dt>
              <dd>{bug.severity}</dd>

              <dt>Assigned To</dt>
              <dd>{bug.assignedTo?.name || 'Unassigned'}</dd>

              <dt>Reported By</dt>
              <dd>{bug.reportedBy.name}</dd>

              <dt>Created</dt>
              <dd>{formatDateTime(bug.createdAt)}</dd>

              <dt>Updated</dt>
              <dd>{formatDateTime(bug.updatedAt)}</dd>
            </dl>
          </div>

          {bug.tags.length > 0 && (
            <div className="info-card">
              <h3>Tags</h3>
              <div className="tags">
                {bug.tags.map(tag => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}

export default BugDetail
