export type BugStatus = 'open' | 'in-progress' | 'resolved' | 'closed'
export type BugPriority = 'low' | 'medium' | 'high' | 'critical'
export type BugSeverity = 'minor' | 'major' | 'critical'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'developer' | 'tester' | 'user'
}

export interface Comment {
  id: string
  bugId: string
  author: User
  content: string
  createdAt: string
  updatedAt: string
}

export interface Bug {
  id: string
  title: string
  description: string
  status: BugStatus
  priority: BugPriority
  severity: BugSeverity
  assignedTo?: User
  reportedBy: User
  tags: string[]
  attachments?: string[]
  comments: Comment[]
  createdAt: string
  updatedAt: string
  dueDate?: string
  estimatedHours?: number
  actualHours?: number
}

export interface CreateBugDTO {
  title: string
  description: string
  priority: BugPriority
  severity: BugSeverity
  assignedToId?: string
  tags?: string[]
  dueDate?: string
  estimatedHours?: number
}

export interface UpdateBugDTO extends Partial<CreateBugDTO> {
  status?: BugStatus
}

export interface BugFilters {
  status?: BugStatus[]
  priority?: BugPriority[]
  severity?: BugSeverity[]
  assignedToId?: string
  reportedById?: string
  tags?: string[]
  search?: string
}

export interface BugStats {
  total: number
  open: number
  inProgress: number
  resolved: number
  closed: number
  byPriority: {
    low: number
    medium: number
    high: number
    critical: number
  }
}
