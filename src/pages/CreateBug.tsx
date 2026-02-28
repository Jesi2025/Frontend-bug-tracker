import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCreateBug } from '@hooks/useBugs'
import { BugPriority, BugSeverity } from '@types/bug'
import './CreateBug.css'

const CreateBug = () => {
  const navigate = useNavigate()
  const { mutate: createBug, isLoading } = useCreateBug()
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as BugPriority,
    severity: 'major' as BugSeverity,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createBug(formData, {
      onSuccess: () => {
        navigate('/bugs')
      },
    })
  }

  return (
    <div className="create-bug">
      <h1 className="page-title">Create New Bug</h1>

      <form onSubmit={handleSubmit} className="bug-form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            value={formData.description}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
            required
            rows={6}
            className="form-input"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Priority *</label>
            <select
              id="priority"
              value={formData.priority}
              onChange={e => setFormData({ ...formData, priority: e.target.value as BugPriority })}
              className="form-input"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="severity">Severity *</label>
            <select
              id="severity"
              value={formData.severity}
              onChange={e => setFormData({ ...formData, severity: e.target.value as BugSeverity })}
              className="form-input"
            >
              <option value="minor">Minor</option>
              <option value="major">Major</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/bugs')} className="btn">
            Cancel
          </button>
          <button type="submit" disabled={isLoading} className="btn btn-primary">
            {isLoading ? 'Creating...' : 'Create Bug'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateBug
