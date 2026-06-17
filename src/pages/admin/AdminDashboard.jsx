import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Calendar, Clock, CheckCircle2, TrendingUp, Users } from 'lucide-react'
import { bookingAPI } from '../../services/bookingService'
import api from '../../services/api'
import Card from '../../components/ui/Card'
import Table from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import PageWrapper from '../../components/layout/PageWrapper'
import { cn } from '../../utils/cn'

const COLORS = ['#00C853', '#00E676', '#69F0AE', '#B9F6CA', '#2979FF', '#FFD600']

export default function AdminDashboard() {
  const [recentBookings, setRecentBookings] = useState([])
  const [dashStats, setDashStats] = useState(null)
  const [bookingTrend, setBookingTrend] = useState([])
  const [courtDistribution, setCourtDistribution] = useState([])

  useEffect(() => {
    bookingAPI.getAll({ limit: 5 }).then(res => {
      setRecentBookings(res.data.bookings)
    }).catch(() => {})

    api.get('/dashboard/stats').then(res => {
      setDashStats(res.data.stats)
      setBookingTrend(res.data.bookingTrend)
      setCourtDistribution(res.data.courtDistribution)
    }).catch(() => {})
  }, [])

  const stats = [
    {
      label: 'Booking Hari Ini',
      value: dashStats?.todayBookings ?? '-',
      icon: Calendar,
      color: 'text-primary',
      bg: 'bg-primary/10',
      trend: '+Hari ini',
      trendUp: true,
    },
    {
      label: 'Pending Konfirmasi',
      value: dashStats?.pendingCount ?? '-',
      icon: Clock,
      color: 'text-accent-yellow',
      bg: 'bg-accent-yellow/10',
      trend: 'Perlu Aksi',
      trendUp: false,
    },
    {
      label: 'Total Pengguna',
      value: dashStats?.totalUsers ?? '-',
      icon: Users,
      color: 'text-accent-blue',
      bg: 'bg-accent-blue/10',
      trend: 'Terdaftar',
      trendUp: true,
    },
  ]

  const columns = [
    { header: 'No. Booking', accessor: 'bookingCode', cellClassName: 'font-mono font-bold text-primary' },
    { header: 'Nama', accessor: 'userName' },
    { header: 'Lapangan', accessor: 'courtName' },
    { header: 'Tanggal', accessor: 'date' },
    { header: 'Waktu', render: (row) => `${row.startTime} - ${row.endTime}` },
    { header: 'Total', render: (row) => `Rp ${row.totalPrice.toLocaleString('id-ID')}` },
    { header: 'Status', render: (row) => <Badge status={row.status} /> },
  ]

  return (
    <PageWrapper className="p-6 ml-64 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Dashboard Overview</h1>
        <p className="text-text-secondary text-sm">Selamat datang kembali, Admin SmashArena.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="p-5" hover={false}>
              <div className="flex justify-between items-start mb-4">
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bg)}>
                  <stat.icon className={cn("w-6 h-6", stat.color)} />
                </div>
                <span className={cn(
                  "text-xs font-medium px-2 py-1 rounded-full",
                  stat.trendUp ? "bg-green-500/10 text-green-500" : "bg-bg-elevated text-text-muted"
                )}>
                  {stat.trend}
                </span>
              </div>
              <p className="text-text-secondary text-sm font-medium mb-1">{stat.label}</p>
              <h3 className="text-3xl font-display tracking-wide">{stat.value}</h3>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2" hover={false}>
          <h3 className="text-lg font-semibold mb-6">Trend Booking (7 Hari Terakhir)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bookingTrend} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: '#1A2236', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#00C853' }}
                />
                <Line type="monotone" dataKey="total" stroke="#00C853" strokeWidth={3} dot={{ fill: '#1A2236', stroke: '#00C853', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card hover={false}>
          <h3 className="text-lg font-semibold mb-6">Distribusi Lapangan</h3>
          <div className="h-[300px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={courtDistribution.length > 0 ? courtDistribution : [{ name: 'Belum ada data', value: 1 }]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {(courtDistribution.length > 0 ? courtDistribution : [{ name: '-', value: 1 }]).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{ backgroundColor: '#1A2236', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-display text-primary">{dashStats?.totalBookings ?? 0}</span>
              <span className="text-xs text-text-muted">Total Booking</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Bookings Table */}
      <Card hover={false} className="p-0 overflow-hidden">
        <div className="p-5 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-semibold">Booking Terbaru</h3>
          <Button variant="ghost" size="sm" onClick={() => window.location.href='/admin/bookings'}>
            Lihat Semua &rarr;
          </Button>
        </div>
        <Table
          columns={columns}
          data={recentBookings}
          highlightPending
        />
      </Card>
    </PageWrapper>
  )
}
