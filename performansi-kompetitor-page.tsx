"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { MessageSquare, Plus, Trash2, Save, Download, Upload, FileSpreadsheet, AlertCircle, CheckCircle2, ThumbsUp, ThumbsDown, Minus, Edit } from 'lucide-react'

interface CompetitorPerformance {
  id: string
  competitorName: string
  productName: string
  voc: string
  performanceDescription: string
}

export default function PerformansiKompetitorPage() {
  const [completionPercentage, setCompletionPercentage] = useState(0)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isEditMode, setIsEditMode] = useState(false)

  const [competitorPerformances, setCompetitorPerformances] = useState<CompetitorPerformance[]>([
    {
      id: "1",
      competitorName: "Icon Plus",
      productName: "Dedicated Connectivity",
      voc: "Negative",
      performanceDescription: "Apabila ada gangguan, penanganan agak lambat dari pihak Icon Plus"
    },
    {
      id: "2",
      competitorName: "SAP",
      productName: "ERP",
      voc: "Positive",
      performanceDescription: "Performansi SAP cukup baik"
    }
  ])

  // Calculate completion percentage
  useEffect(() => {
    const totalFields = competitorPerformances.length * 4
    const filledFields = competitorPerformances.reduce((count, performance) => {
      return count + Object.values(performance).filter(value => value && value !== '').length - 1 // -1 for id
    }, 0)
    setCompletionPercentage(totalFields > 0 ? (filledFields / totalFields) * 100 : 0)
  }, [competitorPerformances])

  // Export to Excel
  const exportToExcel = async () => {
    try {
      const XLSX = await import('xlsx')
      const wb = XLSX.utils.book_new()

      const data = [
        ['No', 'Nama Kompetitor', 'Nama Produk', 'VoC', 'Deskripsi Performansi Layanan Kompetitor'],
        ...competitorPerformances.map((performance, index) => [
          index + 1,
          performance.competitorName,
          performance.productName,
          performance.voc,
          performance.performanceDescription
        ])
      ]

      const ws = XLSX.utils.aoa_to_sheet(data)
      XLSX.utils.book_append_sheet(wb, ws, 'Competitor Performance')

      const fileName = `Performansi_Layanan_Kompetitor_${new Date().toISOString().split('T')[0]}.xlsx`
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
        ['No', 'Nama Kompetitor', 'Nama Produk', 'VoC (Positive/Negative/Neutral)', 'Deskripsi Performansi Layanan Kompetitor'],
        [1, 'Icon Plus', 'Dedicated Connectivity', 'Negative', 'Apabila ada gangguan, penanganan agak lambat dari pihak Icon Plus'],
        [2, 'SAP', 'ERP', 'Positive', 'Performansi SAP cukup baik'],
        ['', '(Tambahkan data di baris ini)', '', '', '']
      ]

      const ws = XLSX.utils.aoa_to_sheet(template)
      XLSX.utils.book_append_sheet(wb, ws, 'Template')

      XLSX.writeFile(wb, 'Template_Performansi_Layanan_Kompetitor.xlsx')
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

      const newPerformances: CompetitorPerformance[] = []
      for (let i = 1; i < jsonData.length; i++) {
        const row = jsonData[i]
        if (row[1] && row[1] !== '(Tambahkan data di baris ini)') {
          newPerformances.push({
            id: Date.now().toString() + i,
            competitorName: row[1] || '',
            productName: row[2] || '',
            voc: row[3] || '',
            performanceDescription: row[4] || ''
          })
        }
      }

      if (newPerformances.length > 0) {
        setCompetitorPerformances(newPerformances)
        setUploadStatus({ 
          type: 'success', 
          message: `Berhasil mengimport ${newPerformances.length} data dari Excel!` 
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

  const addPerformance = () => {
    const newPerformance: CompetitorPerformance = {
      id: Date.now().toString(),
      competitorName: "",
      productName: "",
      voc: "",
      performanceDescription: ""
    }
    setCompetitorPerformances([...competitorPerformances, newPerformance])
  }

  const removePerformance = (id: string) => {
    setCompetitorPerformances(competitorPerformances.filter(performance => performance.id !== id))
  }

  const updatePerformance = (id: string, field: keyof CompetitorPerformance, value: string) => {
    setCompetitorPerformances(competitorPerformances.map(performance => 
      performance.id === id ? { ...performance, [field]: value } : performance
    ))
  }

  const getVoCColor = (voc: string) => {
    switch (voc.toLowerCase()) {
      case 'positive': return 'bg-green-100 text-green-800 border-green-200'
      case 'negative': return 'bg-red-100 text-red-800 border-red-200'
      case 'neutral': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getVoCIcon = (voc: string) => {
    switch (voc.toLowerCase()) {
      case 'positive': return <ThumbsUp className="w-4 h-4" />
      case 'negative': return <ThumbsDown className="w-4 h-4" />
      case 'neutral': return <Minus className="w-4 h-4" />
      default: return <MessageSquare className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Performansi Layanan Kompetitor</h1>
                  <p className="text-sm text-gray-500">Evaluasi kinerja produk dan layanan kompetitor berdasarkan Voice of Customer</p>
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
                          Import Data Performansi Kompetitor
                        </DialogTitle>
                        <DialogDescription>
                          Upload file Excel untuk mengimport data performansi layanan kompetitor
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
                              <li>Kolom B: Nama Kompetitor</li>
                              <li>Kolom C: Nama Produk</li>
                              <li>Kolom D: VoC (Positive/Negative/Neutral)</li>
                              <li>Kolom E: Deskripsi Performansi Layanan Kompetitor</li>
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
                    className="bg-emerald-600 hover:bg-emerald-700"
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
                      className="bg-emerald-600 hover:bg-emerald-700"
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
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                  Performansi Layanan dari Produk/Solusi Kompetitor di PT.XXX
                </CardTitle>
                <p className="text-sm text-gray-500 mt-1">
                  Informasi mengenai Performansi layanan dari produk dan/atau Solusi Kompetitor yang digunakan oleh pelanggan berupa nama produk dan deskripsi performansi layanan kompetitor
                </p>
              </div>
              {isEditMode && (
                <Button onClick={addPerformance} size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Data
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {/* VoC Summary - moved to top */}
            <Card className="mb-6 bg-gradient-to-r from-gray-50 to-emerald-50 border-emerald-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Ringkasan Voice of Customer</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600 flex items-center justify-center space-x-2">
                      <ThumbsUp className="w-6 h-6" />
                      <span>{competitorPerformances.filter(p => p.voc === 'Positive').length}</span>
                    </div>
                    <div className="text-sm text-gray-600">Positive</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-600 flex items-center justify-center space-x-2">
                      <Minus className="w-6 h-6" />
                      <span>{competitorPerformances.filter(p => p.voc === 'Neutral').length}</span>
                    </div>
                    <div className="text-sm text-gray-600">Neutral</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600 flex items-center justify-center space-x-2">
                      <ThumbsDown className="w-6 h-6" />
                      <span>{competitorPerformances.filter(p => p.voc === 'Negative').length}</span>
                    </div>
                    <div className="text-sm text-gray-600">Negative</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-emerald-500 to-teal-600">
                    <TableHead className="text-white font-semibold w-16">No</TableHead>
                    <TableHead className="text-white font-semibold">Nama Kompetitor</TableHead>
                    <TableHead className="text-white font-semibold">Nama Produk</TableHead>
                    <TableHead className="text-white font-semibold">VoC</TableHead>
                    <TableHead className="text-white font-semibold">Deskripsi Performansi Layanan Kompetitor</TableHead>
                    <TableHead className="text-white font-semibold w-16">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {competitorPerformances.map((performance, index) => (
                    <TableRow key={performance.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium text-center">{index + 1}</TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Input
                            value={performance.competitorName}
                            onChange={(e) => updatePerformance(performance.id, "competitorName", e.target.value)}
                            placeholder="Nama kompetitor"
                            className="border-gray-200 focus:border-emerald-500"
                          />
                        ) : (
                          <div className="px-3 py-2">
                            <span className="text-gray-900 font-medium">{performance.competitorName || '-'}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Input
                            value={performance.productName}
                            onChange={(e) => updatePerformance(performance.id, "productName", e.target.value)}
                            placeholder="Nama produk"
                            className="border-gray-200 focus:border-emerald-500"
                          />
                        ) : (
                          <div className="px-3 py-2">
                            <span className="text-gray-900 font-medium">{performance.productName || '-'}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Select
                            value={performance.voc}
                            onValueChange={(value) => updatePerformance(performance.id, "voc", value)}
                          >
                            <SelectTrigger className="border-gray-200 focus:border-emerald-500">
                              <SelectValue placeholder="Pilih VoC" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Positive">Positive</SelectItem>
                              <SelectItem value="Negative">Negative</SelectItem>
                              <SelectItem value="Neutral">Neutral</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <div className="px-3 py-2">
                            {performance.voc && (
                              <Badge variant="outline" className={getVoCColor(performance.voc)}>
                                <div className="flex items-center space-x-1">
                                  {getVoCIcon(performance.voc)}
                                  <span>{performance.voc}</span>
                                </div>
                              </Badge>
                            )}
                            {!performance.voc && <span className="text-gray-500">-</span>}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Textarea
                            value={performance.performanceDescription}
                            onChange={(e) => updatePerformance(performance.id, "performanceDescription", e.target.value)}
                            placeholder="Deskripsi performansi layanan kompetitor..."
                            className="border-gray-200 focus:border-emerald-500 min-h-[80px]"
                          />
                        ) : (
                          <div className="px-3 py-2">
                            <span className="text-gray-900 font-medium">{performance.performanceDescription || '-'}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removePerformance(performance.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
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
            <Button className="bg-emerald-600 hover:bg-emerald-700 px-6">
              <Save className="w-4 h-4 mr-2" />
              Simpan Semua Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
