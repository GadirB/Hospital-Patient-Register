'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { 
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Heart,
  Activity,
  FileText,
  Pill,
  AlertTriangle,
  Edit,
  Printer,
  Download
} from 'lucide-react'
import { samplePatients, sampleExaminations, sampleLabResults, samplePrescriptions } from '@/data/sample-data'
import { calculateAge, formatDate, formatDateTime } from '@/lib/utils'

export default function PatientDetailPage({ params }: { params: { id: string } }) {
  const patient = samplePatients.find(p => p.id === params.id)
  
  if (!patient) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Patient Not Found</h2>
          <p className="text-gray-600 mt-2">The patient record you are looking for was not found.</p>
        </div>
      </div>
    )
  }
  
  const patientExaminations = sampleExaminations.filter(e => e.patientId === patient.id)
  const patientLabResults = sampleLabResults.filter(l => l.patientId === patient.id)
  const patientPrescriptions = samplePrescriptions.filter(p => p.patientId === patient.id)

  return (
    <div className="space-y-6">
      {/* Patient Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={patient.avatar} />
                <AvatarFallback className="text-lg">
                  {patient.firstName[0]}{patient.lastName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">{patient.firstName} {patient.lastName}</h1>
                <p className="text-gray-600">File No: {patient.fileNumber}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge 
                    variant={
                      patient.status === 'Active' ? 'success' :
              patient.status === 'Critical' ? 'critical' : 'secondary'
                    }
                  >
                    {patient.status}
                  </Badge>
                  <Badge variant="outline">{patient.bloodType}</Badge>
                </div>
              </div>
            </div>
            
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <User className="h-4 w-4 text-gray-400" />
                  <span>TC: {patient.tcNumber}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span>{formatDate(patient.birthDate)} ({calculateAge(patient.birthDate)} years old)</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span>{patient.phone}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span>{patient.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span>{patient.address}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-600">Gender: {patient.gender}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <AlertTriangle className="h-4 w-4 text-gray-400" />
                  <span>Emergency: {typeof patient.emergencyContact === 'string' ? patient.emergencyContact : patient.emergencyContact?.name} - {patient.emergencyPhone || (typeof patient.emergencyContact === 'object' ? patient.emergencyContact?.phone : '')}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <Button>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button variant="outline">
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Get Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Patient Details Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="medical-history">Medical History</TabsTrigger>
          <TabsTrigger value="examinations">Examinations</TabsTrigger>
          <TabsTrigger value="lab-results">Lab Results</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Vital Signs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  Latest Vital Signs
                </CardTitle>
              </CardHeader>
              <CardContent>
                {patient.vitalSigns ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Blood Pressure</p>
                      <p className="font-medium">
                        {patient.vitalSigns.bloodPressure.systolic}/{patient.vitalSigns.bloodPressure.diastolic} mmHg
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Heart Rate</p>
                      <p className="font-medium">{patient.vitalSigns.heartRate} bpm</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Temperature</p>
                      <p className="font-medium">{patient.vitalSigns.temperature}°C</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Oxygen Saturation</p>
                      <p className="font-medium">{patient.vitalSigns.oxygenSaturation}%</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500">No vital signs recorded.</p>
                )}
              </CardContent>
            </Card>

            {/* Allergies */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Allergies
                </CardTitle>
              </CardHeader>
              <CardContent>
                {patient.allergies && patient.allergies.length > 0 ? (
                  <div className="space-y-2">
                    {patient.allergies.map((allergy, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span>{allergy.allergen}</span>
                        <Badge variant={allergy.severity === 'High' ? 'critical' : 'secondary'}>
                          {allergy.severity}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No known allergies.</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm">New examination record added</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm">Lab results updated</p>
                    <p className="text-xs text-gray-500">1 day ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm">Prescription edited</p>
                    <p className="text-xs text-gray-500">3 days ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="medical-history" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chronic Diseases */}
            <Card>
              <CardHeader>
                <CardTitle>Chronic Diseases</CardTitle>
              </CardHeader>
              <CardContent>
                {patient.chronicDiseases && patient.chronicDiseases.length > 0 ? (
                  <div className="space-y-2">
                    {patient.chronicDiseases.map((disease, index) => (
                      <div key={index} className="p-2 bg-gray-50 rounded">
                        <p className="font-medium">{disease}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No chronic disease records found.</p>
                )}
              </CardContent>
            </Card>

            {/* Surgeries */}
            <Card>
              <CardHeader>
                <CardTitle>Surgery History</CardTitle>
              </CardHeader>
              <CardContent>
                {patient.surgeries && patient.surgeries.length > 0 ? (
                  <div className="space-y-3">
                    {patient.surgeries.map((surgery, index) => (
                      <div key={index} className="border-l-4 border-blue-500 pl-3">
                        <p className="font-medium">{surgery.name}</p>
                        <p className="text-sm text-gray-600">{formatDate(surgery.date)}</p>
                        <p className="text-sm">{surgery.hospital}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No surgery history found.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="examinations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Examination Records</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Complaint</TableHead>
                    <TableHead>Diagnosis</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patientExaminations.map((exam) => (
                    <TableRow key={exam.id}>
                      <TableCell>{formatDateTime(exam.date)}</TableCell>
                      <TableCell>{exam.doctor}</TableCell>
                      <TableCell>{exam.complaint}</TableCell>
                      <TableCell>{exam.diagnosis}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <FileText className="h-4 w-4 mr-1" />
                          Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lab-results" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lab Results</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Test Name</TableHead>
                    <TableHead>Result</TableHead>
                    <TableHead>Reference Range</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patientLabResults.map((result) => (
                    <TableRow key={result.id}>
                      <TableCell>{formatDate(result.date)}</TableCell>
                      <TableCell>{result.testName}</TableCell>
                      <TableCell>
                        {result.results.map((item, index) => (
                          <div key={index}>
                            {item.parameter}: {item.value} {item.unit}
                          </div>
                        ))}
                      </TableCell>
                      <TableCell>
                        {result.results.map((item, index) => (
                          <div key={index}>
                            {item.normalRange}
                          </div>
                        ))}
                      </TableCell>
                      <TableCell>
                        <Badge variant={result.status === 'Normal' ? 'success' : 'critical'}>
                          {result.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Prescription History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {patientPrescriptions.map((prescription) => (
                  <div key={prescription.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-medium">Dr. {prescription.doctor}</p>
                        <p className="text-sm text-gray-600">{formatDate(prescription.date)}</p>
                      </div>
                      <Badge variant="outline">{prescription.status}</Badge>
                    </div>
                    <div className="space-y-2">
                      {prescription.medications.map((med, index) => (
                        <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                          <Pill className="h-4 w-4 text-gray-400" />
                          <div className="flex-1">
                            <p className="font-medium">{med.name}</p>
                            <p className="text-sm text-gray-600">{med.dosage} - {med.frequency}</p>
                          </div>
                          <span className="text-sm text-gray-500">{med.duration}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Documents and Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No documents uploaded yet.</p>
                <Button className="mt-4">
                  <Download className="h-4 w-4 mr-2" />
                  Upload Document
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}