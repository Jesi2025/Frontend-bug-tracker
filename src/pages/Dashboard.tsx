import { useBugStats } from '@hooks/useBugs'
import './Dashboard.css'

const Dashboard = () => {
  const { data: stats, isLoading } = useBugStats()

  if (isLoading) return <div>Loading...</div>

  return (
    <div className="dashboard">
      <h1 className="page-title">Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Bugs</h3>
          <p className="stat-value">{stats?.total || 0}</p>
        </div>
        
        <div className="stat-card stat-open">
          <h3>Open</h3>
          <p className="stat-value">{stats?.open || 0}</p>
        </div>
        
        <div className="stat-card stat-progress">
          <h3>In Progress</h3>
          <p className="stat-value">{stats?.inProgress || 0}</p>
        </div>
        
        <div className="stat-card stat-resolved">
          <h3>Resolved</h3>
          <p className="stat-value">{stats?.resolved || 0}</p>
        </div>
      </div>

      <div className="priority-stats">
        <h2>By Priority</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Critical</h3>
            <p className="stat-value">{stats?.byPriority.critical || 0}</p>
          </div>
          <div className="stat-card">
            <h3>High</h3>
            <p className="stat-value">{stats?.byPriority.high || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Medium</h3>
            <p className="stat-value">{stats?.byPriority.medium || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Low</h3>
            <p className="stat-value">{stats?.byPriority.low || 0}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
