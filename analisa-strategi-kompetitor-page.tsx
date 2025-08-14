"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Target, Plus, Trash2, Save, Download, Upload, FileSpreadsheet, AlertCircle, CheckCircle2, Edit, TrendingUp } from 'lucide-react'

interface CompetitorStrategy {
  id: string
  competitor: string
  businessStrategy: string
}

export default function AnalisaStrategiKompetitorPage() {
  const [completionPercentage, setCompletionPercentage] = useState(0)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isEditMode, setIsEditMode] = useState(false)

  const [competitorStrategies, setCompetitorStrategies] = useState<CompetitorStrategy[]>([
    {
      id: "1",
      competitor: "Icon Plus",
      businessStrategy: "Fokus pada layanan dedicated connectivity dengan harga kompetitif dan customer service yang responsif untuk menarik pelanggan enterprise"
    },
    {
      id: "2",
      competitor: "SAP",
      businessStrategy: "Mengembangkan solusi ERP terintegrasi dengan teknologi cloud dan AI untuk meningkatkan efisiensi operasional klien"
    },
    {
      id: "3",
      competitor: "Microsoft",
      businessStrategy: "Strategi ekosistem terintegrasi dengan menggabungkan productivity tools, cloud services, dan AI untuk menciptakan vendor lock-in yang kuat"
    }
  ])

  // Calculate completion percentage
  useEffect(() => {
    const totalFields = competitorStrategies.length * 2 // competitor and businessStrategy for each entry
    const filledFields = competitorStrategies.reduce((count, strategy) => {
      return count + (strategy.competitor ? 1 : 0) + (strategy.businessStrategy ? 1 : 0)
    }, 0)
    setCompletionPercentage(totalFields > 0 ? (filledFields / totalFields) * 100 : 0)
  }, [competitorStrategies])

  // Export to Excel
  const exportToExcel = async () => {
    try {
      const XLSX = await import('xlsx')
      const wb = XLSX.utils.book_new()

      const data = [
        ['No', 'Competitor', 'Business Strategy'],
        ...competitorStrategies.map((strategy, index) => [
          index + 1,
          strategy.competitor,
          strategy.businessStrategy
        ])
      ]

      const ws = XLSX.utils.aoa_to_sheet(data)
      XLSX.utils.book_append_sheet(wb, ws, 'Competitor Strategy')

      const fileName = `Analisa_Strategi_Kompetitor_${new Date().toISOString().split('T')[0]}.xlsx`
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
        ['No', 'Competitor', 'Business Strategy'],
        [1, 'Icon Plus', 'Fokus pada layanan dedicated connectivity dengan harga kompetitif'],
        [2, 'SAP', 'Mengembangkan solusi ERP terintegrasi dengan teknologi cloud dan AI'],
        [3, 'Microsoft', 'Strategi ekosistem terintegrasi dengan productivity tools dan cloud services'],
        ['', '(Tambahkan data di baris ini)', '']
      ]

      const ws = XLSX.utils.aoa_to_sheet(template)
      XLSX.utils.book_append_sheet(wb, ws, 'Template')

      XLSX.writeFile(wb, 'Template_Analisa_Strategi_Kompetitor.xlsx')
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

      const newStrategies: CompetitorStrategy[] = []
      for (let i = 1; i < jsonData.length; i++) {
        const row = jsonData[i]
        if (row[1] && row[1] !== '(Tambahkan data di baris ini)') {
          newStrategies.push({
            id: Date.now().toString() + i,
            competitor: row[1] || '',
            businessStrategy: row[2] || ''
          })
        }
      }

      if (newStrategies.length > 0) {
        setCompetitorStrategies(newStrategies)
        setUploadStatus({ 
          type: 'success', 
          message: `Berhasil mengimport ${newStrategies.length} data dari Excel!` 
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

  const addStrategy = () => {
    const newStrategy: CompetitorStrategy = {
      id: Date.now().toString(),
      competitor: "",
      businessStrategy: ""
    }
    setCompetitorStrategies([...competitorStrategies, newStrategy])
  }

  const removeStrategy = (id: string) => {
    setCompetitorStrategies(competitorStrategies.filter(strategy => strategy.id !== id))
  }

  const updateStrategy = (id: string, field: keyof CompetitorStrategy, value: string) => {
    setCompetitorStrategies(competitorStrategies.map(strategy => 
      strategy.id === id ? { ...strategy, [field]: value } : strategy
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Analisa Strategi Kompetitor</h1>
                  <p className="text-sm text-gray-500">Analisis mendalam terhadap strategi bisnis yang diterapkan oleh kompetitor</p>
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
                          Import Data Analisa Strategi Kompetitor
                        </DialogTitle>
                        <DialogDescription>
                          Upload file Excel untuk mengimport data analisa strategi kompetitor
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
                              <li>Kolom B: Competitor (nama kompetitor)</li>
                              <li>Kolom C: Business Strategy (strategi bisnis kompetitor)</li>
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
                    className="bg-violet-600 hover:bg-violet-700"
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
                      className="bg-violet-600 hover:bg-violet-700"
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
                  <Target className="w-5 h-5 text-violet-600" />
                  Analisa Strategi Kompetitor di PT.XXX
                </CardTitle>
                <p className="text-sm text-gray-500 mt-1">
                  Berisi informasi mengenai analisa strategi kompetitor yang beroperasi di industri yang sama atau memiliki produk/layanan yang dapat menjadi substitusi
                </p>
              </div>
              {isEditMode && (
                <Button onClick={addStrategy} size="sm" className="bg-violet-600 hover:bg-violet-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Strategi
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {/* Strategy Summary */}
            <Card className="mb-6 bg-gradient-to-r from-gray-50 to-violet-50 border-violet-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-violet-600" />
                  Ringkasan Analisa
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-violet-600">
                      {competitorStrategies.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Kompetitor</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {competitorStrategies.filter(s => s.businessStrategy.trim() !== '').length}
                    </div>
                    <div className="text-sm text-gray-600">Strategi Teranalisa</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-violet-500 to-purple-600">
                    <TableHead className="text-white font-semibold w-16">No</TableHead>
                    <TableHead className="text-white font-semibold">Competitor</TableHead>
                    <TableHead className="text-white font-semibold">Business Strategy</TableHead>
                    {isEditMode && <TableHead className="text-white font-semibold w-16">Aksi</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {competitorStrategies.map((strategy, index) => (
                    <TableRow key={strategy.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium text-center">{index + 1}</TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Input
                            value={strategy.competitor}
                            onChange={(e) => updateStrategy(strategy.id, "competitor", e.target.value)}
                            placeholder="Nama kompetitor"
                            className="border-gray-200 focus:border-violet-500"
                          />
                        ) : (
                          <div className="px-3 py-2">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center">
                                <Target className="w-4 h-4 text-violet-600" />
                              </div>
                              <span className="text-gray-900 font-medium">{strategy.competitor || '-'}</span>
                            </div>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Textarea
                            value={strategy.businessStrategy}
                            onChange={(e) => updateStrategy(strategy.id, "businessStrategy", e.target.value)}
                            placeholder="Deskripsi strategi bisnis kompetitor..."
                            className="border-gray-200 focus:border-violet-500 min-h-[100px]"
                          />
                        ) : (
                          <div className="px-3 py-2">
                            <div className="text-gray-900 leading-relaxed">
                              {strategy.businessStrategy || '-'}
                            </div>
                            {strategy.businessStrategy && (
                              <div className="mt-2">
                                <Badge variant="outline" className="bg-violet-50 text-violet-700 border-violet-200">
                                  {strategy.businessStrategy.length} karakter
                                </Badge>
                              </div>
                            )}
                          </div>
                        )}
                      </TableCell>
                      {isEditMode && (
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeStrategy(strategy.id)}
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

            {competitorStrategies.length === 0 && (
              <div className="text-center py-8">
                <Target className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Belum Ada Data Strategi Kompetitor</h3>
                <p className="text-gray-500 mb-4">
                  Mulai tambahkan analisa strategi kompetitor untuk mendapatkan insight yang lebih baik
                </p>
                {isEditMode && (
                  <Button 
                    onClick={addStrategy}
                    className="bg-violet-600 hover:bg-violet-700"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Strategi Pertama
                  </Button>
                )}
              </div>
            )}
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
            <Button className="bg-violet-600 hover:bg-violet-700 px-6">
              <Save className="w-4 h-4 mr-2" />
              Simpan Semua Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
