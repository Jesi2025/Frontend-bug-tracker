import { apiService } from './api'
import { Bug, CreateBugDTO, UpdateBugDTO, BugFilters, BugStats } from '@types/bug'
import { PaginatedResponse } from '@types/api'

export const bugService = {
  // Get all bugs with optional filters and pagination
  async getBugs(filters?: BugFilters, page = 1, limit = 20): Promise<PaginatedResponse<Bug>> {
    const params = new URLSearchParams()
    if (filters?.status) params.append('status', filters.status.join(','))
    if (filters?.priority) params.append('priority', filters.priority.join(','))
    if (filters?.severity) params.append('severity', filters.severity.join(','))
    if (filters?.assignedToId) params.append('assignedTo', filters.assignedToId)
    if (filters?.reportedById) params.append('reportedBy', filters.reportedById)
    if (filters?.search) params.append('search', filters.search)
    params.append('page', page.toString())
    params.append('limit', limit.toString())

    const response = await apiService.get<PaginatedResponse<Bug>>(`/bugs?${params.toString()}`)
    return response.data
  },

  // Get single bug by ID
  async getBugById(id: string): Promise<Bug> {
    const response = await apiService.get<Bug>(`/bugs/${id}`)
    return response.data
  },

  // Create new bug
  async createBug(data: CreateBugDTO): Promise<Bug> {
    const response = await apiService.post<Bug>('/bugs', data)
    return response.data
  },

  // Update existing bug
  async updateBug(id: string, data: UpdateBugDTO): Promise<Bug> {
    const response = await apiService.patch<Bug>(`/bugs/${id}`, data)
    return response.data
  },

  // Delete bug
  async deleteBug(id: string): Promise<void> {
    await apiService.delete(`/bugs/${id}`)
  },

  // Get bug statistics
  async getBugStats(): Promise<BugStats> {
    const response = await apiService.get<BugStats>('/bugs/stats')
    return response.data
  },

  // Add comment to bug
  async addComment(bugId: string, content: string): Promise<Bug> {
    const response = await apiService.post<Bug>(`/bugs/${bugId}/comments`, { content })
    return response.data
  },
}
