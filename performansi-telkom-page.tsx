"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Activity, Plus, Trash2, Save, Calendar, AlertTriangle, Clock, Target, Download, Upload, FileSpreadsheet, AlertCircle, CheckCircle2, Edit } from 'lucide-react'

interface PerformanceRecord {
  id: string
  reportDate: string
  serviceName: string
  hardComplaint: string
  urgency: string
  slg: string
  problemDescription: string
}

export default function PerformansiTelkomPage() {
  const [completionPercentage, setCompletionPercentage] = useState(0)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isEditMode, setIsEditMode] = useState(false)

  const [performanceRecords, setPerformanceRecords] = useState<PerformanceRecord[]>([
    {
      id: "1",
      reportDate: "2023-08-20",
      serviceName: "VPN IP",
      hardComplaint: "Yes",
      urgency: "Super Emergency",
      slg: "98%",
      problemDescription: "Mati Total Fisik"
    },
    {
      id: "2",
      reportDate: "2023-08-20",
      serviceName: "Astinet",
      hardComplaint: "No",
      urgency: "Normal",
      slg: "97%",
      problemDescription: "Mati Total Logic"
    },
    {
      id: "3",
      reportDate: "2023-08-22",
      serviceName: "HSI B2B",
      hardComplaint: "Yes",
      urgency: "Hard",
      slg: "95%",
      problemDescription: "Mati Total Logic"
    }
  ])

  // Calculate completion percentage
  useEffect(() => {
    const totalFields = performanceRecords.length * 7
    const filledFields = performanceRecords.reduce((count, record) => {
      return count + Object.values(record).filter(value => value && value !== '').length - 1 // -1 for id
    }, 0)
    setCompletionPercentage(totalFields > 0 ? (filledFields / totalFields) * 100 : 0)
  }, [performanceRecords])

  // Export to Excel
  const exportToExcel = async () => {
    try {
      const XLSX = await import('xlsx')
      const wb = XLSX.utils.book_new()

      const data = [
        ['No', 'Report Date', 'Service Name', 'Hard Complaint', 'Urgency', 'SLG', 'Problem Description'],
        ...performanceRecords.map((record, index) => [
          index + 1,
          record.reportDate,
          record.serviceName,
          record.hardComplaint,
          record.urgency,
          record.slg,
          record.problemDescription
        ])
      ]

      const ws = XLSX.utils.aoa_to_sheet(data)
      XLSX.utils.book_append_sheet(wb, ws, 'Performance Telkom')

      const fileName = `Performansi_Layanan_Telkom_${new Date().toISOString().split('T')[0]}.xlsx`
      XLSX.writeFile(wb, fileName)

      setUploadStatus({ type: 'success', message: 'Data berhasil diexport ke Excel!' })
    } catch (error) {
      setUploadStatus({ type: 'error', message: 'Gagal mengexport data ke Excel.' })
    }
  }

  // Download Template Excel
  const downloadTemplate = async () => {
    try {
      const XLSX = await import('xlsx')
      const wb = XLSX.utils.book_new()

      const template = [
        ['No', 'Report Date (YYYY-MM-DD)', 'Service Name', 'Hard Complaint (Yes/No)', 'Urgency', 'SLG (%)', 'Problem Description'],
        [1, '2023-08-20', 'VPN IP', 'Yes', 'Super Emergency', '98%', 'Mati Total Fisik'],
        [2, '2023-08-20', 'Astinet', 'No', 'Normal', '97%', 'Mati Total Logic'],
        ['', '(Tambahkan data di baris ini)', '', '', '', '', '']
      ]

      const ws = XLSX.utils.aoa_to_sheet(template)
      XLSX.utils.book_append_sheet(wb, ws, 'Template')

      XLSX.writeFile(wb, 'Template_Performansi_Layanan_Telkom.xlsx')
    } catch (error) {
      setUploadStatus({ type: 'error', message: 'Gagal mendownload template.' })
    }
  }

  // Import from Excel
  const importFromExcel = async (file: File) => {
    try {
      const XLSX = await import('xlsx')
      const data = await file.arrayBuffer()
      const workbook = XLSX.read(data)
      const worksheet = workbook.Sheets[workbook.SheetNames[0]]
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[]

      const newRecords: PerformanceRecord[] = []
      for (let i = 1; i < jsonData.length; i++) {
        const row = jsonData[i]
        if (row[1] && row[1] !== '(Tambahkan data di baris ini)') {
          newRecords.push({
            id: Date.now().toString() + i,
            reportDate: row[1] || '',
            serviceName: row[2] || '',
            hardComplaint: row[3] || '',
            urgency: row[4] || '',
            slg: row[5] || '',
            problemDescription: row[6] || ''
          })
        }
      }

      if (newRecords.length > 0) {
        setPerformanceRecords(newRecords)
        setUploadStatus({ 
          type: 'success', 
          message: `Berhasil mengimport ${newRecords.length} data dari Excel!` 
        })
      }
      setUploadDialogOpen(false)
    } catch (error) {
      setUploadStatus({ 
        type: 'error', 
        message: 'Gagal mengimport data. Pastikan format Excel sesuai template.' 
      })
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      importFromExcel(file)
    }
  }

  const addRecord = () => {
    const newRecord: PerformanceRecord = {
      id: Date.now().toString(),
      reportDate: "",
      serviceName: "",
      hardComplaint: "",
      urgency: "",
      slg: "",
      problemDescription: ""
    }
    setPerformanceRecords([...performanceRecords, newRecord])
  }

  const removeRecord = (id: string) => {
    setPerformanceRecords(performanceRecords.filter(record => record.id !== id))
  }

  const updateRecord = (id: string, field: keyof PerformanceRecord, value: string) => {
    setPerformanceRecords(performanceRecords.map(record => 
      record.id === id ? { ...record, [field]: value } : record
    ))
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency.toLowerCase()) {
      case 'super emergency': return 'bg-red-100 text-red-800 border-red-200'
      case 'hard': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'normal': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getSLGColor = (slg: string) => {
    const percentage = parseInt(slg.replace('%', ''))
    if (percentage >= 98) return 'text-green-600'
    if (percentage >= 95) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-pink-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Performansi Layanan Produk Telkom</h1>
                  <p className="text-sm text-gray-500">Monitoring dan evaluasi kinerja layanan produk Telkom</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{Math.round(completionPercentage)}% Selesai</p>
                  <p className="text-xs text-gray-500">Progress pengisian</p>
                </div>
                <div className="w-16">
                  <Progress value={completionPercentage} className="h-2" />
                </div>
              </div>

              {/* Export/Import Buttons - only show in view mode */}
              {!isEditMode && (
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={exportToExcel}
                    className="border-green-200 text-green-700 hover:bg-green-50"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export Excel
                  </Button>

                  <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="border-blue-200 text-blue-700 hover:bg-blue-50"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Import Excel
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <FileSpreadsheet className="w-5 h-5 text-blue-600" />
                          Import Data Performansi Layanan
                        </DialogTitle>
                        <DialogDescription>
                          Upload file Excel untuk mengimport data performansi layanan Telkom
                        </DialogDescription>
                      </DialogHeader>

                      <div className="space-y-4">
                        {/* Upload Status */}
                        {uploadStatus.type && (
                          <Alert className={uploadStatus.type === 'success' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
                            {uploadStatus.type === 'success' ? (
                              <CheckCircle2 className="h-4 w-4 text-green-600" />
                            ) : (
                              <AlertCircle className="h-4 w-4 text-red-600" />
                            )}
                            <AlertDescription className={uploadStatus.type === 'success' ? 'text-green-800' : 'text-red-800'}>
                              {uploadStatus.message}
                            </AlertDescription>
                          </Alert>
                        )}

                        {/* Download Template */}
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <h4 className="font-medium text-blue-900 mb-2">1. Download Template Excel</h4>
                          <p className="text-sm text-blue-700 mb-3">
                            Download template Excel dengan format yang benar untuk memudahkan pengisian data.
                          </p>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={downloadTemplate}
                            className="border-blue-300 text-blue-700 hover:bg-blue-100"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download Template
                          </Button>
                        </div>

                        {/* Format Rules */}
                        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                          <h4 className="font-medium text-yellow-900 mb-2">2. Aturan Format Excel</h4>
                          <div className="text-sm text-yellow-800 space-y-2">
                            <ul className="list-disc list-inside ml-4 space-y-1">
                              <li>Kolom A: No (nomor urut)</li>
                              <li>Kolom B: Report Date (format: YYYY-MM-DD)</li>
                              <li>Kolom C: Service Name (nama layanan)</li>
                              <li>Kolom D: Hard Complaint (Yes/No)</li>
                              <li>Kolom E: Urgency (Super Emergency/Hard/Normal)</li>
                              <li>Kolom F: SLG (persentase dengan %)</li>
                              <li>Kolom G: Problem Description (deskripsi masalah)</li>
                            </ul>
                          </div>
                        </div>

                        {/* File Upload */}
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <h4 className="font-medium text-gray-900 mb-2">3. Upload File Excel</h4>
                          <p className="text-sm text-gray-600 mb-3">
                            Pilih file Excel yang sudah diisi sesuai template dan aturan di atas.
                          </p>
                          <div className="flex items-center space-x-3">
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept=".xlsx,.xls"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                            <Button 
                              onClick={() => fileInputRef.current?.click()}
                              className="bg-blue-600 hover:bg-blue-700"
                            >
                              <Upload className="w-4 h-4 mr-2" />
                              Pilih File Excel
                            </Button>
                            <span className="text-sm text-gray-500">
                              Format: .xlsx, .xls
                            </span>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              )}

              {/* Edit/Save buttons */}
              <div className="flex items-center space-x-2">
                {!isEditMode ? (
                  <Button 
                    size="sm" 
                    onClick={() => setIsEditMode(true)}
                    className="bg-pink-600 hover:bg-pink-700"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                ) : (
                  <>
                    <Button 
                      variant="outline"
                      size="sm" 
                      onClick={() => setIsEditMode(false)}
                      className="border-gray-300"
                    >
                      Cancel
                    </Button>
                    <Button 
                      size="sm" 
                      className="bg-pink-600 hover:bg-pink-700"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Simpan
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-pink-600" />
                  Performansi Layanan dari Produk Telkom di PT.XXX
                </CardTitle>
                <p className="text-sm text-gray-500 mt-1">
                  Informasi mengenai Performansi layanan dari produk dan/atau Solusi yang digunakan oleh pelanggan berupa nama produk dan deskripsi performansi layanan kompetitor
                </p>
              </div>
              {isEditMode && (
                <Button onClick={addRecord} size="sm" className="bg-pink-600 hover:bg-pink-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Record
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-pink-500 to-purple-600">
                    <TableHead className="text-white font-semibold w-16">No</TableHead>
                    <TableHead className="text-white font-semibold">Report Date</TableHead>
                    <TableHead className="text-white font-semibold">Service Name</TableHead>
                    <TableHead className="text-white font-semibold">Hard Complaint</TableHead>
                    <TableHead className="text-white font-semibold">Urgency</TableHead>
                    <TableHead className="text-white font-semibold">SLG</TableHead>
                    <TableHead className="text-white font-semibold">Problem Description</TableHead>
                    {isEditMode && <TableHead className="text-white font-semibold w-16">Aksi</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {performanceRecords.map((record, index) => (
                    <TableRow key={record.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium text-center">{index + 1}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          {isEditMode ? (
                            <Input
                              type="date"
                              value={record.reportDate}
                              onChange={(e) => updateRecord(record.id, "reportDate", e.target.value)}
                              className="border-gray-200 focus:border-pink-500"
                            />
                          ) : (
                            <div className="px-3 py-2">
                              <span className="text-gray-900 font-medium">{record.reportDate || '-'}</span>
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Input
                            value={record.serviceName}
                            onChange={(e) => updateRecord(record.id, "serviceName", e.target.value)}
                            placeholder="Nama layanan"
                            className="border-gray-200 focus:border-pink-500"
                          />
                        ) : (
                          <div className="px-3 py-2">
                            <span className="text-gray-900 font-medium">{record.serviceName || '-'}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Select
                            value={record.hardComplaint}
                            onValueChange={(value) => updateRecord(record.id, "hardComplaint", value)}
                          >
                            <SelectTrigger className="border-gray-200 focus:border-pink-500">
                              <SelectValue placeholder="Pilih" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Yes">Yes</SelectItem>
                              <SelectItem value="No">No</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <div className="px-3 py-2">
                            <Badge variant="outline" className={record.hardComplaint === 'Yes' ? 'bg-red-100 text-red-800 border-red-200' : 'bg-green-100 text-green-800 border-green-200'}>
                              {record.hardComplaint || '-'}
                            </Badge>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Select
                            value={record.urgency}
                            onValueChange={(value) => updateRecord(record.id, "urgency", value)}
                          >
                            <SelectTrigger className="border-gray-200 focus:border-pink-500">
                              <SelectValue placeholder="Pilih urgency" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Super Emergency">Super Emergency</SelectItem>
                              <SelectItem value="Hard">Hard</SelectItem>
                              <SelectItem value="Normal">Normal</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <div className="px-3 py-2">
                            {record.urgency && (
                              <Badge variant="outline" className={getUrgencyColor(record.urgency)}>
                                {record.urgency}
                              </Badge>
                            )}
                            {!record.urgency && <span className="text-gray-500">-</span>}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <div className="flex items-center space-x-2">
                            <Target className="w-4 h-4 text-gray-400" />
                            <Input
                              value={record.slg}
                              onChange={(e) => updateRecord(record.id, "slg", e.target.value)}
                              placeholder="98%"
                              className="border-gray-200 focus:border-pink-500"
                            />
                          </div>
                        ) : (
                          <div className="px-3 py-2">
                            {record.slg && (
                              <div className={`text-sm font-medium ${getSLGColor(record.slg)}`}>
                                <div className="flex items-center space-x-2">
                                  <Target className="w-4 h-4" />
                                  <span>SLG: {record.slg}</span>
                                </div>
                              </div>
                            )}
                            {!record.slg && <span className="text-gray-500">-</span>}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Textarea
                            value={record.problemDescription}
                            onChange={(e) => updateRecord(record.id, "problemDescription", e.target.value)}
                            placeholder="Deskripsi masalah..."
                            className="border-gray-200 focus:border-pink-500 min-h-[60px]"
                          />
                        ) : (
                          <div className="px-3 py-2 max-w-xs">
                            <span className="text-gray-900">{record.problemDescription || '-'}</span>
                          </div>
                        )}
                      </TableCell>
                      {isEditMode && (
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeRecord(record.id)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="flex justify-between items-center mt-8 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Auto-save aktif</span>
              <span className="text-xs text-gray-400">• Terakhir disimpan 2 menit lalu</span>
            </div>
          </div>
          <div className="flex space-x-3">
            <Button className="bg-pink-600 hover:bg-pink-700 px-6">
              <Save className="w-4 h-4 mr-2" />
              Simpan Semua Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
