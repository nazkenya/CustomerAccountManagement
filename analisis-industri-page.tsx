"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { BarChart3, Save, Download, Upload, FileSpreadsheet, AlertCircle, CheckCircle2, Shield, Users, TrendingUp, Zap, Target, Edit } from 'lucide-react'

interface PorterForce {
  id: string
  name: string
  level: string
  description: string
  icon: any
  color: string
}

export default function AnalisisIndustriPage() {
  const [completionPercentage, setCompletionPercentage] = useState(0)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isEditMode, setIsEditMode] = useState(false)

  const [porterForces, setPorterForces] = useState<PorterForce[]>([
    {
      id: "threat_new_entrants",
      name: "Threat of New Entrants",
      level: "Low",
      description: "Brand PT.XXX sudah cukup kuat untuk bersaing dengan pendatang-pendatang baru, berbanding lurus dengan demand produk PT.XXX yang cenderung semakin meningkat",
      icon: Shield,
      color: "from-blue-500 to-indigo-600"
    },
    {
      id: "threat_substitute",
      name: "Threat of Substitute",
      level: "High",
      description: "Sebagian besar produk PT.XXX dapat tergantikan dengan produk kompetitor",
      icon: Zap,
      color: "from-green-500 to-emerald-600"
    },
    {
      id: "bargaining_power_buyer",
      name: "Bargaining Power of Buyer",
      level: "High",
      description: "Mayoritas harga produk masih cenderung kompetitif dibandingkan dengan produk kompetitor",
      icon: Users,
      color: "from-purple-500 to-violet-600"
    },
    {
      id: "bargaining_power_supplier",
      name: "Bargaining Power of Supplier",
      level: "High",
      description: "Memiliki Kerjasama eksklusif dan dedicated dengan beberapa supplier",
      icon: TrendingUp,
      color: "from-orange-500 to-red-600"
    },
    {
      id: "rivalry_competitor",
      name: "Rivalry of Competitor",
      level: "Moderate",
      description: "PT.XXX memiliki banyak kompetitor, namun PT.XXX memiliki banyak customer dengan loyalitas tinggi",
      icon: Target,
      color: "from-teal-500 to-cyan-600"
    }
  ])

  // Calculate completion percentage
  useEffect(() => {
    const totalFields = porterForces.length * 2 // level and description for each force
    const filledFields = porterForces.reduce((count, force) => {
      return count + (force.level ? 1 : 0) + (force.description ? 1 : 0)
    }, 0)
    setCompletionPercentage(totalFields > 0 ? (filledFields / totalFields) * 100 : 0)
  }, [porterForces])

  // Export to Excel
  const exportToExcel = async () => {
    try {
      const XLSX = await import('xlsx')
      const wb = XLSX.utils.book_new()

      const data = [
        ['Porter\'s Five Forces', 'Level', 'Description'],
        ...porterForces.map(force => [
          force.name,
          force.level,
          force.description
        ])
      ]

      const ws = XLSX.utils.aoa_to_sheet(data)
      XLSX.utils.book_append_sheet(wb, ws, 'Porter Analysis')

      const fileName = `Analisis_Industri_Pelanggan_${new Date().toISOString().split('T')[0]}.xlsx`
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
        ['Porter\'s Five Forces', 'Level (Low/Moderate/High)', 'Description'],
        ['Threat of New Entrants', 'Low', 'Brand PT.XXX sudah cukup kuat untuk bersaing dengan pendatang-pendatang baru'],
        ['Threat of Substitute', 'High', 'Sebagian besar produk PT.XXX dapat tergantikan dengan produk kompetitor'],
        ['Bargaining Power of Buyer', 'High', 'Mayoritas harga produk masih cenderung kompetitif'],
        ['Bargaining Power of Supplier', 'High', 'Memiliki Kerjasama eksklusif dan dedicated dengan beberapa supplier'],
        ['Rivalry of Competitor', 'Moderate', 'PT.XXX memiliki banyak kompetitor, namun memiliki customer loyal']
      ]

      const ws = XLSX.utils.aoa_to_sheet(template)
      XLSX.utils.book_append_sheet(wb, ws, 'Template')

      XLSX.writeFile(wb, 'Template_Analisis_Industri_Pelanggan.xlsx')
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

      const updatedForces = [...porterForces]
      for (let i = 1; i < jsonData.length && i <= 5; i++) {
        const row = jsonData[i]
        if (row[1] && row[2]) {
          updatedForces[i-1] = {
            ...updatedForces[i-1],
            level: row[1],
            description: row[2]
          }
        }
      }

      setPorterForces(updatedForces)
      setUploadStatus({ 
        type: 'success', 
        message: 'Berhasil mengimport data analisis Porter\'s Five Forces!' 
      })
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

  const updateForce = (id: string, field: 'level' | 'description', value: string) => {
    setPorterForces(porterForces.map(force => 
      force.id === id ? { ...force, [field]: value } : force
    ))
  }

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      case 'moderate': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'high': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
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
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Analisis Industri Pelanggan</h1>
                  <p className="text-sm text-gray-500">Analisis berdasarkan Porter's Five Forces untuk keberlangsungan bisnis</p>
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
                          Import Data Analisis Industri
                        </DialogTitle>
                        <DialogDescription>
                          Upload file Excel untuk mengimport data analisis Porter's Five Forces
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
                              <li>Kolom A: Porter's Five Forces (jangan diubah)</li>
                              <li>Kolom B: Level (Low/Moderate/High)</li>
                              <li>Kolom C: Description (deskripsi analisis)</li>
                              <li>Urutan baris harus sesuai template</li>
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
                    className="bg-indigo-600 hover:bg-indigo-700"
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
                      className="bg-indigo-600 hover:bg-indigo-700"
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
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-600" />
                Analisis Industri Pelanggan PT. XXX
              </CardTitle>
              <p className="text-sm text-gray-500 mt-1">
                Berisi informasi Analisis Industri Pelanggan berdasarkan Porter's Five Forces berupa Threat of New Entrants, Threat of Substitute, Bargaining Power of Buyer, Bargaining Power of Supplier dan Rivalry of Competitor untuk menganalisa keberlangsungan bisnis pelanggan
              </p>
            </div>
          </CardHeader>
          <CardContent>
            {/* Summary Card - moved to top */}
            <Card className="mb-8 bg-gradient-to-r from-gray-50 to-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Ringkasan Analisis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">
                      {porterForces.filter(f => f.level === 'High').length}
                    </div>
                    <div className="text-sm text-gray-600">High Risk</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">
                      {porterForces.filter(f => f.level === 'Moderate').length}
                    </div>
                    <div className="text-sm text-gray-600">Moderate Risk</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {porterForces.filter(f => f.level === 'Low').length}
                    </div>
                    <div className="text-sm text-gray-600">Low Risk</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {porterForces.map((force, index) => {
                const IconComponent = force.icon
                return (
                  <Card key={force.id} className="border border-gray-200 overflow-hidden">
                    <div className={`bg-gradient-to-r ${force.color} p-4`}>
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white">{force.name}</h3>
                          <div className="flex items-center space-x-3 mt-2">
                            {isEditMode ? (
                              <Select
                                value={force.level}
                                onValueChange={(value) => updateForce(force.id, 'level', value)}
                              >
                                <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
                                  <SelectValue placeholder="Pilih level" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Low">Low</SelectItem>
                                  <SelectItem value="Moderate">Moderate</SelectItem>
                                  <SelectItem value="High">High</SelectItem>
                                </SelectContent>
                              </Select>
                            ) : (
                              <div className="w-40 px-3 py-2 bg-white/10 rounded-md border border-white/20">
                                <span className="text-white font-medium">{force.level || 'Not Set'}</span>
                              </div>
                            )}
                            {force.level && (
                              <Badge variant="secondary" className="bg-white/20 text-white border-white/20">
                                {force.level}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <Label className="text-sm font-medium text-gray-700">
                          Deskripsi Analisis
                        </Label>
                        {isEditMode ? (
                          <Textarea
                            value={force.description}
                            onChange={(e) => updateForce(force.id, 'description', e.target.value)}
                            placeholder={`Masukkan analisis untuk ${force.name}...`}
                            className="border-gray-200 focus:border-indigo-500 min-h-[100px]"
                          />
                        ) : (
                          <div className="px-3 py-3 bg-gray-50 rounded-md border border-gray-200 min-h-[100px]">
                            <span className="text-gray-900">{force.description || 'Belum ada deskripsi'}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Level: {force.level || 'Belum dipilih'}</span>
                          <span>{force.description.length}/500 karakter</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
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
            <Button className="bg-indigo-600 hover:bg-indigo-700 px-6">
              <Save className="w-4 h-4 mr-2" />
              Simpan Semua Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
