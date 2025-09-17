import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Building2, 
  Users, 
  Award, 
  BookOpen, 
  Plus,
  TrendingUp,
  Calendar,
  CheckCircle
} from 'lucide-react'
import { dashboardService } from '../../services/dashboardService'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUnit: 0,
    totalPegawai: 0,
    totalKompetensi: 0,
    totalLogbook: 0,
    recentLogbooks: [],
    monthlyStats: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const data = await dashboardService.getDashboardStats()
      setStats(data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Total Unit',
      value: stats.totalUnit,
      icon: Building2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      href: '/unit'
    },
    {
      title: 'Total Pegawai',
      value: stats.totalPegawai,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      href: '/pegawai'
    },
    {
      title: 'Total Kompetensi',
      value: stats.totalKompetensi,
      icon: Award,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      href: '/kompetensi'
    },
    {
      title: 'Total Logbook',
      value: stats.totalLogbook,
      icon: BookOpen,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      href: '/logbook'
    }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-20 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your logbook system.
          </p>
        </div>
        <Button asChild>
          <Link to="/logbook/create">
            <Plus className="h-4 w-4 mr-2" />
            New Logbook
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Link key={index} to={stat.href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {stat.title}
                      </p>
                      <p className="text-3xl font-bold">
                        {stat.value.toLocaleString()}
                      </p>
                    </div>
                    <div className={`p-3 rounded-full ${stat.bgColor}`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Logbooks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="h-5 w-5 mr-2" />
              Recent Logbooks
            </CardTitle>
          </CardHeader>
          <CardContent>
            {stats.recentLogbooks && stats.recentLogbooks.length > 0 ? (
              <div className="space-y-4">
                {stats.recentLogbooks.slice(0, 5).map((logbook, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg border">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {logbook.title || 'Untitled'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {logbook.pegawai_name} • {new Date(logbook.created_at).toLocaleDateString('id-ID')}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/logbook/detail/${logbook.id}`}>
                        View
                      </Link>
                    </Button>
                  </div>
                ))}
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/logbook">
                    View All Logbooks
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No recent logbooks</p>
                <Button className="mt-4" asChild>
                  <Link to="/logbook/create">
                    <Plus className="h-4 w-4 mr-2" />
                    Create First Logbook
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/unit/create">
                  <Building2 className="h-4 w-4 mr-2" />
                  Add New Unit
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/pegawai/create">
                  <Users className="h-4 w-4 mr-2" />
                  Add New Employee
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/kompetensi/create">
                  <Award className="h-4 w-4 mr-2" />
                  Add New Competency
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/report">
                  <Calendar className="h-4 w-4 mr-2" />
                  Generate Report
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard