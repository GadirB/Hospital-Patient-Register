'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calendar,
  Clock,
  Search,
  Plus,
  Filter,
  User,
  Phone,
  CheckCircle,
  XCircle,
  AlertCircle,
  Edit,
  Trash2
} from 'lucide-react'

// Sample appointments data
const sampleAppointments = [
  {
    id: '1',
    patientName: 'John Smith',
    patientPhone: '0532 123 45 67',
    date: '2024-01-30',
    time: '09:00',
    doctor: 'Dr. Michael Johnson',
    department: 'Cardiology',
    status: 'Confirmed',
    type: 'Follow-up',
    notes: 'Routine follow-up examination'
  },
  {
    id: '2',
    patientName: 'Sarah Wilson',
    patientPhone: '0541 234 56 78',
    date: '2024-01-30',
    time: '10:30',
    doctor: 'Dr. Emily Davis',
    department: 'Internal Medicine',
    status: 'Pending',
    type: 'Initial Consultation',
    notes: 'Headache complaint'
  },
  {
    id: '3',
    patientName: 'David Brown',
    patientPhone: '0555 345 67 89',
    date: '2024-01-30',
    time: '11:00',
    doctor: 'Dr. Robert Taylor',
    department: 'Cardiology',
    status: 'Cancelled',
    type: 'Emergency',
    notes: 'Patient cancelled'
  },
  {
    id: '4',
    patientName: 'Lisa Anderson',
    patientPhone: '0533 456 78 90',
    date: '2024-01-30',
    time: '14:00',
    doctor: 'Dr. Jennifer White',
    department: 'Gynecology',
    status: 'Confirmed',
    type: 'Follow-up',
    notes: 'Pregnancy check-up'
  },
  {
    id: '5',
    patientName: 'Mark Thompson',
    patientPhone: '0544 567 89 01',
    date: '2024-01-31',
    time: '09:30',
    doctor: 'Dr. Christopher Lee',
    department: 'Neurology',
    status: 'Pending',
    type: 'Initial Consultation',
    notes: 'Migraine complaint'
  }
]

export default function AppointmentsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDate, setSelectedDate] = useState('2024-01-30')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredAppointments = sampleAppointments.filter(appointment => {
    const matchesSearch = appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDate = appointment.date === selectedDate
    const matchesStatus = statusFilter === 'All' || appointment.status === statusFilter
    
    return matchesSearch && matchesDate && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return <Badge variant="success">Confirmed</Badge>
      case 'Pending':
        return <Badge variant="default">Pending</Badge>
      case 'Cancelled':
        return <Badge variant="critical">Cancelled</Badge>
      case 'Completed':
        return <Badge variant="secondary">Completed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'Pending':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case 'Cancelled':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'Completed':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const todayAppointments = sampleAppointments.filter(app => app.date === selectedDate)
  const confirmedCount = todayAppointments.filter(app => app.status === 'Confirmed').length
  const pendingCount = todayAppointments.filter(app => app.status === 'Pending').length
  const cancelledCount = todayAppointments.filter(app => app.status === 'Cancelled').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600">Manage patient appointments</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Appointment
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Appointments</p>
                <p className="text-2xl font-bold">{todayAppointments.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Confirmed</p>
                <p className="text-2xl font-bold text-green-600">{confirmedCount}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Cancelled</p>
                <p className="text-2xl font-bold text-red-600">{cancelledCount}</p>
              </div>
              <XCircle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search patient name, doctor or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-40"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Statuses</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appointments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Randevu Listesi</CardTitle>
          <CardDescription>
            {selectedDate} tarihli randevular ({filteredAppointments.length} adet)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Notes</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAppointments.map((appointment) => (
                <TableRow key={appointment.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span>{appointment.time}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{appointment.patientName}</div>
                      <div className="text-sm text-gray-500 flex items-center">
                        <Phone className="h-3 w-3 mr-1" />
                        {appointment.patientPhone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{appointment.doctor}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{appointment.department}</Badge>
                  </TableCell>
                  <TableCell>{appointment.type}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(appointment.status)}
                      {getStatusBadge(appointment.status)}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">
                    {appointment.notes}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {filteredAppointments.length === 0 && (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Appointments Found</h3>
              <p className="text-gray-500">No appointments match the selected criteria.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}