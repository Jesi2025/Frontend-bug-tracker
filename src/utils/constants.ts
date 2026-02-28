import { BugStatus, BugPriority, BugSeverity } from '@types/bug'

export const BUG_STATUS_OPTIONS: { value: BugStatus; label: string; color: string }[] = [
  { value: 'open', label: 'Open', color: '#3b82f6' },
  { value: 'in-progress', label: 'In Progress', color: '#f59e0b' },
  { value: 'resolved', label: 'Resolved', color: '#10b981' },
  { value: 'closed', label: 'Closed', color: '#6b7280' },
]

export const BUG_PRIORITY_OPTIONS: { value: BugPriority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: '#10b981' },
  { value: 'medium', label: 'Medium', color: '#f59e0b' },
  { value: 'high', label: 'High', color: '#ef4444' },
  { value: 'critical', label: 'Critical', color: '#dc2626' },
]

export const BUG_SEVERITY_OPTIONS: { value: BugSeverity; label: string; color: string }[] = [
  { value: 'minor', label: 'Minor', color: '#10b981' },
  { value: 'major', label: 'Major', color: '#f59e0b' },
  { value: 'critical', label: 'Critical', color: '#ef4444' },
]
