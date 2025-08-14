"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Download, Upload, Edit3, Eye, Save, Plus, Trash2, TrendingUp, DollarSign, Calendar, BarChart3 } from 'lucide-react'

interface FinancialData {
  id: string
  category: string
  item: string
  year2021: number
  year2022: number
  year2023: number
  unit: string
}

export default function FinancialStatementPage() {
  const [isEditMode, setIsEditMode] = useState(false)
  const [lastSaved, setLastSaved] = useState("15:30, 7 Jan 2025")
  const [financialData, setFinancialData] = useState<FinancialData[]>([
    {
      id: "1",
      category: "Pendapatan",
      item: "Pendapatan Usaha",
      year2021: 142500000000,
      year2022: 156800000000,
      year2023: 168900000000,
      unit: "Rupiah"
    },
    {
      id: "2",
      category: "Pendapatan",
      item: "Pendapatan Lain-lain",
      year2021: 8500000000,
      year2022: 9200000000,
      year2023: 10100000000,
      unit: "Rupiah"
    },
    {
      id: "3",
      category: "Beban",
      item: "Beban Operasional",
      year2021: 98500000000,
      year2022: 108200000000,
      year2023: 115600000000,
      unit: "Rupiah"
    },
    {
      id: "4",
      category: "Beban",
      item: "Beban Administrasi",
      year2021: 15200000000,
      year2022: 16800000000,
      year2023: 18200000000,
      unit: "Rupiah"
    },
    {
      id: "5",
      category: "Laba",
      item: "Laba Kotor",
      year2021: 37300000000,
      year2022: 41000000000,
      year2023: 45200000000,
      unit: "Rupiah"
    },
    {
      id: "6",
      category: "Laba",
      item: "EBITDA",
      year2021: 28500000000,
      year2022: 32200000000,
      year2023: 35800000000,
      unit: "Rupiah"
    }
  ])

  const [newItem, setNewItem] = useState({
    category: "",
    item: "",
    year2021: 0,
    year2022: 0,
    year2023: 0,
    unit: "Rupiah"
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const handleSave = () => {
    setLastSaved(new Date().toLocaleString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }))
    setIsEditMode(false)
  }

  const addNewItem = () => {
    if (newItem.category && newItem.item) {
      const newFinancialItem: FinancialData = {
        id: Date.now().toString(),
        ...newItem
      }
      setFinancialData([...financialData, newFinancialItem])
      setNewItem({
        category: "",
        item: "",
        year2021: 0,
        year2022: 0,
        year2023: 0,
        unit: "Rupiah"
      })
    }
  }

  const removeItem = (id: string) => {
    setFinancialData(financialData.filter(item => item.id !== id))
  }

  const updateItem = (id: string, field: keyof FinancialData, value: any) => {
    setFinancialData(financialData.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const categories = [...new Set(financialData.map(item => item.category))]
  const totalRevenue2023 = financialData
    .filter(item => item.category === "Pendapatan")
    .reduce((sum, item) => sum + item.year2023, 0)
  
  const totalExpenses2023 = financialData
    .filter(item => item.category === "Beban")
    .reduce((sum, item) => sum + item.year2023, 0)

  const netProfit2023 = totalRevenue2023 - totalExpenses2023

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Informasi Financial Statement PT. XXX</h1>
                <p className="text-gray-600">Laporan keuangan konsolidasian dengan data laba rugi multi-tahun</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                <Calendar className="w-3 h-3 mr-1" />
                Update: {lastSaved}
              </Badge>
              <Button
                variant={isEditMode ? "default" : "outline"}
                onClick={() => isEditMode ? handleSave() : setIsEditMode(true)}
                className={isEditMode ? "bg-amber-600 hover:bg-amber-700" : ""}
              >
                {isEditMode ? (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Simpan
                  </>
                ) : (
                  <>
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Total Pendapatan 2023</p>
                  <p className="text-2xl font-bold">{formatCurrency(totalRevenue2023)}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm font-medium">Total Beban 2023</p>
                  <p className="text-2xl font-bold">{formatCurrency(totalExpenses2023)}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-red-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Laba Bersih 2023</p>
                  <p className="text-2xl font-bold">{formatCurrency(netProfit2023)}</p>
                </div>
                <DollarSign className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Margin Laba</p>
                  <p className="text-2xl font-bold">
                    {totalRevenue2023 > 0 ? ((netProfit2023 / totalRevenue2023) * 100).toFixed(1) : 0}%
                  </p>
                </div>
                <BarChart3 className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="financial-data" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="financial-data">Data Keuangan</TabsTrigger>
            <TabsTrigger value="analysis">Analisis & Grafik</TabsTrigger>
          </TabsList>

          <TabsContent value="financial-data" className="space-y-6">
            {/* Action Buttons */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Manajemen Data Keuangan</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Upload className="w-4 h-4 mr-2" />
                      Import Excel
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export Excel
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Add New Item Form */}
            {isEditMode && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Tambah Item Keuangan Baru</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                    <Input
                      placeholder="Kategori"
                      value={newItem.category}
                      onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                    />
                    <Input
                      placeholder="Item"
                      value={newItem.item}
                      onChange={(e) => setNewItem({...newItem, item: e.target.value})}
                    />
                    <Input
                      type="number"
                      placeholder="2021"
                      value={newItem.year2021}
                      onChange={(e) => setNewItem({...newItem, year2021: Number(e.target.value)})}
                    />
                    <Input
                      type="number"
                      placeholder="2022"
                      value={newItem.year2022}
                      onChange={(e) => setNewItem({...newItem, year2022: Number(e.target.value)})}
                    />
                    <Input
                      type="number"
                      placeholder="2023"
                      value={newItem.year2023}
                      onChange={(e) => setNewItem({...newItem, year2023: Number(e.target.value)})}
                    />
                    <Button onClick={addNewItem} className="bg-amber-600 hover:bg-amber-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Tambah
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Financial Data Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Laporan Laba Rugi Konsolidasian</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-32">Kategori</TableHead>
                        <TableHead className="w-48">Item</TableHead>
                        <TableHead className="text-right">2021</TableHead>
                        <TableHead className="text-right">2022</TableHead>
                        <TableHead className="text-right">2023</TableHead>
                        <TableHead className="w-20">Unit</TableHead>
                        {isEditMode && <TableHead className="w-20">Aksi</TableHead>}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categories.map((category) => (
                        <>
                          <TableRow key={category} className="bg-gray-50">
                            <TableCell colSpan={isEditMode ? 7 : 6} className="font-semibold text-gray-900">
                              {category}
                            </TableCell>
                          </TableRow>
                          {financialData
                            .filter(item => item.category === category)
                            .map((item) => (
                              <TableRow key={item.id}>
                                <TableCell></TableCell>
                                <TableCell>
                                  {isEditMode ? (
                                    <Input
                                      value={item.item}
                                      onChange={(e) => updateItem(item.id, 'item', e.target.value)}
                                      className="border-0 p-0 h-auto"
                                    />
                                  ) : (
                                    item.item
                                  )}
                                </TableCell>
                                <TableCell className="text-right">
                                  {isEditMode ? (
                                    <Input
                                      type="number"
                                      value={item.year2021}
                                      onChange={(e) => updateItem(item.id, 'year2021', Number(e.target.value))}
                                      className="text-right"
                                    />
                                  ) : (
                                    formatCurrency(item.year2021)
                                  )}
                                </TableCell>
                                <TableCell className="text-right">
                                  {isEditMode ? (
                                    <Input
                                      type="number"
                                      value={item.year2022}
                                      onChange={(e) => updateItem(item.id, 'year2022', Number(e.target.value))}
                                      className="text-right"
                                    />
                                  ) : (
                                    formatCurrency(item.year2022)
                                  )}
                                </TableCell>
                                <TableCell className="text-right">
                                  {isEditMode ? (
                                    <Input
                                      type="number"
                                      value={item.year2023}
                                      onChange={(e) => updateItem(item.id, 'year2023', Number(e.target.value))}
                                      className="text-right"
                                    />
                                  ) : (
                                    formatCurrency(item.year2023)
                                  )}
                                </TableCell>
                                <TableCell>
                                  <Badge variant="outline" className="text-xs">
                                    {item.unit}
                                  </Badge>
                                </TableCell>
                                {isEditMode && (
                                  <TableCell>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => removeItem(item.id)}
                                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </TableCell>
                                )}
                              </TableRow>
                            ))}
                        </>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Analisis Keuangan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900">Tren Pendapatan</h3>
                    <div className="space-y-2">
                      {financialData
                        .filter(item => item.category === "Pendapatan")
                        .map((item) => (
                          <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <span className="text-sm font-medium">{item.item}</span>
                            <div className="text-right">
                              <div className="text-sm font-semibold">{formatCurrency(item.year2023)}</div>
                              <div className="text-xs text-gray-500">
                                {item.year2022 > 0 ? 
                                  `${((item.year2023 - item.year2022) / item.year2022 * 100).toFixed(1)}%` : 
                                  'N/A'
                                } vs 2022
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900">Analisis Profitabilitas</h3>
                    <div className="space-y-2">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Margin Laba Kotor</span>
                          <span className="text-sm font-semibold text-green-600">
                            {totalRevenue2023 > 0 ? 
                              ((financialData.find(item => item.item === "Laba Kotor")?.year2023 || 0) / totalRevenue2023 * 100).toFixed(1) : 0
                            }%
                          </span>
                        </div>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">EBITDA Margin</span>
                          <span className="text-sm font-semibold text-blue-600">
                            {totalRevenue2023 > 0 ? 
                              ((financialData.find(item => item.item === "EBITDA")?.year2023 || 0) / totalRevenue2023 * 100).toFixed(1) : 0
                            }%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Progress Indicator */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">Progress Pengisian Data</h3>
                <p className="text-sm text-gray-600">Data keuangan telah terisi dengan lengkap</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">75%</div>
                  <div className="text-sm text-gray-500">Selesai</div>
                </div>
                <Progress value={75} className="w-32 h-3" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
