"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, TrendingUp, AlertTriangle, Target, Zap, Download, Upload, Edit3, Save, Plus, Trash2, ChevronUp, ChevronDown, Calendar, BarChart3 } from 'lucide-react'

interface SwotItem {
  id: string
  category: 'strengths' | 'weaknesses' | 'opportunities' | 'threats'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  priority: number
}

export default function SwotAnalysisPage() {
  const [isEditMode, setIsEditMode] = useState(false)
  const [lastSaved, setLastSaved] = useState("14:45, 7 Jan 2025")
  const [swotData, setSwotData] = useState<SwotItem[]>([
    {
      id: "1",
      category: "strengths",
      title: "Brand Recognition yang Kuat",
      description: "PT XXX memiliki brand recognition yang kuat di pasar domestik dengan tingkat kepercayaan pelanggan yang tinggi",
      impact: "high",
      priority: 1
    },
    {
      id: "2",
      category: "strengths",
      title: "Jaringan Distribusi Luas",
      description: "Memiliki jaringan distribusi yang mencakup seluruh Indonesia dengan partner strategis",
      impact: "high",
      priority: 2
    },
    {
      id: "3",
      category: "weaknesses",
      title: "Ketergantungan pada Pasar Domestik",
      description: "Masih sangat bergantung pada pasar domestik dengan ekspor yang terbatas",
      impact: "medium",
      priority: 1
    },
    {
      id: "4",
      category: "opportunities",
      title: "Ekspansi ke Pasar Digital",
      description: "Peluang besar untuk mengembangkan platform digital dan e-commerce",
      impact: "high",
      priority: 1
    },
    {
      id: "5",
      category: "threats",
      title: "Kompetisi dari Pemain Global",
      description: "Ancaman dari kompetitor global yang masuk ke pasar Indonesia",
      impact: "high",
      priority: 1
    }
  ])

  const [newItem, setNewItem] = useState({
    category: 'strengths' as SwotItem['category'],
    title: '',
    description: '',
    impact: 'medium' as SwotItem['impact']
  })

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
    if (newItem.title && newItem.description) {
      const categoryItems = swotData.filter(item => item.category === newItem.category)
      const maxPriority = categoryItems.length > 0 ? Math.max(...categoryItems.map(item => item.priority)) : 0
      
      const newSwotItem: SwotItem = {
        id: Date.now().toString(),
        ...newItem,
        priority: maxPriority + 1
      }
      setSwotData([...swotData, newSwotItem])
      setNewItem({
        category: 'strengths',
        title: '',
        description: '',
        impact: 'medium'
      })
    }
  }

  const removeItem = (id: string) => {
    setSwotData(swotData.filter(item => item.id !== id))
  }

  const updateItem = (id: string, field: keyof SwotItem, value: any) => {
    setSwotData(swotData.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const movePriority = (id: string, direction: 'up' | 'down') => {
    const item = swotData.find(i => i.id === id)
    if (!item) return

    const categoryItems = swotData.filter(i => i.category === item.category).sort((a, b) => a.priority - b.priority)
    const currentIndex = categoryItems.findIndex(i => i.id === id)
    
    if (direction === 'up' && currentIndex > 0) {
      const targetItem = categoryItems[currentIndex - 1]
      updateItem(id, 'priority', targetItem.priority)
      updateItem(targetItem.id, 'priority', item.priority)
    } else if (direction === 'down' && currentIndex < categoryItems.length - 1) {
      const targetItem = categoryItems[currentIndex + 1]
      updateItem(id, 'priority', targetItem.priority)
      updateItem(targetItem.id, 'priority', item.priority)
    }
  }

  const getSwotConfig = (category: SwotItem['category']) => {
    const configs = {
      strengths: {
        title: 'Strengths (Kekuatan)',
        subtitle: 'Faktor internal positif',
        icon: TrendingUp,
        color: 'text-green-600',
        bgColor: 'bg-green-100',
        borderColor: 'border-green-200',
        cardBg: 'bg-green-50'
      },
      weaknesses: {
        title: 'Weaknesses (Kelemahan)',
        subtitle: 'Faktor internal negatif',
        icon: AlertTriangle,
        color: 'text-red-600',
        bgColor: 'bg-red-100',
        borderColor: 'border-red-200',
        cardBg: 'bg-red-50'
      },
      opportunities: {
        title: 'Opportunities (Peluang)',
        subtitle: 'Faktor eksternal positif',
        icon: Target,
        color: 'text-blue-600',
        bgColor: 'bg-blue-100',
        borderColor: 'border-blue-200',
        cardBg: 'bg-blue-50'
      },
      threats: {
        title: 'Threats (Ancaman)',
        subtitle: 'Faktor eksternal negatif',
        icon: Zap,
        color: 'text-orange-600',
        bgColor: 'bg-orange-100',
        borderColor: 'border-orange-200',
        cardBg: 'bg-orange-50'
      }
    }
    return configs[category]
  }

  const getImpactBadge = (impact: SwotItem['impact']) => {
    const configs = {
      high: 'bg-red-100 text-red-800 border-red-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      low: 'bg-green-100 text-green-800 border-green-200'
    }
    return configs[impact]
  }

  const getImpactText = (impact: SwotItem['impact']) => {
    const texts = {
      high: 'Tinggi',
      medium: 'Sedang',
      low: 'Rendah'
    }
    return texts[impact]
  }

  const getCategoryItems = (category: SwotItem['category']) => {
    return swotData
      .filter(item => item.category === category)
      .sort((a, b) => a.priority - b.priority)
  }

  const getCategoryStats = () => {
    const stats = {
      strengths: swotData.filter(item => item.category === 'strengths').length,
      weaknesses: swotData.filter(item => item.category === 'weaknesses').length,
      opportunities: swotData.filter(item => item.category === 'opportunities').length,
      threats: swotData.filter(item => item.category === 'threats').length,
      highImpact: swotData.filter(item => item.impact === 'high').length
    }
    return stats
  }

  const stats = getCategoryStats()
  const totalItems = swotData.length
  const completionPercentage = Math.min((totalItems / 20) * 100, 100) // Assuming 20 items is 100%

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-cyan-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Analisa SWOT</h1>
                <p className="text-gray-600">Analisis Strength, Weakness, Opportunity, dan Threat pelanggan</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="outline" className="bg-cyan-50 text-cyan-700 border-cyan-200">
                <Calendar className="w-3 h-3 mr-1" />
                Update: {lastSaved}
              </Badge>
              <Button
                variant={isEditMode ? "default" : "outline"}
                onClick={() => isEditMode ? handleSave() : setIsEditMode(true)}
                className={isEditMode ? "bg-cyan-600 hover:bg-cyan-700" : ""}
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
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Strengths</p>
                  <p className="text-3xl font-bold">{stats.strengths}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm font-medium">Weaknesses</p>
                  <p className="text-3xl font-bold">{stats.weaknesses}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Opportunities</p>
                  <p className="text-3xl font-bold">{stats.opportunities}</p>
                </div>
                <Target className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">Threats</p>
                  <p className="text-3xl font-bold">{stats.threats}</p>
                </div>
                <Zap className="w-8 h-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">High Impact</p>
                  <p className="text-3xl font-bold">{stats.highImpact}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="swot-matrix" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="swot-matrix">SWOT Matrix</TabsTrigger>
            <TabsTrigger value="summary">Ringkasan & Strategi</TabsTrigger>
          </TabsList>

          <TabsContent value="swot-matrix" className="space-y-6">
            {/* Action Buttons */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Manajemen Data SWOT</CardTitle>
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
                  <CardTitle className="text-lg font-semibold">Tambah Item SWOT Baru</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <Select value={newItem.category} onValueChange={(value: SwotItem['category']) => setNewItem({...newItem, category: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="strengths">Strengths</SelectItem>
                        <SelectItem value="weaknesses">Weaknesses</SelectItem>
                        <SelectItem value="opportunities">Opportunities</SelectItem>
                        <SelectItem value="threats">Threats</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      placeholder="Judul"
                      value={newItem.title}
                      onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                    />
                    <Textarea
                      placeholder="Deskripsi"
                      value={newItem.description}
                      onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                      className="min-h-[40px]"
                    />
                    <Select value={newItem.impact} onValueChange={(value: SwotItem['impact']) => setNewItem({...newItem, impact: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Impact" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">Tinggi</SelectItem>
                        <SelectItem value="medium">Sedang</SelectItem>
                        <SelectItem value="low">Rendah</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button onClick={addNewItem} className="bg-cyan-600 hover:bg-cyan-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Tambah
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* SWOT Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {(['strengths', 'weaknesses', 'opportunities', 'threats'] as SwotItem['category'][]).map((category) => {
                const config = getSwotConfig(category)
                const items = getCategoryItems(category)
                const IconComponent = config.icon

                return (
                  <Card key={category} className={`${config.borderColor} border-2`}>
                    <CardHeader className={config.cardBg}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 ${config.bgColor} rounded-lg flex items-center justify-center`}>
                            <IconComponent className={`w-5 h-5 ${config.color}`} />
                          </div>
                          <div>
                            <CardTitle className="text-lg font-semibold text-gray-900">
                              {config.title}
                            </CardTitle>
                            <p className="text-sm text-gray-600">{config.subtitle}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className={`${config.bgColor} ${config.color} border-0`}>
                          {items.length} items
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {items.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                          <p>Belum ada data untuk kategori ini</p>
                          {isEditMode && (
                            <p className="text-sm mt-2">Gunakan form di atas untuk menambah data</p>
                          )}
                        </div>
                      ) : (
                        items.map((item, index) => (
                          <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <span className="text-sm font-medium text-gray-500">#{item.priority}</span>
                                  {isEditMode ? (
                                    <Input
                                      value={item.title}
                                      onChange={(e) => updateItem(item.id, 'title', e.target.value)}
                                      className="font-semibold text-gray-900 border-0 p-0 h-auto"
                                    />
                                  ) : (
                                    <h4 className="font-semibold text-gray-900">{item.title}</h4>
                                  )}
                                </div>
                                {isEditMode ? (
                                  <Textarea
                                    value={item.description}
                                    onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                                    className="text-sm text-gray-600 min-h-[60px]"
                                  />
                                ) : (
                                  <p className="text-sm text-gray-600">{item.description}</p>
                                )}
                              </div>
                              {isEditMode && (
                                <div className="flex flex-col space-y-1 ml-3">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => movePriority(item.id, 'up')}
                                    disabled={index === 0}
                                    className="h-6 w-6 p-0"
                                  >
                                    <ChevronUp className="w-3 h-3" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => movePriority(item.id, 'down')}
                                    disabled={index === items.length - 1}
                                    className="h-6 w-6 p-0"
                                  >
                                    <ChevronDown className="w-3 h-3" />
                                  </Button>
                                </div>
                              )}
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                {isEditMode ? (
                                  <Select 
                                    value={item.impact} 
                                    onValueChange={(value: SwotItem['impact']) => updateItem(item.id, 'impact', value)}
                                  >
                                    <SelectTrigger className="w-24 h-6 text-xs">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="high">Tinggi</SelectItem>
                                      <SelectItem value="medium">Sedang</SelectItem>
                                      <SelectItem value="low">Rendah</SelectItem>
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  <Badge variant="outline" className={`text-xs ${getImpactBadge(item.impact)}`}>
                                    Impact: {getImpactText(item.impact)}
                                  </Badge>
                                )}
                              </div>
                              {isEditMode && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeItem(item.id)}
                                  className="text-red-600 hover:text-red-700 hover:bg-red-50 h-6 w-6 p-0"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="summary" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Internal Factors */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Faktor Internal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-green-600 mb-2">Kekuatan Utama</h4>
                    <div className="space-y-2">
                      {getCategoryItems('strengths')
                        .filter(item => item.impact === 'high')
                        .slice(0, 3)
                        .map((item) => (
                          <div key={item.id} className="p-3 bg-green-50 rounded-lg">
                            <p className="text-sm font-medium">{item.title}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-600 mb-2">Kelemahan Utama</h4>
                    <div className="space-y-2">
                      {getCategoryItems('weaknesses')
                        .filter(item => item.impact === 'high')
                        .slice(0, 3)
                        .map((item) => (
                          <div key={item.id} className="p-3 bg-red-50 rounded-lg">
                            <p className="text-sm font-medium">{item.title}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* External Factors */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Faktor Eksternal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-blue-600 mb-2">Peluang Utama</h4>
                    <div className="space-y-2">
                      {getCategoryItems('opportunities')
                        .filter(item => item.impact === 'high')
                        .slice(0, 3)
                        .map((item) => (
                          <div key={item.id} className="p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm font-medium">{item.title}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-orange-600 mb-2">Ancaman Utama</h4>
                    <div className="space-y-2">
                      {getCategoryItems('threats')
                        .filter(item => item.impact === 'high')
                        .slice(0, 3)
                        .map((item) => (
                          <div key={item.id} className="p-3 bg-orange-50 rounded-lg">
                            <p className="text-sm font-medium">{item.title}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Strategic Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Rekomendasi Strategis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-2">SO Strategy (Strengths-Opportunities)</h4>
                      <p className="text-sm text-green-700">
                        Manfaatkan kekuatan untuk meraih peluang yang ada di pasar
                      </p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2">WO Strategy (Weaknesses-Opportunities)</h4>
                      <p className="text-sm text-blue-700">
                        Atasi kelemahan untuk dapat memanfaatkan peluang yang tersedia
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <h4 className="font-semibold text-yellow-800 mb-2">ST Strategy (Strengths-Threats)</h4>
                      <p className="text-sm text-yellow-700">
                        Gunakan kekuatan untuk menghadapi dan mengurangi ancaman
                      </p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <h4 className="font-semibold text-red-800 mb-2">WT Strategy (Weaknesses-Threats)</h4>
                      <p className="text-sm text-red-700">
                        Minimalisir kelemahan dan hindari ancaman yang dapat merugikan
                      </p>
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
                <h3 className="font-semibold text-gray-900">Progress Analisis SWOT</h3>
                <p className="text-sm text-gray-600">
                  {totalItems} item telah diidentifikasi dari 4 kategori SWOT
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{Math.round(completionPercentage)}%</div>
                  <div className="text-sm text-gray-500">Selesai</div>
                </div>
                <Progress value={completionPercentage} className="w-32 h-3" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
