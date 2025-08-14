"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Users, Plus, Trash2, Save, Calendar, DollarSign, Download, Upload, FileSpreadsheet, AlertCircle, CheckCircle2, Edit } from 'lucide-react'

interface CompetitorProduct {
  id: string
  competitor: string
  productService: string
  endOfContract: string
  totalRevenue: string
}

export default function ProdukKompetitorPage() {
  const [completionPercentage, setCompletionPercentage] = useState(0)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isEditMode, setIsEditMode] = useState(false)

  const [competitorProducts, setCompetitorProducts] = useState<CompetitorProduct[]>([
    {
      id: "1",
      competitor: "Icon Plus",
      productService: "Dedicated Connectivity",
      endOfContract: "2024-01-12",
      totalRevenue: "20"
    },
    {
      id: "2",
      competitor: "SAP",
      productService: "ERP",
      endOfContract: "2025-01-25",
      totalRevenue: "10"
    }
  ])

  // Calculate completion percentage
  useEffect(() => {
    const totalFields = competitorProducts.length * 4
    const filledFields = competitorProducts.reduce((count, product) => {
      return count + Object.values(product).filter(value => value && value !== '').length - 1 // -1 for id
    }, 0)
    setCompletionPercentage(totalFields > 0 ? (filledFields / totalFields) * 100 : 0)
  }, [competitorProducts])

  // Export to Excel
  const exportToExcel = async () => {
    try {
      const XLSX = await import('xlsx')
      const wb = XLSX.utils.book_new()

      const data = [
        ['No', 'Competitor', "Competitor's Product/Services", 'End of Contract', 'Total Rev Ytd 2023 (IDR M)'],
        ...competitorProducts.map((product, index) => [
          index + 1,
          product.competitor,
          product.productService,
          product.endOfContract,
          product.totalRevenue
        ])
      ]

      const ws = XLSX.utils.aoa_to_sheet(data)
      XLSX.utils.book_append_sheet(wb, ws, 'Competitor Products')

      const fileName = `Produk_Solusi_Kompetitor_${new Date().toISOString().split('T')[0]}.xlsx`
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
        ['No', 'Competitor', "Competitor's Product/Services", 'End of Contract (YYYY-MM-DD)', 'Total Rev Ytd 2023 (IDR M)'],
        [1, 'Icon Plus', 'Dedicated Connectivity', '2024-01-12', '20'],
        [2, 'SAP', 'ERP', '2025-01-25', '10'],
        ['', '(Tambahkan data di baris ini)', '', '', '']
      ]

      const ws = XLSX.utils.aoa_to_sheet(template)
      XLSX.utils.book_append_sheet(wb, ws, 'Template')

      XLSX.writeFile(wb, 'Template_Produk_Solusi_Kompetitor.xlsx')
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

      const newProducts: CompetitorProduct[] = []
      for (let i = 1; i < jsonData.length; i++) {
        const row = jsonData[i]
        if (row[1] && row[1] !== '(Tambahkan data di baris ini)') {
          newProducts.push({
            id: Date.now().toString() + i,
            competitor: row[1] || '',
            productService: row[2] || '',
            endOfContract: row[3] || '',
            totalRevenue: row[4]?.toString() || ''
          })
        }
      }

      if (newProducts.length > 0) {
        setCompetitorProducts(newProducts)
        setUploadStatus({ 
          type: 'success', 
          message: `Berhasil mengimport ${newProducts.length} data dari Excel!` 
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

  const addProduct = () => {
    const newProduct: CompetitorProduct = {
      id: Date.now().toString(),
      competitor: "",
      productService: "",
      endOfContract: "",
      totalRevenue: ""
    }
    setCompetitorProducts([...competitorProducts, newProduct])
  }

  const removeProduct = (id: string) => {
    setCompetitorProducts(competitorProducts.filter(product => product.id !== id))
  }

  const updateProduct = (id: string, field: keyof CompetitorProduct, value: string) => {
    setCompetitorProducts(competitorProducts.map(product => 
      product.id === id ? { ...product, [field]: value } : product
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
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Produk & Solusi Kompetitor</h1>
                  <p className="text-sm text-gray-500">Informasi produk dan solusi yang digunakan dari kompetitor</p>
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
                          Import Data Produk Kompetitor
                        </DialogTitle>
                        <DialogDescription>
                          Upload file Excel untuk mengimport data produk dan solusi kompetitor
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
                              <li>Kolom C: Competitor's Product/Services (produk/layanan)</li>
                              <li>Kolom D: End of Contract (format: YYYY-MM-DD)</li>
                              <li>Kolom E: Total Rev Ytd 2023 (IDR M) (angka)</li>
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
                    className="bg-teal-600 hover:bg-teal-700"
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
                      className="bg-teal-600 hover:bg-teal-700"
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
                  <Users className="w-5 h-5 text-teal-600" />
                  Produk dan/atau Solusi Kompetitor di PT.XXX
                </CardTitle>
                <p className="text-sm text-gray-500 mt-1">
                  Informasi mengenai Produk dan/atau Solusi yang digunakan oleh pelanggan berupa nama produk dan deskripsi produk
                </p>
              </div>
              {isEditMode && (
                <Button onClick={addProduct} size="sm" className="bg-teal-600 hover:bg-teal-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Produk
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-teal-500 to-cyan-600">
                    <TableHead className="text-white font-semibold w-16">No</TableHead>
                    <TableHead className="text-white font-semibold">Competitor</TableHead>
                    <TableHead className="text-white font-semibold">Competitor's Product/Services</TableHead>
                    <TableHead className="text-white font-semibold">End of Contract</TableHead>
                    <TableHead className="text-white font-semibold">Total Rev Ytd 2023 (IDR M)</TableHead>
                    <TableHead className="text-white font-semibold w-16">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {competitorProducts.map((product, index) => (
                    <TableRow key={product.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium text-center">{index + 1}</TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Input
                            value={product.competitor}
                            onChange={(e) => updateProduct(product.id, "competitor", e.target.value)}
                            placeholder="Nama kompetitor"
                            className="border-gray-200 focus:border-teal-500"
                          />
                        ) : (
                          <div className="px-3 py-2">
                            <span className="text-gray-900 font-medium">{product.competitor || '-'}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <Input
                            value={product.productService}
                            onChange={(e) => updateProduct(product.id, "productService", e.target.value)}
                            placeholder="Produk/layanan kompetitor"
                            className="border-gray-200 focus:border-teal-500"
                          />
                        ) : (
                          <div className="px-3 py-2">
                            <span className="text-gray-900 font-medium">{product.productService || '-'}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <Input
                              type="date"
                              value={product.endOfContract}
                              onChange={(e) => updateProduct(product.id, "endOfContract", e.target.value)}
                              className="border-gray-200 focus:border-teal-500"
                            />
                          </div>
                        ) : (
                          <div className="px-3 py-2">
                            <span className="text-gray-900 font-medium">{product.endOfContract || '-'}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditMode ? (
                          <div className="flex items-center space-x-2">
                            <DollarSign className="w-4 h-4 text-gray-400" />
                            <Input
                              type="number"
                              value={product.totalRevenue}
                              onChange={(e) => updateProduct(product.id, "totalRevenue", e.target.value)}
                              placeholder="0"
                              className="border-gray-200 focus:border-teal-500"
                            />
                          </div>
                        ) : (
                          <div className="px-3 py-2">
                            <span className="text-gray-900 font-medium">{product.totalRevenue || '-'}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeProduct(product.id)}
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
            <Button className="bg-teal-600 hover:bg-teal-700 px-6">
              <Save className="w-4 h-4 mr-2" />
              Simpan Semua Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
