"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Package, TrendingDown, Network, Settings, Plus, Trash2, Save, Calendar, DollarSign, AlertTriangle, Router, CheckCircle, Circle, Edit, Download, Upload, FileSpreadsheet, AlertCircle, CheckCircle2 } from 'lucide-react'

interface ActiveProduct {
  id: string
  projectTitle: string
  contractDate: string
  endDate: string
  revenue: string
}

interface ChurnProduct {
  id: string
  product: string
  churnDate: string
  reason: string
}

interface ConnectivityProduct {
  id: string
  product: string
  alproNote: string
}

interface ConfigurationProduct {
  id: string
  productId: string
  product: string
  configNote: string
}

export default function ProdukSolusiPage() {
  const [activeTab, setActiveTab] = useState("active")
  const [completionPercentage, setCompletionPercentage] = useState(0)
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isEditMode, setIsEditMode] = useState(false)

  const [activeProducts, setActiveProducts] = useState<ActiveProduct[]>([
    {
      id: "1",
      projectTitle: "Digital Certification",
      contractDate: "2022-01-12",
      endDate: "2024-01-12",
      revenue: "20"
    },
    {
      id: "2",
      projectTitle: "Contact Center",
      contractDate: "2022-01-25",
      endDate: "2025-01-25",
      revenue: "10"
    },
    {
      id: "3",
      projectTitle: "VPN IP",
      contractDate: "2022-06-26",
      endDate: "2025-06-26",
      revenue: "1.5"
    }
  ])

  const [churnProducts, setChurnProducts] = useState<ChurnProduct[]>([
    {
      id: "1",
      product: "Astinet",
      churnDate: "2023-01-01",
      reason: "Beralih ke kompetitor dengan harga yang lebih murah"
    },
    {
      id: "2",
      product: "HSI B2B",
      churnDate: "2023-03-04",
      reason: "Tidak digunakan lagi"
    }
  ])

  const [connectivityProducts, setConnectivityProducts] = useState<ConnectivityProduct[]>([
    {
      id: "conn1",
      product: "VPN IP",
      alproNote: "(ODP xxx-xxx-xx) connect to Router Mikrotik Pelanggan"
    },
    {
      id: "conn2",
      product: "HSI B2B",
      alproNote: "(ODP xxx-xxx-xx) Wifi Config On"
    }
  ])

  const [configurationProducts, setConfigurationProducts] = useState<ConfigurationProduct[]>([
    {
      id: "1",
      productId: "conn1",
      product: "VPN IP",
      configNote: `Konfigurasi VPN IP PT.XXX:
• RP/0/RSP0/CPU0:PE-D5-KBL-VPN#sho run int Gio/7/0/1.3408
• interface GigabitEthernet0/7/0/1.3408
• description 300106899-002935436? MM_IPVPN PT.XXX
• bandwidth 64
• service-policy input rate_limit_64k
• service-policy output rate_limit_64k
• vrf BL_LHBU.s
• ipv4 address 172.25.142.33 255.255.255.252
• encapsulation dot1q 3408)`
    }
  ])

  // Calculate completion percentage
  useEffect(() => {
    const totalSections = 4
    const completedSections = [
      activeProducts.some(p => p.projectTitle && p.contractDate),
      churnProducts.some(p => p.product && p.churnDate),
      connectivityProducts.some(p => p.product && p.alproNote),
      configurationProducts.some(p => p.product && p.configNote)
    ].filter(Boolean).length

    setCompletionPercentage((completedSections / totalSections) * 100)
  }, [activeProducts, churnProducts, connectivityProducts, configurationProducts])

  // Export to Excel
  const exportToExcel = async () => {
    try {
      // Dynamic import to avoid SSR issues
      const XLSX = await import('xlsx')
      
      // Create workbook
      const wb = XLSX.utils.book_new()

      // Active Products Sheet
      const activeProductsData = [
        ['No', 'Project Title', 'Date of Contract', 'End of Contract', 'Total Rev Ytd 2023 (IDR M)'],
        ...activeProducts.map((product, index) => [
          index + 1,
          product.projectTitle,
          product.contractDate,
          product.endDate,
          product.revenue
        ])
      ]
      const activeWs = XLSX.utils.aoa_to_sheet(activeProductsData)
      XLSX.utils.book_append_sheet(wb, activeWs, 'Active Products')

      // Churn History Sheet
      const churnData = [
        ['No', 'Product', 'Date of Churn', 'Reason'],
        ...churnProducts.map((product, index) => [
          index + 1,
          product.product,
          product.churnDate,
          product.reason
        ])
      ]
      const churnWs = XLSX.utils.aoa_to_sheet(churnData)
      XLSX.utils.book_append_sheet(wb, churnWs, 'Churn History')

      // Connectivity Sheet
      const connectivityData = [
        ['No', 'Product', 'Alpro Note', 'Configuration Status'],
        ...connectivityProducts.map((product, index) => [
          index + 1,
          product.product,
          product.alproNote,
          hasConfiguration(product.id) ? 'Configured' : 'Not Configured'
        ])
      ]
      const connectivityWs = XLSX.utils.aoa_to_sheet(connectivityData)
      XLSX.utils.book_append_sheet(wb, connectivityWs, 'Connectivity')

      // Configuration Sheet
      const configurationData = [
        ['No', 'Product', 'Configuration Note'],
        ...configurationProducts.map((product, index) => [
          index + 1,
          product.product,
          product.configNote
        ])
      ]
      const configWs = XLSX.utils.aoa_to_sheet(configurationData)
      XLSX.utils.book_append_sheet(wb, configWs, 'Configuration')

      // Save file
      const fileName = `Produk_Solusi_TelkomGroup_${new Date().toISOString().split('T')[0]}.xlsx`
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

      // Active Products Template
      const activeTemplate = [
        ['No', 'Project Title', 'Date of Contract (YYYY-MM-DD)', 'End of Contract (YYYY-MM-DD)', 'Total Rev Ytd 2023 (IDR M)'],
        [1, 'Digital Certification', '2022-01-12', '2024-01-12', '20'],
        [2, 'Contact Center', '2022-01-25', '2025-01-25', '10'],
        ['', '(Tambahkan data di baris ini)', '', '', '']
      ]
      const activeWs = XLSX.utils.aoa_to_sheet(activeTemplate)
      XLSX.utils.book_append_sheet(wb, activeWs, 'Active Products')

      // Churn History Template
      const churnTemplate = [
        ['No', 'Product', 'Date of Churn (YYYY-MM-DD)', 'Reason'],
        [1, 'Astinet', '2023-01-01', 'Beralih ke kompetitor dengan harga yang lebih murah'],
        [2, 'HSI B2B', '2023-03-04', 'Tidak digunakan lagi'],
        ['', '(Tambahkan data di baris ini)', '', '']
      ]
      const churnWs = XLSX.utils.aoa_to_sheet(churnTemplate)
      XLSX.utils.book_append_sheet(wb, churnWs, 'Churn History')

      // Connectivity Template
      const connectivityTemplate = [
        ['No', 'Product', 'Alpro Note'],
        [1, 'VPN IP', '(ODP xxx-xxx-xx) connect to Router Mikrotik Pelanggan'],
        [2, 'HSI B2B', '(ODP xxx-xxx-xx) Wifi Config On'],
        ['', '(Tambahkan data di baris ini)', '']
      ]
      const connectivityWs = XLSX.utils.aoa_to_sheet(connectivityTemplate)
      XLSX.utils.book_append_sheet(wb, connectivityWs, 'Connectivity')

      // Configuration Template
      const configTemplate = [
        ['No', 'Product', 'Configuration Note'],
        [1, 'VPN IP', 'Konfigurasi VPN IP PT.XXX:\n• RP/0/RSP0/CPU0:PE-D5-KBL-VPN#sho run int Gio/7/0/1.3408\n• interface GigabitEthernet0/7/0/1.3408'],
        ['', '(Tambahkan data di baris ini)', '']
      ]
      const configWs = XLSX.utils.aoa_to_sheet(configTemplate)
      XLSX.utils.book_append_sheet(wb, configWs, 'Configuration')

      XLSX.writeFile(wb, 'Template_Produk_Solusi_TelkomGroup.xlsx')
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

      let importedCount = 0

      // Import Active Products
      if (workbook.SheetNames.includes('Active Products')) {
        const worksheet = workbook.Sheets['Active Products']
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[]
        
        const newActiveProducts: ActiveProduct[] = []
        for (let i = 1; i < jsonData.length; i++) {
          const row = jsonData[i]
          if (row[1] && row[1] !== '(Tambahkan data di baris ini)') {
            newActiveProducts.push({
              id: Date.now().toString() + i,
              projectTitle: row[1] || '',
              contractDate: row[2] || '',
              endDate: row[3] || '',
              revenue: row[4]?.toString() || ''
            })
            importedCount++
          }
        }
        if (newActiveProducts.length > 0) {
          setActiveProducts(newActiveProducts)
        }
      }

      // Import Churn History
      if (workbook.SheetNames.includes('Churn History')) {
        const worksheet = workbook.Sheets['Churn History']
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[]
        
        const newChurnProducts: ChurnProduct[] = []
        for (let i = 1; i < jsonData.length; i++) {
          const row = jsonData[i]
          if (row[1] && row[1] !== '(Tambahkan data di baris ini)') {
            newChurnProducts.push({
              id: Date.now().toString() + i,
              product: row[1] || '',
              churnDate: row[2] || '',
              reason: row[3] || ''
            })
            importedCount++
          }
        }
        if (newChurnProducts.length > 0) {
          setChurnProducts(newChurnProducts)
        }
      }

      // Import Connectivity
      if (workbook.SheetNames.includes('Connectivity')) {
        const worksheet = workbook.Sheets['Connectivity']
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[]
        
        const newConnectivityProducts: ConnectivityProduct[] = []
        for (let i = 1; i < jsonData.length; i++) {
          const row = jsonData[i]
          if (row[1] && row[1] !== '(Tambahkan data di baris ini)') {
            newConnectivityProducts.push({
              id: `conn${Date.now()}${i}`,
              product: row[1] || '',
              alproNote: row[2] || ''
            })
            importedCount++
          }
        }
        if (newConnectivityProducts.length > 0) {
          setConnectivityProducts(newConnectivityProducts)
        }
      }

      // Import Configuration
      if (workbook.SheetNames.includes('Configuration')) {
        const worksheet = workbook.Sheets['Configuration']
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[]
        
        const newConfigurationProducts: ConfigurationProduct[] = []
        for (let i = 1; i < jsonData.length; i++) {
          const row = jsonData[i]
          if (row[1] && row[1] !== '(Tambahkan data di baris ini)') {
            // Find matching connectivity product
            const matchingConnectivity = connectivityProducts.find(conn => conn.product === row[1])
            newConfigurationProducts.push({
              id: Date.now().toString() + i,
              productId: matchingConnectivity?.id || '',
              product: row[1] || '',
              configNote: row[2] || ''
            })
            importedCount++
          }
        }
        if (newConfigurationProducts.length > 0) {
          setConfigurationProducts(newConfigurationProducts)
        }
      }

      setUploadStatus({ 
        type: 'success', 
        message: `Berhasil mengimport ${importedCount} data dari Excel!` 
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

  // Check if connectivity product has configuration
  const hasConfiguration = (connectivityId: string) => {
    return configurationProducts.some(config => config.productId === connectivityId)
  }

  // Get configuration for connectivity product
  const getConfiguration = (connectivityId: string) => {
    return configurationProducts.find(config => config.productId === connectivityId)
  }

  // Get available connectivity products for configuration dropdown
  const getAvailableConnectivityProducts = () => {
    return connectivityProducts.filter(conn => conn.product.trim() !== "")
  }

  const addActiveProduct = () => {
    const newProduct: ActiveProduct = {
      id: Date.now().toString(),
      projectTitle: "",
      contractDate: "",
      endDate: "",
      revenue: ""
    }
    setActiveProducts([...activeProducts, newProduct])
  }

  const removeActiveProduct = (id: string) => {
    setActiveProducts(activeProducts.filter(p => p.id !== id))
  }

  const updateActiveProduct = (id: string, field: keyof ActiveProduct, value: string) => {
    setActiveProducts(activeProducts.map(p => p.id === id ? { ...p, [field]: value } : p))
  }

  const addChurnProduct = () => {
    const newProduct: ChurnProduct = {
      id: Date.now().toString(),
      product: "",
      churnDate: "",
      reason: ""
    }
    setChurnProducts([...churnProducts, newProduct])
  }

  const removeChurnProduct = (id: string) => {
    setChurnProducts(churnProducts.filter(p => p.id !== id))
  }

  const updateChurnProduct = (id: string, field: keyof ChurnProduct, value: string) => {
    setChurnProducts(churnProducts.map(p => p.id === id ? { ...p, [field]: value } : p))
  }

  const addConnectivityProduct = () => {
    const newProduct: ConnectivityProduct = {
      id: `conn${Date.now()}`,
      product: "",
      alproNote: ""
    }
    setConnectivityProducts([...connectivityProducts, newProduct])
  }

  const removeConnectivityProduct = (id: string) => {
    // Also remove related configurations
    setConfigurationProducts(configurationProducts.filter(config => config.productId !== id))
    setConnectivityProducts(connectivityProducts.filter(p => p.id !== id))
  }

  const updateConnectivityProduct = (id: string, field: keyof ConnectivityProduct, value: string) => {
    setConnectivityProducts(connectivityProducts.map(p => p.id === id ? { ...p, [field]: value } : p))
    
    // Update related configuration product name if exists
    if (field === "product") {
      setConfigurationProducts(configurationProducts.map(config => 
        config.productId === id ? { ...config, product: value } : config
      ))
    }
  }

  const addConfigurationForConnectivity = (connectivityId: string) => {
    const connectivityProduct = connectivityProducts.find(p => p.id === connectivityId)
    if (!connectivityProduct) return

    // Check if configuration already exists
    const existingConfig = getConfiguration(connectivityId)
    if (existingConfig) {
      // If exists, just switch to configuration tab and focus on that config
      setActiveTab("configuration")
      return
    }

    const newConfig: ConfigurationProduct = {
      id: Date.now().toString(),
      productId: connectivityId,
      product: connectivityProduct.product,
      configNote: ""
    }
    setConfigurationProducts([...configurationProducts, newConfig])
    setActiveTab("configuration") // Switch to configuration tab
  }

  const editConfigurationForConnectivity = (connectivityId: string) => {
    setActiveTab("configuration")
    // Could add scroll to specific configuration logic here
  }

  const addConfigurationProduct = () => {
    const availableProducts = getAvailableConnectivityProducts()
    if (availableProducts.length === 0) return

    const newProduct: ConfigurationProduct = {
      id: Date.now().toString(),
      productId: "",
      product: "",
      configNote: ""
    }
    setConfigurationProducts([...configurationProducts, newProduct])
  }

  const removeConfigurationProduct = (id: string) => {
    setConfigurationProducts(configurationProducts.filter(p => p.id !== id))
  }

  const updateConfigurationProduct = (id: string, field: keyof ConfigurationProduct, value: string) => {
    if (field === "productId") {
      const selectedConnectivity = connectivityProducts.find(p => p.id === value)
      setConfigurationProducts(configurationProducts.map(p => 
        p.id === id ? { 
          ...p, 
          productId: value, 
          product: selectedConnectivity?.product || "" 
        } : p
      ))
    } else {
      setConfigurationProducts(configurationProducts.map(p => p.id === id ? { ...p, [field]: value } : p))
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
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Produk & Solusi TelkomGroup</h1>
                  <p className="text-sm text-gray-500">Kelola produk dan layanan yang digunakan pelanggan</p>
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
                          Import Data dari Excel
                        </DialogTitle>
                        <DialogDescription>
                          Upload file Excel untuk mengimport data produk dan solusi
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
                            <div>
                              <strong>Sheet "Active Products":</strong>
                              <ul className="list-disc list-inside ml-4 mt-1">
                                <li>Kolom A: No (angka)</li>
                                <li>Kolom B: Project Title (teks)</li>
                                <li>Kolom C: Date of Contract (format: YYYY-MM-DD)</li>
                                <li>Kolom D: End of Contract (format: YYYY-MM-DD)</li>
                                <li>Kolom E: Total Revenue (angka)</li>
                              </ul>
                            </div>
                            <div>
                              <strong>Sheet "Churn History":</strong>
                              <ul className="list-disc list-inside ml-4 mt-1">
                                <li>Kolom A: No (angka)</li>
                                <li>Kolom B: Product (teks)</li>
                                <li>Kolom C: Date of Churn (format: YYYY-MM-DD)</li>
                                <li>Kolom D: Reason (teks)</li>
                              </ul>
                            </div>
                            <div>
                              <strong>Sheet "Connectivity":</strong>
                              <ul className="list-disc list-inside ml-4 mt-1">
                                <li>Kolom A: No (angka)</li>
                                <li>Kolom B: Product (teks)</li>
                                <li>Kolom C: Alpro Note (teks)</li>
                              </ul>
                            </div>
                            <div>
                              <strong>Sheet "Configuration":</strong>
                              <ul className="list-disc list-inside ml-4 mt-1">
                                <li>Kolom A: No (angka)</li>
                                <li>Kolom B: Product (harus sama dengan nama di Connectivity)</li>
                                <li>Kolom C: Configuration Note (teks)</li>
                              </ul>
                            </div>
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
                    className="bg-red-600 hover:bg-red-700"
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
                      className="bg-red-600 hover:bg-red-700"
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
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white p-1 rounded-lg shadow-sm">
            <TabsTrigger
              value="active"
              className="flex items-center space-x-2 data-[state=active]:bg-red-50 data-[state=active]:text-red-700"
            >
              <Package className="w-4 h-4" />
              <span>Produk Aktif</span>
            </TabsTrigger>
            <TabsTrigger
              value="churn"
              className="flex items-center space-x-2 data-[state=active]:bg-red-50 data-[state=active]:text-red-700"
            >
              <TrendingDown className="w-4 h-4" />
              <span>Churn History</span>
            </TabsTrigger>
            <TabsTrigger
              value="connectivity"
              className="flex items-center space-x-2 data-[state=active]:bg-red-50 data-[state=active]:text-red-700"
            >
              <Network className="w-4 h-4" />
              <span>Connectivity</span>
              {connectivityProducts.some(p => hasConfiguration(p.id)) && (
                <Badge variant="secondary" className="ml-1 bg-green-100 text-green-700 text-xs">
                  {configurationProducts.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="configuration"
              className="flex items-center space-x-2 data-[state=active]:bg-red-50 data-[state=active]:text-red-700"
            >
              <Settings className="w-4 h-4" />
              <span>Konfigurasi</span>
              {configurationProducts.length > 0 && (
                <Badge variant="secondary" className="ml-1 bg-blue-100 text-blue-700 text-xs">
                  {configurationProducts.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Active Products */}
          <TabsContent value="active" className="space-y-6">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <Package className="w-5 h-5 text-red-600" />
                      Detail Active Telkom Products/Services
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      Daftar produk dan layanan Telkom yang sedang aktif digunakan
                    </p>
                  </div>
                  {isEditMode && (
                    <Button onClick={addActiveProduct} size="sm" className="bg-red-600 hover:bg-red-700">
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
                      <TableRow className="bg-gradient-to-r from-red-500 to-pink-500">
                        <TableHead className="text-white font-semibold w-16">No</TableHead>
                        <TableHead className="text-white font-semibold">Project Title</TableHead>
                        <TableHead className="text-white font-semibold">Date of Contract</TableHead>
                        <TableHead className="text-white font-semibold">End of Contract</TableHead>
                        <TableHead className="text-white font-semibold">Total Rev Ytd 2023 (IDR M)</TableHead>
                        <TableHead className="text-white font-semibold w-16">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {activeProducts.map((product, index) => (
                        <TableRow key={product.id} className="hover:bg-gray-50">
                          <TableCell className="font-medium text-center">{index + 1}</TableCell>
                          <TableCell>
                            {isEditMode ? (
                              <Input
                                value={product.projectTitle}
                                onChange={(e) => updateActiveProduct(product.id, "projectTitle", e.target.value)}
                                placeholder="Nama project/produk"
                                className="border-gray-200 focus:border-red-500"
                              />
                            ) : (
                              <div className="px-3 py-2">
                                <span className="text-gray-900 font-medium">{product.projectTitle || '-'}</span>
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              {isEditMode ? (
                                <Input
                                  type="date"
                                  value={product.contractDate}
                                  onChange={(e) => updateActiveProduct(product.id, "contractDate", e.target.value)}
                                  className="border-gray-200 focus:border-red-500"
                                />
                              ) : (
                                <div className="px-3 py-2">
                                  <span className="text-gray-900 font-medium">{product.contractDate || '-'}</span>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              {isEditMode ? (
                                <Input
                                  type="date"
                                  value={product.endDate}
                                  onChange={(e) => updateActiveProduct(product.id, "endDate", e.target.value)}
                                  className="border-gray-200 focus:border-red-500"
                                />
                              ) : (
                                <div className="px-3 py-2">
                                  <span className="text-gray-900 font-medium">{product.endDate || '-'}</span>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <DollarSign className="w-4 h-4 text-gray-400" />
                              {isEditMode ? (
                                <Input
                                  type="number"
                                  value={product.revenue}
                                  onChange={(e) => updateActiveProduct(product.id, "revenue", e.target.value)}
                                  placeholder="0"
                                  className="border-gray-200 focus:border-red-500"
                                />
                              ) : (
                                <div className="px-3 py-2">
                                  <span className="text-gray-900 font-medium">{product.revenue || '-'}</span>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            {isEditMode && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeActiveProduct(product.id)}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 2: Churn History */}
          <TabsContent value="churn" className="space-y-6">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <TrendingDown className="w-5 h-5 text-orange-600" />
                      Detail Product Churn History
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      Riwayat produk yang sudah tidak digunakan beserta alasannya
                    </p>
                  </div>
                  <Button onClick={addChurnProduct} size="sm" className="bg-orange-600 hover:bg-orange-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Churn
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gradient-to-r from-orange-500 to-red-500">
                        <TableHead className="text-white font-semibold w-16">No</TableHead>
                        <TableHead className="text-white font-semibold">Product</TableHead>
                        <TableHead className="text-white font-semibold">Date of Churn</TableHead>
                        <TableHead className="text-white font-semibold">Reason</TableHead>
                        <TableHead className="text-white font-semibold w-16">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {churnProducts.map((product, index) => (
                        <TableRow key={product.id} className="hover:bg-gray-50">
                          <TableCell className="font-medium text-center">{index + 1}</TableCell>
                          <TableCell>
                            <Input
                              value={product.product}
                              onChange={(e) => updateChurnProduct(product.id, "product", e.target.value)}
                              placeholder="Nama produk"
                              className="border-gray-200 focus:border-orange-500"
                            />
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <AlertTriangle className="w-4 h-4 text-orange-400" />
                              <Input
                                type="date"
                                value={product.churnDate}
                                onChange={(e) => updateChurnProduct(product.id, "churnDate", e.target.value)}
                                className="border-gray-200 focus:border-orange-500"
                              />
                            </div>
                          </TableCell>
                          <TableCell>
                            <Textarea
                              value={product.reason}
                              onChange={(e) => updateChurnProduct(product.id, "reason", e.target.value)}
                              placeholder="Alasan churn..."
                              className="border-gray-200 focus:border-orange-500 min-h-[60px]"
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeChurnProduct(product.id)}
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
          </TabsContent>

          {/* Tab 3: Connectivity */}
          <TabsContent value="connectivity" className="space-y-6">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <Network className="w-5 h-5 text-blue-600" />
                      List of Connectivity and Alpro in Customer
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      Informasi konektivitas dan catatan Alpro untuk setiap produk
                    </p>
                  </div>
                  <Button onClick={addConnectivityProduct} size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Connectivity
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gradient-to-r from-blue-500 to-purple-500">
                        <TableHead className="text-white font-semibold w-16">No</TableHead>
                        <TableHead className="text-white font-semibold">Product</TableHead>
                        <TableHead className="text-white font-semibold">Alpro Note</TableHead>
                        <TableHead className="text-white font-semibold w-24">Status</TableHead>
                        <TableHead className="text-white font-semibold w-32">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {connectivityProducts.map((product, index) => (
                        <TableRow key={product.id} className="hover:bg-gray-50">
                          <TableCell className="font-medium text-center">{index + 1}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {hasConfiguration(product.id) ? (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                              ) : (
                                <Circle className="w-4 h-4 text-gray-300" />
                              )}
                              <Input
                                value={product.product}
                                onChange={(e) => updateConnectivityProduct(product.id, "product", e.target.value)}
                                placeholder="Nama produk"
                                className="border-gray-200 focus:border-blue-500"
                              />
                            </div>
                          </TableCell>
                          <TableCell>
                            <Textarea
                              value={product.alproNote}
                              onChange={(e) => updateConnectivityProduct(product.id, "alproNote", e.target.value)}
                              placeholder="Catatan Alpro..."
                              className="border-gray-200 focus:border-blue-500 min-h-[60px]"
                            />
                          </TableCell>
                          <TableCell>
                            {hasConfiguration(product.id) ? (
                              <Badge variant="secondary" className="bg-green-100 text-green-700">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Configured
                              </Badge>
                            ) : product.product.trim() !== "" ? (
                              <Badge variant="outline" className="border-gray-300 text-gray-600">
                                <Circle className="w-3 h-3 mr-1" />
                                Not Configured
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="border-gray-200 text-gray-400">
                                <Circle className="w-3 h-3 mr-1" />
                                Pending
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {hasConfiguration(product.id) ? (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => editConfigurationForConnectivity(product.id)}
                                  className="text-blue-600 border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                                >
                                  <Edit className="w-3 h-3 mr-1" />
                                  Edit
                                </Button>
                              ) : (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => addConfigurationForConnectivity(product.id)}
                                  className="text-green-600 border-green-200 hover:bg-green-50 hover:text-green-700"
                                  disabled={product.product.trim() === ""}
                                >
                                  <Settings className="w-3 h-3 mr-1" />
                                  Config
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeConnectivityProduct(product.id)}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 4: Configuration */}
          <TabsContent value="configuration" className="space-y-6">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <Settings className="w-5 h-5 text-green-600" />
                      Connectivity Product Configuration (If Any)
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      Detail konfigurasi teknis untuk produk connectivity
                    </p>
                  </div>
                  <Button 
                    onClick={addConfigurationProduct} 
                    size="sm" 
                    className="bg-green-600 hover:bg-green-700"
                    disabled={getAvailableConnectivityProducts().length === 0}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Konfigurasi
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {getAvailableConnectivityProducts().length === 0 ? (
                  <div className="text-center py-8">
                    <Network className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Belum Ada Produk Connectivity</h3>
                    <p className="text-gray-500 mb-4">
                      Tambahkan produk di tab Connectivity terlebih dahulu untuk membuat konfigurasi
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => setActiveTab("connectivity")}
                      className="border-blue-200 text-blue-600 hover:bg-blue-50"
                    >
                      <Network className="w-4 h-4 mr-2" />
                      Ke Tab Connectivity
                    </Button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gradient-to-r from-green-500 to-teal-500">
                          <TableHead className="text-white font-semibold w-16">No</TableHead>
                          <TableHead className="text-white font-semibold">Product</TableHead>
                          <TableHead className="text-white font-semibold">Configuration Note</TableHead>
                          <TableHead className="text-white font-semibold w-16">Aksi</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {configurationProducts.map((product, index) => (
                          <TableRow key={product.id} className="hover:bg-gray-50">
                            <TableCell className="font-medium text-center">{index + 1}</TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <Router className="w-4 h-4 text-green-500" />
                                {product.productId ? (
                                  <div className="flex items-center space-x-2">
                                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                                      {product.product}
                                    </Badge>
                                    <span className="text-xs text-gray-500">
                                      (dari Connectivity)
                                    </span>
                                  </div>
                                ) : (
                                  <Select
                                    value={product.productId}
                                    onValueChange={(value) => updateConfigurationProduct(product.id, "productId", value)}
                                  >
                                    <SelectTrigger className="border-gray-200 focus:border-green-500">
                                      <SelectValue placeholder="Pilih produk connectivity" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {getAvailableConnectivityProducts()
                                        .filter(conn => !configurationProducts.some(config => config.productId === conn.id && config.id !== product.id))
                                        .map((conn) => (
                                        <SelectItem key={conn.id} value={conn.id}>
                                          {conn.product}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Textarea
                                value={product.configNote}
                                onChange={(e) => updateConfigurationProduct(product.id, "configNote", e.target.value)}
                                placeholder="Detail konfigurasi teknis..."
                                className="border-gray-200 focus:border-green-500 min-h-[120px] font-mono text-sm"
                              />
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeConfigurationProduct(product.id)}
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
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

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
            <Button className="bg-red-600 hover:bg-red-700 px-6">
              <Save className="w-4 h-4 mr-2" />
              Simpan Semua Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
