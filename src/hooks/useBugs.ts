import { useQuery, useMutation, useQueryClient } from 'react-query'
import { bugService } from '@services/bugService'
import { BugFilters, CreateBugDTO, UpdateBugDTO } from '@types/bug'

export const useBugs = (filters?: BugFilters, page = 1, limit = 20) => {
  return useQuery(
    ['bugs', filters, page, limit],
    () => bugService.getBugs(filters, page, limit),
    {
      keepPreviousData: true,
    }
  )
}

export const useBug = (id: string) => {
  return useQuery(['bug', id], () => bugService.getBugById(id), {
    enabled: !!id,
  })
}

export const useCreateBug = () => {
  const queryClient = useQueryClient()

  return useMutation((data: CreateBugDTO) => bugService.createBug(data), {
    onSuccess: () => {
      queryClient.invalidateQueries('bugs')
      queryClient.invalidateQueries('bugStats')
    },
  })
}

export const useUpdateBug = () => {
  const queryClient = useQueryClient()

  return useMutation(
    ({ id, data }: { id: string; data: UpdateBugDTO }) => bugService.updateBug(id, data),
    {
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries('bugs')
        queryClient.invalidateQueries(['bug', variables.id])
        queryClient.invalidateQueries('bugStats')
      },
    }
  )
}

export const useDeleteBug = () => {
  const queryClient = useQueryClient()

  return useMutation((id: string) => bugService.deleteBug(id), {
    onSuccess: () => {
      queryClient.invalidateQueries('bugs')
      queryClient.invalidateQueries('bugStats')
    },
  })
}

export const useBugStats = () => {
  return useQuery('bugStats', () => bugService.getBugStats())
}
