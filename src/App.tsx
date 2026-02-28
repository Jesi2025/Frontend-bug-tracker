import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from 'react-query'
import Layout from '@components/layout/Layout'
import Dashboard from '@pages/Dashboard'
import BugList from '@pages/BugList'
import BugDetail from '@pages/BugDetail'
import CreateBug from '@pages/CreateBug'
import Login from '@pages/Login'
import NotFound from '@pages/NotFound'
import { useAuthStore } from '@store/authStore'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="bugs" element={<BugList />} />
            <Route path="bugs/:id" element={<BugDetail />} />
            <Route path="bugs/new" element={<CreateBug />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  )
}

export default App
