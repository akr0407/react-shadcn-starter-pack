import { config } from '../config/config'

// Base API URL from environment variables
const API_BASE_URL = config.API_BASE_URL

class DashboardService {
  // Get dashboard statistics
  async getDashboardStats() {
    try {
      const token = localStorage.getItem('authToken')
      
      const response = await fetch(`${API_BASE_URL}/dashboard/stats`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch dashboard data')
      }

      return data
    } catch (error) {
      // For development - return mock data
      if (config.isDevelopment()) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800))
        
        // Mock dashboard data
        return {
          totalUnit: 12,
          totalPegawai: 45,
          totalKompetensi: 28,
          totalLogbook: 156,
          recentLogbooks: [
            {
              id: 1,
              title: 'Training React JS Advanced',
              pegawai_name: 'John Doe',
              created_at: '2024-01-15T08:30:00Z'
            },
            {
              id: 2,
              title: 'Workshop Database Design',
              pegawai_name: 'Jane Smith',
              created_at: '2024-01-14T14:20:00Z'
            },
            {
              id: 3,
              title: 'Seminar Cybersecurity',
              pegawai_name: 'Bob Johnson',
              created_at: '2024-01-13T10:15:00Z'
            },
            {
              id: 4,
              title: 'Meeting Project Planning',
              pegawai_name: 'Alice Brown',
              created_at: '2024-01-12T16:45:00Z'
            },
            {
              id: 5,
              title: 'Code Review Session',
              pegawai_name: 'Charlie Wilson',
              created_at: '2024-01-11T11:30:00Z'
            }
          ],
          monthlyStats: [
            { month: 'Jan', logbooks: 25 },
            { month: 'Feb', logbooks: 32 },
            { month: 'Mar', logbooks: 28 },
            { month: 'Apr', logbooks: 41 },
            { month: 'May', logbooks: 35 },
            { month: 'Jun', logbooks: 38 }
          ]
        }
      }
      
      throw error
    }
  }

  // Get recent activities
  async getRecentActivities() {
    try {
      const token = localStorage.getItem('authToken')
      
      const response = await fetch(`${API_BASE_URL}/dashboard/recent-activities`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch recent activities')
      }

      return data
    } catch (error) {
      // For development - return mock data
      if (config.isDevelopment()) {
        await new Promise(resolve => setTimeout(resolve, 500))
        
        return [
          {
            id: 1,
            type: 'logbook_created',
            message: 'New logbook entry created by John Doe',
            created_at: '2024-01-15T08:30:00Z'
          },
          {
            id: 2,
            type: 'user_registered',
            message: 'New user Jane Smith registered',
            created_at: '2024-01-14T14:20:00Z'
          },
          {
            id: 3,
            type: 'unit_created',
            message: 'New unit "IT Department" created',
            created_at: '2024-01-13T10:15:00Z'
          }
        ]
      }
      
      throw error
    }
  }

  // Get monthly logbook statistics
  async getMonthlyStats(year = new Date().getFullYear()) {
    try {
      const token = localStorage.getItem('authToken')
      
      const response = await fetch(`${API_BASE_URL}/dashboard/monthly-stats?year=${year}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch monthly statistics')
      }

      return data
    } catch (error) {
      // For development - return mock data
      if (config.isDevelopment()) {
        await new Promise(resolve => setTimeout(resolve, 400))
        
        return [
          { month: 1, count: 25, month_name: 'January' },
          { month: 2, count: 32, month_name: 'February' },
          { month: 3, count: 28, month_name: 'March' },
          { month: 4, count: 41, month_name: 'April' },
          { month: 5, count: 35, month_name: 'May' },
          { month: 6, count: 38, month_name: 'June' },
          { month: 7, count: 42, month_name: 'July' },
          { month: 8, count: 39, month_name: 'August' },
          { month: 9, count: 45, month_name: 'September' },
          { month: 10, count: 38, month_name: 'October' },
          { month: 11, count: 41, month_name: 'November' },
          { month: 12, count: 47, month_name: 'December' }
        ]
      }
      
      throw error
    }
  }
}

export const dashboardService = new DashboardService()