"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Building2, Package, Activity, Users, BarChart3, MessageSquare, ArrowRight, CheckCircle, Clock, AlertTriangle, TrendingUp, FileText, Calendar, ArrowLeft, Target, Shield, Layers } from 'lucide-react'
import DemografiPage from "./demografi-page"
import ProdukSolusiPage from "./produk-solusi-page"
import PerformansiTelkomPage from "./performansi-telkom-page"
import ProdukKompetitorPage from "./produk-kompetitor-page"
import AnalisisIndustriPage from "./analisis-industri-page"
import PerformansiKompetitorPage from "./performansi-kompetitor-page"
import AnalisaStrategiKompetitorPage from "./analisa-strategi-kompetitor-page"
import FinancialStatementPage from "./financial-statement-page"
import SwotAnalysisPage from "./swot-analysis-page"
import SevenCAnalysisPage from "./seven-c-analysis-page"

interface ModuleCard {
  id: string
  title: string
  description: string
  icon: any
  color: string
  bgColor: string
  progress: number
  status: 'completed' | 'in-progress' | 'not-started'
  lastUpdated: string
  route: string
}

export default function DashboardPage() {
  const [currentPage, setCurrentPage] = useState<string>('dashboard')
  const [modules] = useState<ModuleCard[]>([
    {
      id: "demografi",
      title: "Demografi Perusahaan",
      description: "Kelola profil lengkap perusahaan, struktur organisasi, dan informasi strategis",
      icon: Building2,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      progress: 85,
      status: 'in-progress',
      lastUpdated: "2 jam lalu",
      route: "/demografi"
    },
    {
      id: "produk-telkom",
      title: "Produk & Solusi TelkomGroup",
      description: "Manajemen produk aktif, churn history, connectivity, dan konfigurasi teknis",
      icon: Package,
      color: "text-red-600",
      bgColor: "bg-red-100",
      progress: 92,
      status: 'in-progress',
      lastUpdated: "1 jam lalu",
      route: "/produk-telkom"
    },
    {
      id: "performansi-telkom",
      title: "Performansi Layanan Telkom",
      description: "Monitoring dan evaluasi kinerja layanan produk Telkom dengan SLG tracking",
      icon: Activity,
      color: "text-pink-600",
      bgColor: "bg-pink-100",
      progress: 78,
      status: 'in-progress',
      lastUpdated: "3 jam lalu",
      route: "/performansi-telkom"
    },
    {
      id: "produk-kompetitor",
      title: "Produk & Solusi Kompetitor",
      description: "Informasi produk dan solusi yang digunakan dari kompetitor beserta revenue",
      icon: Users,
      color: "text-teal-600",
      bgColor: "bg-teal-100",
      progress: 65,
      status: 'in-progress',
      lastUpdated: "5 jam lalu",
      route: "/produk-kompetitor"
    },
    {
      id: "analisis-industri",
      title: "Analisis Industri Pelanggan",
      description: "Analisis berdasarkan Porter's Five Forces untuk keberlangsungan bisnis",
      icon: BarChart3,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100",
      progress: 45,
      status: 'in-progress',
      lastUpdated: "1 hari lalu",
      route: "/analisis-industri"
    },
    {
      id: "performansi-kompetitor",
      title: "Performansi Layanan Kompetitor",
      description: "Evaluasi kinerja produk dan layanan kompetitor berdasarkan Voice of Customer",
      icon: MessageSquare,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
      progress: 30,
      status: 'not-started',
      lastUpdated: "Belum dimulai",
      route: "/performansi-kompetitor"
    },
    {
      id: "analisa-strategi-kompetitor",
      title: "Analisa Strategi Kompetitor",
      description: "Analisis mendalam terhadap strategi bisnis yang diterapkan oleh kompetitor",
      icon: Target,
      color: "text-violet-600",
      bgColor: "bg-violet-100",
      progress: 20,
      status: 'not-started',
      lastUpdated: "Belum dimulai",
      route: "/analisa-strategi-kompetitor"
    },
    {
      id: "financial-statement",
      title: "Informasi Financial Statement",
      description: "Laporan keuangan konsolidasian dengan data laba rugi multi-tahun dan analisis EBITDA",
      icon: FileText,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
      progress: 75,
      status: 'in-progress',
      lastUpdated: "30 menit lalu",
      route: "/financial-statement"
    },
    {
      id: "swot-analysis",
      title: "Analisa SWOT",
      description: "Analisis Strength, Weakness, Opportunity, dan Threat pelanggan untuk strategi bisnis",
      icon: Shield,
      color: "text-cyan-600",
      bgColor: "bg-cyan-100",
      progress: 60,
      status: 'in-progress',
      lastUpdated: "1 jam lalu",
      route: "/swot-analysis"
    },
    {
      id: "seven-c-analysis",
      title: "Analisa 7C PT. XXX",
      description: "Analisis komprehensif 7C: Company, Customer, Competitor, Complementer, Channel, Center, Change",
      icon: Layers,
      color: "text-slate-600",
      bgColor: "bg-slate-100",
      progress: 5,
      status: 'not-started',
      lastUpdated: "Belum dimulai",
      route: "/seven-c-analysis"
    }
  ])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'in-progress':
        return <Clock className="w-4 h-4 text-yellow-600" />
      case 'not-started':
        return <AlertTriangle className="w-4 h-4 text-gray-400" />
      default:
        return <Clock className="w-4 h-4 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'not-started':
        return 'bg-gray-100 text-gray-800 border-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Selesai'
      case 'in-progress':
        return 'Sedang Dikerjakan'
      case 'not-started':
        return 'Belum Dimulai'
      default:
        return 'Unknown'
    }
  }

  const overallProgress = Math.round(modules.reduce((sum, module) => sum + module.progress, 0) / modules.length)
  const completedModules = modules.filter(m => m.status === 'completed').length
  const inProgressModules = modules.filter(m => m.status === 'in-progress').length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard Manajemen Data</h1>
              <p className="text-lg text-gray-600 mt-2">
                Kelola semua informasi perusahaan, produk, dan analisis industri dalam satu platform
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">{overallProgress}%</div>
                <div className="text-sm text-gray-500">Progress Keseluruhan</div>
              </div>
              <div className="w-20">
                <Progress value={overallProgress} className="h-3" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Modul</p>
                  <p className="text-3xl font-bold">{modules.length}</p>
                </div>
                <FileText className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Selesai</p>
                  <p className="text-3xl font-bold">{completedModules}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium">Sedang Dikerjakan</p>
                  <p className="text-3xl font-bold">{inProgressModules}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Progress Rata-rata</p>
                  <p className="text-3xl font-bold">{overallProgress}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Module Cards */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Modul Aplikasi</h2>
            <Badge variant="outline" className="text-sm">
              {modules.length} Modul Tersedia
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {modules.map((module) => {
              const IconComponent = module.icon
              return (
                <Card key={module.id} className="bg-white shadow-sm border-0 hover:shadow-lg transition-all duration-200 group">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 ${module.bgColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                          <IconComponent className={`w-6 h-6 ${module.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {module.title}
                          </CardTitle>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="outline" className={getStatusColor(module.status)}>
                              <div className="flex items-center space-x-1">
                                {getStatusIcon(module.status)}
                                <span className="text-xs">{getStatusText(module.status)}</span>
                              </div>
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-50 hover:text-blue-600"
                        onClick={() => setCurrentPage(module.id)}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {module.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-gray-900">{module.progress}%</span>
                      </div>
                      <Progress value={module.progress} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <Calendar className="w-3 h-3" />
                        <span>Update: {module.lastUpdated}</span>
                      </div>
                      <Button 
                        size="sm" 
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => setCurrentPage(module.id)}
                      >
                        Buka Modul
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8 bg-gradient-to-r from-gray-50 to-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Aksi Cepat</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-blue-50 hover:border-blue-300">
                <FileText className="w-6 h-6 text-blue-600" />
                <div className="text-center">
                  <div className="font-medium">Export Semua Data</div>
                  <div className="text-xs text-gray-500">Download laporan lengkap</div>
                </div>
              </Button>
              
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-green-50 hover:border-green-300">
                <TrendingUp className="w-6 h-6 text-green-600" />
                <div className="text-center">
                  <div className="font-medium">Lihat Analytics</div>
                  <div className="text-xs text-gray-500">Dashboard analitik</div>
                </div>
              </Button>
              
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-purple-50 hover:border-purple-300">
                <Building2 className="w-6 h-6 text-purple-600" />
                <div className="text-center">
                  <div className="font-medium">Pengaturan</div>
                  <div className="text-xs text-gray-500">Konfigurasi sistem</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      {currentPage !== 'dashboard' && (
        <div className="fixed inset-0 bg-white z-50">
          <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => setCurrentPage('dashboard')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Dashboard</span>
            </Button>
          </div>
          <div className="h-full overflow-auto">
            {currentPage === 'demografi' && <DemografiPage />}
            {currentPage === 'produk-telkom' && <ProdukSolusiPage />}
            {currentPage === 'performansi-telkom' && <PerformansiTelkomPage />}
            {currentPage === 'produk-kompetitor' && <ProdukKompetitorPage />}
            {currentPage === 'analisis-industri' && <AnalisisIndustriPage />}
            {currentPage === 'performansi-kompetitor' && <PerformansiKompetitorPage />}
            {currentPage === 'analisa-strategi-kompetitor' && <AnalisaStrategiKompetitorPage />}
            {currentPage === 'financial-statement' && <FinancialStatementPage />}
            {currentPage === 'swot-analysis' && <SwotAnalysisPage />}
            {currentPage === 'seven-c-analysis' && <SevenCAnalysisPage />}
          </div>
        </div>
      )}
    </div>
  )
}
