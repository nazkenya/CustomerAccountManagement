"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Building2, Users, Target, User, Plus, Trash2, Upload, Save, Move, Edit, Download } from 'lucide-react'

interface OrgPosition {
  id: string
  name: string
  position: string
  level: number
  parentId?: string
}

export default function DemografiPage() {
  const [isEditMode, setIsEditMode] = useState(false)
  const [activeTab, setActiveTab] = useState("basic")
  const [completionPercentage, setCompletionPercentage] = useState(0)
  const [orgPositions, setOrgPositions] = useState<OrgPosition[]>([
    { id: "1", name: "", position: "Direktur Utama", level: 0 },
  ])

  const [picContacts, setPicContacts] = useState([
    {
      id: 1,
      name: "",
      position: "",
      birthPlace: "",
      birthDate: "",
      phone: "",
      email: "",
      education: "",
      religion: "",
      hobby: "",
      relationship: "",
      role: "",
    },
  ])

  // Calculate completion percentage
  useEffect(() => {
    // Simple calculation based on filled fields
    const totalFields = 25 // Approximate total important fields
    const filledFields = 8 // This would be calculated based on actual form data
    setCompletionPercentage((filledFields / totalFields) * 100)
  }, [])

  const addOrgPosition = () => {
    const newPosition: OrgPosition = {
      id: Date.now().toString(),
      name: "",
      position: "",
      level: 1,
      parentId: "1",
    }
    setOrgPositions([...orgPositions, newPosition])
  }

  const removeOrgPosition = (id: string) => {
    setOrgPositions(orgPositions.filter((pos) => pos.id !== id))
  }

  const updateOrgPosition = (id: string, field: keyof OrgPosition, value: string | number) => {
    setOrgPositions(orgPositions.map((pos) => (pos.id === id ? { ...pos, [field]: value } : pos)))
  }

  const addPicContact = () => {
    const newContact = {
      id: Date.now(),
      name: "",
      position: "",
      birthPlace: "",
      birthDate: "",
      phone: "",
      email: "",
      education: "",
      religion: "",
      hobby: "",
      relationship: "",
      role: "",
    }
    setPicContacts([...picContacts, newContact])
  }

  const removePicContact = (id: number) => {
    setPicContacts(picContacts.filter((contact) => contact.id !== id))
  }

  const getPositionsByLevel = (level: number) => {
    return orgPositions.filter((pos) => pos.level === level)
  }

  const exportToExcel = () => {
    // TODO: Implement export to excel
    console.log("Export to Excel")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Demografi Perusahaan</h1>
                  <p className="text-sm text-gray-500">Kelola profil lengkap perusahaan</p>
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
                  {/* ... other export/import buttons */}
                </div>
              )}

              {/* Edit/Save buttons */}
              <div className="flex items-center space-x-2">
                {!isEditMode ? (
                  <Button
                    size="sm"
                    onClick={() => setIsEditMode(true)}
                    className="bg-blue-600 hover:bg-blue-700"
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
                      className="bg-blue-600 hover:bg-blue-700"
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
              value="basic"
              className="flex items-center space-x-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
            >
              <Building2 className="w-4 h-4" />
              <span>Info Dasar</span>
            </TabsTrigger>
            <TabsTrigger
              value="structure"
              className="flex items-center space-x-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
            >
              <Users className="w-4 h-4" />
              <span>Struktur Organisasi</span>
            </TabsTrigger>
            <TabsTrigger
              value="strategic"
              className="flex items-center space-x-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
            >
              <Target className="w-4 h-4" />
              <span>Strategic Highlight</span>
            </TabsTrigger>
            <TabsTrigger
              value="contacts"
              className="flex items-center space-x-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
            >
              <User className="w-4 h-4" />
              <span>PIC Contact</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Basic Information */}
          <TabsContent value="basic" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Company Profile */}
              <Card className="bg-white shadow-sm border-0">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-semibold text-gray-900">Profil Perusahaan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Logo Upload */}
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors cursor-pointer">
                      <Building2 className="w-6 h-6 text-gray-400" />
                    </div>
                    <div>
                      <Button variant="outline" size="sm" className="mb-1 bg-transparent">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Logo
                      </Button>
                      <p className="text-xs text-gray-500">PNG, JPG max 2MB</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="company-name" className="text-sm font-medium text-gray-700">
                        Nama Perusahaan
                      </Label>
                      {isEditMode ? (
                        <Input
                          id="company-name"
                          placeholder="PT. XXX"
                          className="border-gray-200 focus:border-blue-500"
                        />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                          <span className="text-gray-900">PT. Contoh Perusahaan</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nipnas" className="text-sm font-medium text-gray-700">
                        NIPNAS
                      </Label>
                      {isEditMode ? (
                        <Input
                          id="nipnas"
                          placeholder="Masukkan NIPNAS"
                          className="border-gray-200 focus:border-blue-500"
                        />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                          <span className="text-gray-900">NIPNAS Perusahaan</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Segmen</Label>
                      {isEditMode ? (
                        <Select>
                          <SelectTrigger className="border-gray-200 focus:border-blue-500">
                            <SelectValue placeholder="Pilih segmen" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="healthcare">Healthcare Welfare Service</SelectItem>
                            <SelectItem value="finance">Financial Service</SelectItem>
                            <SelectItem value="manufacturing">Manufacturing</SelectItem>
                            <SelectItem value="retail">Retail</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                          <span className="text-gray-900">Healthcare Welfare Service</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Sub Segmen</Label>
                      {isEditMode ? (
                        <Select>
                          <SelectTrigger className="border-gray-200 focus:border-blue-500">
                            <SelectValue placeholder="Pilih sub segmen" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pharmacy">Pharmacy</SelectItem>
                            <SelectItem value="hospital">Hospital</SelectItem>
                            <SelectItem value="clinic">Clinic</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                          <span className="text-gray-900">Pharmacy</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Wilayah</Label>
                    {isEditMode ? (
                      <Input placeholder="Jabar Tengah (Bandung)" className="border-gray-200 focus:border-blue-500" />
                    ) : (
                      <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                        <span className="text-gray-900">Jawa Barat</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Alamat</Label>
                    {isEditMode ? (
                      <Textarea
                        placeholder="Alamat lengkap perusahaan"
                        className="border-gray-200 focus:border-blue-500 min-h-[80px]"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200 min-h-[80px]">
                        <span className="text-gray-900">Jl. Contoh No. 123, Jakarta Selatan</span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Telepon</Label>
                      {isEditMode ? (
                        <Input placeholder="+62 xxx xxxx xxxx" className="border-gray-200 focus:border-blue-500" />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                          <span className="text-gray-900">+62 81234567890</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Website</Label>
                      {isEditMode ? (
                        <Input placeholder="www.xxx.co.id" className="border-gray-200 focus:border-blue-500" />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                          <span className="text-gray-900">www.example.com</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Email</Label>
                    {isEditMode ? (
                      <Input type="email" placeholder="xxx@xxx.co.id" className="border-gray-200 focus:border-blue-500" />
                    ) : (
                      <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                        <span className="text-gray-900">info@example.com</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Business Information */}
              <Card className="bg-white shadow-sm border-0">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-semibold text-gray-900">Informasi Bisnis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Priority Level</Label>
                      {isEditMode ? (
                        <Select>
                          <SelectTrigger className="border-gray-200 focus:border-blue-500">
                            <SelectValue placeholder="Pilih priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="top20">Top 20</SelectItem>
                            <SelectItem value="top50">Top 50</SelectItem>
                            <SelectItem value="top100">Top 100</SelectItem>
                            <SelectItem value="regular">Regular</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                          <span className="text-gray-900">Top 20</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Nilai Aset</Label>
                      {isEditMode ? (
                        <Select>
                          <SelectTrigger className="border-gray-200 focus:border-blue-500">
                            <SelectValue placeholder="Range aset" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value=">1000">{">"}1000</SelectItem>
                            <SelectItem value="500-1000">500-1000</SelectItem>
                            <SelectItem value="100-500">100-500</SelectItem>
                            <SelectItem value="<100">{"<"}100</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                          <span className="text-gray-900">{">"}1000</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Jumlah Karyawan</Label>
                    {isEditMode ? (
                      <Input
                        type="number"
                        placeholder="Masukkan jumlah karyawan"
                        className="border-gray-200 focus:border-blue-500"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                        <span className="text-gray-900">100</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-gray-700">Anak Perusahaan</Label>
                    <div className="space-y-2">
                      {isEditMode ? (
                        <Input placeholder="PT XXXX" className="border-gray-200 focus:border-blue-500" />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                          <span className="text-gray-900">PT. Anak Perusahaan 1</span>
                        </div>
                      )}
                      {isEditMode ? (
                        <Input placeholder="PT XXXX" className="border-gray-200 focus:border-blue-500" />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                          <span className="text-gray-900">PT. Anak Perusahaan 2</span>
                        </div>
                      )}
                      {isEditMode && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-dashed border-gray-300 text-gray-600 hover:border-blue-400 hover:text-blue-600 bg-transparent"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Tambah Anak Perusahaan
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-4">
                    <h4 className="font-medium text-gray-900">PIC Utama</h4>
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">Nama PIC / Jabatan</Label>
                        {isEditMode ? (
                          <Input
                            placeholder="(Nama PIC) / (Nama Jabatan)"
                            className="border-gray-200 focus:border-blue-500"
                          />
                        ) : (
                          <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                            <span className="text-gray-900">John Doe / Manager</span>
                          </div>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">No Telp PIC</Label>
                        {isEditMode ? (
                          <Input placeholder="(No Telp PIC)" className="border-gray-200 focus:border-blue-500" />
                        ) : (
                          <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                            <span className="text-gray-900">+62 81234567890</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-4">
                    <h4 className="font-medium text-gray-900">Account Manager</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">AM 1</Label>
                        {isEditMode ? (
                          <Input placeholder="NIK" className="border-gray-200 focus:border-blue-500" />
                        ) : (
                          <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                            <span className="text-gray-900">1234567890</span>
                          </div>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">AM 2</Label>
                        {isEditMode ? (
                          <Input placeholder="NIK" className="border-gray-200 focus:border-blue-500" />
                        ) : (
                          <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                            <span className="text-gray-900">0987654321</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tab 2: Organizational Structure */}
          <TabsContent value="structure" className="space-y-6">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900">Struktur Organisasi</CardTitle>
                  <Button onClick={addOrgPosition} size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Posisi
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Level 0 - Top Management */}
                  <div className="space-y-4">
                    {getPositionsByLevel(0).map((position) => (
                      <div key={position.id} className="flex justify-center">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 w-64">
                          <div className="flex items-center justify-between mb-3">
                            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                              Level 0
                            </Badge>
                            <Move className="w-4 h-4 text-gray-400 cursor-move" />
                          </div>
                          <div className="space-y-2">
                            <Input
                              placeholder="Nama Posisi"
                              value={position.position}
                              onChange={(e) => updateOrgPosition(position.id, "position", e.target.value)}
                              className="text-sm font-medium"
                            />
                            <Input
                              placeholder="Nama Pejabat"
                              value={position.name}
                              onChange={(e) => updateOrgPosition(position.id, "name", e.target.value)}
                              className="text-sm"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Level 1 - Department Heads */}
                  {getPositionsByLevel(1).length > 0 && (
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <div className="w-px h-8 bg-gray-300"></div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {getPositionsByLevel(1).map((position) => (
                          <div key={position.id} className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <Badge variant="secondary" className="bg-green-100 text-green-800">
                                Level 1
                              </Badge>
                              <div className="flex items-center space-x-1">
                                <Move className="w-4 h-4 text-gray-400 cursor-move" />
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeOrgPosition(position.id)}
                                  className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Select
                                value={position.parentId}
                                onValueChange={(value) => updateOrgPosition(position.id, "parentId", value)}
                              >
                                <SelectTrigger className="text-xs">
                                  <SelectValue placeholder="Pilih Atasan" />
                                </SelectTrigger>
                                <SelectContent>
                                  {getPositionsByLevel(0).map((parent) => (
                                    <SelectItem key={parent.id} value={parent.id}>
                                      {parent.position || "Posisi Kosong"}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <Input
                                placeholder="Nama Posisi"
                                value={position.position}
                                onChange={(e) => updateOrgPosition(position.id, "position", e.target.value)}
                                className="text-sm font-medium"
                              />
                              <Input
                                placeholder="Nama Pejabat"
                                value={position.name}
                                onChange={(e) => updateOrgPosition(position.id, "name", e.target.value)}
                                className="text-sm"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Level 2 - Managers */}
                  {getPositionsByLevel(2).length > 0 && (
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <div className="w-px h-8 bg-gray-300"></div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {getPositionsByLevel(2).map((position) => (
                          <div key={position.id} className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                                Level 2
                              </Badge>
                              <div className="flex items-center space-x-1">
                                <Move className="w-4 h-4 text-gray-400 cursor-move" />
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeOrgPosition(position.id)}
                                  className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Select
                                value={position.parentId}
                                onValueChange={(value) => updateOrgPosition(position.id, "parentId", value)}
                              >
                                <SelectTrigger className="text-xs">
                                  <SelectValue placeholder="Pilih Atasan" />
                                </SelectTrigger>
                                <SelectContent>
                                  {getPositionsByLevel(1).map((parent) => (
                                    <SelectItem key={parent.id} value={parent.id}>
                                      {parent.position || "Posisi Kosong"}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <Input
                                placeholder="Nama Posisi"
                                value={position.position}
                                onChange={(e) => updateOrgPosition(position.id, "position", e.target.value)}
                                className="text-sm font-medium"
                              />
                              <Input
                                placeholder="Nama Pejabat"
                                value={position.name}
                                onChange={(e) => updateOrgPosition(position.id, "name", e.target.value)}
                                className="text-sm"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add Position Controls */}
                  <div className="flex justify-center pt-4">
                    <div className="flex items-center space-x-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setOrgPositions([
                            ...orgPositions,
                            {
                              id: Date.now().toString(),
                              name: "",
                              position: "",
                              level: 1,
                              parentId: orgPositions.find((p) => p.level === 0)?.id,
                            },
                          ])
                        }
                        className="border-green-200 text-green-700 hover:bg-green-50"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Level 1
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setOrgPositions([
                            ...orgPositions,
                            {
                              id: Date.now().toString(),
                              name: "",
                              position: "",
                              level: 2,
                              parentId: orgPositions.find((p) => p.level === 1)?.id,
                            },
                          ])
                        }
                        className="border-yellow-200 text-yellow-700 hover:bg-yellow-50"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Level 2
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 3: Strategic Highlight */}
          <TabsContent value="strategic" className="space-y-6">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-gray-900">Strategic Highlight</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Vision & Mission */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                    Visi & Misi Perusahaan
                  </h4>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Visi</Label>
                      {isEditMode ? (
                        <Textarea
                          placeholder="Menjadi perusahaan no 1 level global..."
                          className="border-gray-200 focus:border-blue-500 min-h-[80px]"
                        />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200 min-h-[80px]">
                          <span className="text-gray-900">Menjadi perusahaan no 1 level global...</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Misi</Label>
                      {isEditMode ? (
                        <Textarea
                          placeholder="Mendorong kemajuan dunia kesehatan di Indonesia..."
                          className="border-gray-200 focus:border-blue-500 min-h-[80px]"
                        />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200 min-h-[80px]">
                          <span className="text-gray-900">Mendorong kemajuan dunia kesehatan di Indonesia...</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Business Strategy */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    Strategi Pengembangan Bisnis
                  </h4>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Strategi Jangka Menengah</Label>
                      {isEditMode ? (
                        <Textarea
                          placeholder="Mengambah ini bisnis perusahaan di bidang x..."
                          className="border-gray-200 focus:border-blue-500 min-h-[60px]"
                        />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200 min-h-[60px]">
                          <span className="text-gray-900">Mengambah ini bisnis perusahaan di bidang x...</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Strategi Jangka Panjang</Label>
                      {isEditMode ? (
                        <Textarea
                          placeholder="Memperluas market di lingkup Asia Pacific..."
                          className="border-gray-200 focus:border-blue-500 min-h-[60px]"
                        />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200 min-h-[60px]">
                          <span className="text-gray-900">Memperluas market di lingkup Asia Pacific...</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Performance */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                    Kinerja Finansial & Operasional
                  </h4>
                  <div className="grid lg:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Kinerja Finansial</Label>
                      {isEditMode ? (
                        <Textarea
                          placeholder="Pendapatan FY 2022 PT.X sebesar xxx dengan breakdown xxx..."
                          className="border-gray-200 focus:border-blue-500 min-h-[80px]"
                        />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200 min-h-[80px]">
                          <span className="text-gray-900">Pendapatan FY 2022 PT.X sebesar xxx dengan breakdown xxx...</span>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">Kinerja Operasional</Label>
                      {isEditMode ? (
                        <Textarea
                          placeholder="Sales demand product xx di PT.XX bertumbuh sebesar xx di tahun 2023..."
                          className="border-gray-200 focus:border-blue-500 min-h-[80px]"
                        />
                      ) : (
                        <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200 min-h-[80px]">
                          <span className="text-gray-900">Sales demand product xx di PT.XX bertumbuh sebesar xx di tahun 2023...</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Awards */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900 flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
                    Penghargaan yang Diperoleh
                  </h4>
                  <div className="space-y-2">
                    {isEditMode ? (
                      <Input
                        placeholder="Best Pharmacy Company Indonesia 2022"
                        className="border-gray-200 focus:border-blue-500"
                      />
                    ) : (
                      <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                        <span className="text-gray-900">Best Pharmacy Company Indonesia 2022</span>
                      </div>
                    )}
                    {isEditMode && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full border-dashed border-gray-300 text-gray-600 hover:border-blue-400 hover:text-blue-600 bg-transparent"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Tambah Penghargaan
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 4: PIC Contacts */}
          <TabsContent value="contacts" className="space-y-6">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900">PIC Contact</CardTitle>
                  <Button onClick={addPicContact} size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah PIC
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  {picContacts.map((contact, index) => (
                    <Card key={contact.id} className="border border-gray-200 bg-gray-50">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <User className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">PIC Contact #{index + 1}</h4>
                              <p className="text-sm text-gray-500">Informasi kontak person in charge</p>
                            </div>
                          </div>
                          {picContacts.length > 1 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removePicContact(contact.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="bg-white rounded-b-lg space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Nama PIC</Label>
                            {isEditMode ? (
                              <Input placeholder="Nama lengkap" className="border-gray-200 focus:border-blue-500" />
                            ) : (
                              <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                                <span className="text-gray-900">John Doe</span>
                              </div>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Jabatan</Label>
                            {isEditMode ? (
                              <Input placeholder="Jabatan/Posisi" className="border-gray-200 focus:border-blue-500" />
                            ) : (
                              <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                                <span className="text-gray-900">Manager</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Tempat Lahir</Label>
                            {isEditMode ? (
                              <Input placeholder="Kota kelahiran" className="border-gray-200 focus:border-blue-500" />
                            ) : (
                              <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                                <span className="text-gray-900">Jakarta</span>
                              </div>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Tanggal Lahir</Label>
                            {isEditMode ? (
                              <Input type="date" className="border-gray-200 focus:border-blue-500" />
                            ) : (
                              <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                                <span className="text-gray-900">1990-01-01</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">No HP/Email</Label>
                            {isEditMode ? (
                              <Input placeholder="xxx/xxx" className="border-gray-200 focus:border-blue-500" />
                            ) : (
                              <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                                <span className="text-gray-900">+62 81234567890 / john.doe@example.com</span>
                              </div>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Riwayat Pendidikan</Label>
                            {isEditMode ? (
                              <Input
                                placeholder="Pendidikan terakhir"
                                className="border-gray-200 focus:border-blue-500"
                              />
                            ) : (
                              <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                                <span className="text-gray-900">S1</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Agama</Label>
                            {isEditMode ? (
                              <Select>
                                <SelectTrigger className="border-gray-200 focus:border-blue-500">
                                  <SelectValue placeholder="Pilih agama" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="islam">Islam</SelectItem>
                                  <SelectItem value="kristen">Kristen</SelectItem>
                                  <SelectItem value="katolik">Katolik</SelectItem>
                                  <SelectItem value="hindu">Hindu</SelectItem>
                                  <SelectItem value="buddha">Buddha</SelectItem>
                                  <SelectItem value="konghucu">Konghucu</SelectItem>
                                </SelectContent>
                              </Select>
                            ) : (
                              <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                                <span className="text-gray-900">Islam</span>
                              </div>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Hobi</Label>
                            {isEditMode ? (
                              <Input placeholder="Hobi/Minat" className="border-gray-200 focus:border-blue-500" />
                            ) : (
                              <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                                <span className="text-gray-900">Sepak Bola</span>
                              </div>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">Relationship</Label>
                            {isEditMode ? (
                              <Select>
                                <SelectTrigger className="border-gray-200 focus:border-blue-500">
                                  <SelectValue placeholder="Pilih" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="promotor">Promotor</SelectItem>
                                  <SelectItem value="neutral">Neutral</SelectItem>
                                  <SelectItem value="detractor">Detractor</SelectItem>
                                </SelectContent>
                              </Select>
                            ) : (
                              <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                                <span className="text-gray-900">Promotor</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">Role</Label>
                          {isEditMode ? (
                            <Select>
                              <SelectTrigger className="border-gray-200 focus:border-blue-500">
                                <SelectValue placeholder="Pilih role" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="decision-maker">Decision Maker</SelectItem>
                                <SelectItem value="influencer">Influencer</SelectItem>
                                <SelectItem value="user">User</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-200">
                              <span className="text-gray-900">Decision Maker</span>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        {isEditMode && (
          <div className="flex justify-between items-center mt-8 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Auto-save aktif</span>
                <span className="text-xs text-gray-400">• Terakhir disimpan 2 menit lalu</span>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" className="border-gray-300 bg-transparent">
                Simpan Draft
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Save className="w-4 h-4 mr-2" />
                Simpan & Lanjutkan
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
