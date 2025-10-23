'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  FileText,
  Search,
  Plus,
  Filter,
  User,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Download,
  Edit,
  Stethoscope,
  Activity
} from 'lucide-react'

// Sample examinations data
const sampleExaminations = [
  {
    id: '1',
    patientName: 'John Smith',
    patientId: 'P001',
    type: 'Blood Test',
    date: '2024-01-29',
    time: '09:30',
    doctor: 'Dr. Michael Johnson',
    department: 'Laboratory',
    status: 'Completed',
    priority: 'Normal',
    results: 'Results ready',
    notes: 'Routine blood test'
  },
  {
    id: '2',
    patientName: 'Sarah Wilson',
    patientId: 'P002',
    type: 'ECG',
    date: '2024-01-29',
    time: '10:15',
    doctor: 'Dr. Emily Davis',
    department: 'Cardiology',
    status: 'In Progress',
    priority: 'Urgent',
    results: 'Pending',
    notes: 'Heart rhythm check'
  },
  {
    id: '3',
    patientName: 'Robert Brown',
    patientId: 'P003',
    type: 'MRI',
    date: '2024-01-29',
    time: '11:00',
    doctor: 'Dr. David Miller',
    department: 'Radiology',
    status: 'Scheduled',
    priority: 'High',
    results: 'Pending',
    notes: 'Brain MRI scan'
  },
  {
    id: '4',
    patientName: 'Lisa Anderson',
    patientId: 'P004',
    type: 'Ultrasound',
    date: '2024-01-29',
    time: '14:30',
    doctor: 'Dr. Jennifer Taylor',
    department: 'Gynecology',
    status: 'Completed',
    priority: 'Normal',
    results: 'Results ready',
    notes: 'Pregnancy ultrasound check'
  },
  {
    id: '5',
    patientName: 'James Wilson',
    patientId: 'P005',
    type: 'X-Ray',
    date: '2024-01-30',
    time: '09:00',
    doctor: 'Dr. Mark Thompson',
    department: 'Radiology',
    status: 'Scheduled',
    priority: 'Normal',
    results: 'Pending',
    notes: 'Chest X-ray'
  },
  {
    id: '6',
    patientName: 'Maria Garcia',
    patientId: 'P006',
    type: 'Endoscopy',
    date: '2024-01-30',
    time: '10:30',
    doctor: 'Dr. Carlos Rodriguez',
    department: 'Gastroenterology',
    status: 'In Progress',
    priority: 'High',
    results: 'Pending',
    notes: 'Upper GI endoscopy'
  }
]

export default function ExaminationsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDate, setSelectedDate] = useState('2024-01-29')
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')

  const filteredExaminations = sampleExaminations.filter(exam => {
    const matchesSearch = exam.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDate = exam.date === selectedDate
    const matchesStatus = statusFilter === 'All' || exam.status === statusFilter
    const matchesType = typeFilter === 'All' || exam.type === typeFilter
    
    return matchesSearch && matchesDate && matchesStatus && matchesType
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge variant="success">Completed</Badge>
      case 'In Progress':
        return <Badge variant="default">In Progress</Badge>
      case 'Scheduled':
        return <Badge variant="secondary">Scheduled</Badge>
      case 'Cancelled':
        return <Badge variant="critical">Cancelled</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Urgent':
        return <Badge variant="critical">Urgent</Badge>
      case 'High':
        return <Badge variant="default">High</Badge>
      case 'Normal':
        return <Badge variant="outline">Normal</Badge>
      case 'Low':
        return <Badge variant="secondary">Low</Badge>
      default:
        return <Badge variant="outline">{priority}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'In Progress':
        return <Activity className="h-4 w-4 text-blue-500" />
      case 'Scheduled':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'Cancelled':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const todayExams = sampleExaminations.filter(exam => exam.date === selectedDate)
  const completedCount = todayExams.filter(exam => exam.status === 'Completed').length
  const ongoingCount = todayExams.filter(exam => exam.status === 'In Progress').length
  const plannedCount = todayExams.filter(exam => exam.status === 'Scheduled').length

  const examTypes = [...new Set(sampleExaminations.map(exam => exam.type))]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Examinations</h1>
          <p className="text-gray-600">Manage patient examinations and results</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Examination
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Examinations</p>
                <p className="text-2xl font-bold">{todayExams.length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{completedCount}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">{ongoingCount}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Scheduled</p>
                <p className="text-2xl font-bold text-yellow-600">{plannedCount}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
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
                  placeholder="Search patient name, examination type, doctor or department..."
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
                <option value="Completed">Completed</option>
                <option value="In Progress">In Progress</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Types</option>
                {examTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Examinations Table */}
      <Card>
        <CardHeader>
          <CardTitle>Examination List</CardTitle>
          <CardDescription>
            Examinations for {selectedDate} ({filteredExaminations.length} items)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Examination Type</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Result</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredExaminations.map((exam) => (
                <TableRow key={exam.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span>{exam.time}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{exam.patientName}</div>
                      <div className="text-sm text-gray-500">{exam.patientId}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Stethoscope className="h-4 w-4 text-gray-400" />
                      <span>{exam.type}</span>
                    </div>
                  </TableCell>
                  <TableCell>{exam.doctor}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{exam.department}</Badge>
                  </TableCell>
                  <TableCell>
                    {getPriorityBadge(exam.priority)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(exam.status)}
                      {getStatusBadge(exam.status)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={exam.results === 'Results ready' ? 'text-green-600 font-medium' : 'text-gray-500'}>
                      {exam.results}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      {exam.results === 'Results ready' && (
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {filteredExaminations.length === 0 && (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Examinations Found</h3>
              <p className="text-gray-500">No examinations match the selected criteria.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}