"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Layers, Building2, Users, Target, Zap, MapPin, RotateCcw, TrendingUp, Download, Upload, Edit3, Save, Calendar, BarChart3, CheckCircle2 } from 'lucide-react'

interface SevenCData {
  id: string
  category: 'company' | 'customer' | 'competitor' | 'complementer' | 'channel' | 'center' | 'change'
  content: string
  lastUpdated: string
  isCompleted: boolean
}

export default function SevenCAnalysisPage() {
  const [isEditMode, setIsEditMode] = useState(false)
  const [lastSaved, setLastSaved] = useState("16:20, 7 Jan 2025")
  const [sevenCData, setSevenCData] = useState<SevenCData[]>([
    {
      id: "1",
      category: "company",
      content: "Keterkaitan dengan kapabilitas Eksisting PT XXX. Contoh: PT XXX bergerak dalam sektor farmasi dengan fokus pada produksi obat-obatan generik dan branded. Perusahaan memiliki fasilitas manufaktur yang memenuhi standar GMP dan telah mendapat sertifikasi ISO.",
      lastUpdated: "2 jam lalu",
      isCompleted: true
    },
    {
      id: "2",
      category: "customer",
      content: "Market PT XXX adalah Rumah Sakit, Pemerintah, Apotek, dsb. Target market PT.XXX yang utama adalah Government sector dengan fokus pada tender-tender pemerintah untuk pengadaan obat-obatan di rumah sakit dan puskesmas.",
      lastUpdated: "2 jam lalu",
      isCompleted: true
    },
    {
      id: "3",
      category: "competitor",
      content: "Pasar Domestik kompetitor utama meliputi PT Kimia Farma, PT Indofarma, PT Kalbe Farma, dan PT Dexa Medica. Kompetitor internasional termasuk Novartis, Pfizer, dan Sanofi yang juga beroperasi di Indonesia.",
      lastUpdated: "1 jam lalu",
      isCompleted: true
    },
    {
      id: "4",
      category: "complementer",
      content: "Keberadaan produk lain yang berpotensi melengkapi salah satu produk PT XXX adalah PT. ABC dengan produk medical devices, PT DEF dengan produk suplemen kesehatan, dan PT GHI dengan produk alat kesehatan yang dapat menjadi paket solusi kesehatan terintegrasi.",
      lastUpdated: "1 jam lalu",
      isCompleted: true
    },
    {
      id: "5",
      category: "channel",
      content: "Distributor PT.XXX yaitu PT Enseval Putera Megatrading, PT Kimia Farma Trading & Distribution, dan jaringan apotek independen. Selain itu, PT XXX juga memiliki direct sales untuk segmen rumah sakit besar.",
      lastUpdated: "45 menit lalu",
      isCompleted: true
    },
    {
      id: "6",
      category: "center",
      content: "Vendor/Partner dari PT.XXX yaitu supplier bahan baku aktif dari India dan China, packaging supplier lokal, serta research partner dengan universitas untuk pengembangan produk baru.",
      lastUpdated: "30 menit lalu",
      isCompleted: true
    },
    {
      id: "7",
      category: "change",
      content: "Perubahan dari segi Politik (regulasi BPOM yang semakin ketat), Ekonomi (fluktuasi nilai tukar rupiah), Sosial (meningkatnya kesadaran kesehatan masyarakat), Teknologi (digitalisasi sistem kesehatan), Environment (regulasi limbah farmasi), dan Legal (UU Omnibus Law yang mempengaruhi industri farmasi).",
      lastUpdated: "15 menit lalu",
      isCompleted: true
    }
  ])

  const handleSave = () => {
    setLastSaved(new Date().toLocaleString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }))
    setIsEditMode(false)
    
    // Update completion status and last updated time
    setSevenCData(sevenCData.map(item => ({
      ...item,
      lastUpdated: "Baru saja",
      isCompleted: item.content.trim().length > 50 // Consider completed if content is substantial
    })))
  }

  const updateContent = (id: string, content: string) => {
    setSevenCData(sevenCData.map(item => 
      item.id === id ? { ...item, content } : item
    ))
  }

  const getSevenCConfig = (category: SevenCData['category']) => {
    const configs = {
      company: {
        title: 'Company',
        subtitle: 'Kapabilitas dan karakteristik perusahaan',
        icon: Building2,
        color: 'text-blue-600',
        bgColor: 'bg-blue-100',
        description: 'Keterkaitan dengan kapabilitas eksisting PT XXX'
      },
      customer: {
        title: 'Customer',
        subtitle: 'Target pasar dan segmen pelanggan',
        icon: Users,
        color: 'text-green-600',
        bgColor: 'bg-green-100',
        description: 'Market dan target customer PT XXX'
      },
      competitor: {
        title: 'Competitor',
        subtitle: 'Pesaing langsung dan tidak langsung',
        icon: Target,
        color: 'text-red-600',
        bgColor: 'bg-red-100',
        description: 'Kompetitor domestik dan internasional'
      },
      complementer: {
        title: 'Complementer',
        subtitle: 'Produk dan layanan pelengkap',
        icon: Zap,
        color: 'text-purple-600',
        bgColor: 'bg-purple-100',
        description: 'Produk lain yang berpotensi melengkapi'
      },
      channel: {
        title: 'Channel',
        subtitle: 'Saluran distribusi dan penjualan',
        icon: MapPin,
        color: 'text-orange-600',
        bgColor: 'bg-orange-100',
        description: 'Distributor dan channel penjualan'
      },
      center: {
        title: 'Center',
        subtitle: 'Vendor dan mitra strategis',
        icon: RotateCcw,
        color: 'text-teal-600',
        bgColor: 'bg-teal-100',
        description: 'Vendor/Partner dari PT XXX'
      },
      change: {
        title: 'Change',
        subtitle: 'Perubahan lingkungan eksternal',
        icon: TrendingUp,
        color: 'text-indigo-600',
        bgColor: 'bg-indigo-100',
        description: 'Perubahan Politik, Ekonomi, Sosial, Teknologi, Environment, Legal'
      }
    }
    return configs[category]
  }

  const completedItems = sevenCData.filter(item => item.isCompleted).length
  const completionPercentage = Math.round((completedItems / sevenCData.length) * 100)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                <Layers className="w-6 h-6 text-slate-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Analisa 7C PT. XXX</h1>
                <p className="text-gray-600">Analisis komprehensif 7C: Company, Customer, Competitor, Complementer, Channel, Center, Change</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="outline" className="bg-slate-50 text-slate-700 border-slate-200">
                <Calendar className="w-3 h-3 mr-1" />
                Update: {lastSaved}
              </Badge>
              <Button
                variant={isEditMode ? "default" : "outline"}
                onClick={() => isEditMode ? handleSave() : setIsEditMode(true)}
                className={isEditMode ? "bg-slate-600 hover:bg-slate-700" : ""}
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
          <Card className="bg-gradient-to-r from-slate-500 to-slate-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-100 text-sm font-medium">Total Komponen</p>
                  <p className="text-3xl font-bold">7</p>
                </div>
                <Layers className="w-8 h-8 text-slate-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Selesai</p>
                  <p className="text-3xl font-bold">{completedItems}</p>
                </div>
                <CheckCircle2 className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Progress</p>
                  <p className="text-3xl font-bold">{completionPercentage}%</p>
                </div>
                <BarChart3 className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Analisis</p>
                  <p className="text-3xl font-bold">Lengkap</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="seven-c-analysis" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="seven-c-analysis">Analisis 7C</TabsTrigger>
            <TabsTrigger value="strategic-insights">Strategic Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="seven-c-analysis" className="space-y-6">
            {/* Action Buttons */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Manajemen Data 7C</CardTitle>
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

            {/* Reference Image */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Framework 7C Reference</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 rounded-lg p-4">
                  <img 
                    src="/images/7c-reference.png" 
                    alt="7C Framework Reference" 
                    className="w-full max-w-4xl mx-auto rounded-lg shadow-sm"
                  />
                  <p className="text-sm text-gray-600 mt-2 text-center">
                    Framework 7C: Company, Customer, Competitor, Complementer, Channel, Center, Change
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* 7C Analysis Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Analisis 7C PT. XXX</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-0 border border-gray-200 rounded-lg overflow-hidden">
                  {sevenCData.map((item, index) => {
                    const config = getSevenCConfig(item.category)
                    const IconComponent = config.icon

                    return (
                      <div key={item.id} className={`flex ${index !== sevenCData.length - 1 ? 'border-b border-gray-200' : ''}`}>
                        {/* Left Column - Category */}
                        <div className="w-64 bg-slate-600 text-white p-6 flex items-center justify-center">
                          <div className="text-center">
                            <div className="flex items-center justify-center mb-2">
                              <IconComponent className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-semibold">{config.title}</h3>
                            <p className="text-sm text-slate-200 mt-1">{config.subtitle}</p>
                          </div>
                        </div>

                        {/* Right Column - Content */}
                        <div className="flex-1 p-6 bg-white">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <p className="text-sm text-gray-600 font-medium">
                                {config.description}
                              </p>
                              <div className="flex items-center space-x-2">
                                {item.isCompleted && (
                                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                    <CheckCircle2 className="w-3 h-3 mr-1" />
                                    Selesai
                                  </Badge>
                                )}
                                <Badge variant="outline" className="text-xs">
                                  Update: {item.lastUpdated}
                                </Badge>
                              </div>
                            </div>
                            
                            {isEditMode ? (
                              <Textarea
                                value={item.content}
                                onChange={(e) => updateContent(item.id, e.target.value)}
                                className="min-h-[120px] text-sm leading-relaxed"
                                placeholder={`Masukkan analisis untuk ${config.title.toLowerCase()}...`}
                              />
                            ) : (
                              <div className="bg-gray-50 rounded-lg p-4">
                                <p className="text-sm text-gray-800 leading-relaxed">
                                  {item.content || `Belum ada data untuk ${config.title.toLowerCase()}`}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="strategic-insights" className="space-y-6">
            {/* Strategic Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Internal Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Analisis Internal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-blue-600 mb-2">Company (Perusahaan)</h4>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm">
                        Fokus pada kapabilitas manufaktur dan sertifikasi yang dimiliki PT XXX
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-orange-600 mb-2">Channel (Saluran)</h4>
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <p className="text-sm">
                        Jaringan distribusi yang kuat melalui partner strategis
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-teal-600 mb-2">Center (Mitra)</h4>
                    <div className="p-3 bg-teal-50 rounded-lg">
                      <p className="text-sm">
                        Kemitraan dengan supplier dan research partner
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* External Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Analisis Eksternal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-green-600 mb-2">Customer (Pelanggan)</h4>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="text-sm">
                        Target utama sektor pemerintah dan rumah sakit
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-600 mb-2">Competitor (Pesaing)</h4>
                    <div className="p-3 bg-red-50 rounded-lg">
                      <p className="text-sm">
                        Kompetisi ketat dengan pemain besar domestik dan internasional
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-600 mb-2">Complementer (Pelengkap)</h4>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <p className="text-sm">
                        Peluang kolaborasi dengan penyedia medical devices
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-indigo-600 mb-2">Change (Perubahan)</h4>
                    <div className="p-3 bg-indigo-50 rounded-lg">
                      <p className="text-sm">
                        Adaptasi terhadap perubahan regulasi dan teknologi
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Strategic Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Rekomendasi Strategis Berdasarkan 7C</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2">Strategi Pengembangan Internal</h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Tingkatkan kapabilitas R&D untuk inovasi produk</li>
                        <li>• Perkuat jaringan distribusi di daerah</li>
                        <li>• Diversifikasi supplier untuk mengurangi risiko</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-2">Strategi Pasar & Pelanggan</h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Fokus pada tender pemerintah yang menguntungkan</li>
                        <li>• Ekspansi ke segmen private hospital</li>
                        <li>• Kembangkan program loyalty untuk apotek</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <h4 className="font-semibold text-purple-800 mb-2">Strategi Kolaborasi</h4>
                      <ul className="text-sm text-purple-700 space-y-1">
                        <li>• Partnership dengan medical device companies</li>
                        <li>• Joint venture untuk produk specialty</li>
                        <li>• Kolaborasi riset dengan universitas</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <h4 className="font-semibold text-orange-800 mb-2">Strategi Adaptasi Perubahan</h4>
                      <ul className="text-sm text-orange-700 space-y-1">
                        <li>• Investasi dalam digitalisasi proses</li>
                        <li>• Compliance dengan regulasi terbaru</li>
                        <li>• Sustainable manufacturing practices</li>
                      </ul>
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
                <h3 className="font-semibold text-gray-900">Progress Analisis 7C</h3>
                <p className="text-sm text-gray-600">
                  {completedItems} dari {sevenCData.length} komponen telah dianalisis
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{completionPercentage}%</div>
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
