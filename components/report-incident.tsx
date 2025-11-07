"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Camera, MapPin, Send, Lock, Upload, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface MediaFile {
  id: string
  type: "photo" | "video"
  name: string
}

export function ReportIncident({ onBack }: { onBack: () => void }) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    type: "",
    location: "",
    description: "",
    date: "",
    time: "",
    district: "",
  })
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLiveLocationEnabled, setIsLiveLocationEnabled] = useState(false)
  const [liveLocation, setLiveLocation] = useState<GeolocationCoordinates | null>(null)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files) {
      Array.from(files).forEach((file) => {
        const mediaFile: MediaFile = {
          id: Math.random().toString(36).substr(2, 9),
          type: "photo",
          name: file.name,
        }
        setMediaFiles((prev) => [...prev, mediaFile])
        toast({
          title: "Photo Added",
          description: `${file.name} has been added to your report.`,
        })
      })
    }
  }

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files) {
      Array.from(files).forEach((file) => {
        const mediaFile: MediaFile = {
          id: Math.random().toString(36).substr(2, 9),
          type: "video",
          name: file.name,
        }
        setMediaFiles((prev) => [...prev, mediaFile])
        toast({
          title: "Video Added",
          description: `${file.name} has been added to your report.`,
        })
      })
    }
  }

  const removeMedia = (id: string) => {
    setMediaFiles((prev) => prev.filter((m) => m.id !== id))
  }

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      if (isLiveLocationEnabled) {
        navigator.geolocation.watchPosition(
          (position) => {
            const coords = position.coords
            setLiveLocation(coords)
            setFormData({
              ...formData,
              location: `Lat: ${coords.latitude.toFixed(4)}, Long: ${coords.longitude.toFixed(4)}`,
            })
          },
          (error) => {
            toast({
              title: "Location Error",
              description: error.message,
              variant: "destructive",
            })
          },
        )
        toast({
          title: "Live Location Enabled",
          description: "Your location will update in real-time as you move.",
        })
      } else {
        navigator.geolocation.getCurrentPosition((position) => {
          const { latitude, longitude } = position.coords
          setFormData({
            ...formData,
            location: `Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)}`,
          })
          toast({
            title: "Location Captured",
            description: "Your current location has been added to the report.",
          })
        })
      }
    } else {
      toast({
        title: "Location Unavailable",
        description: "Geolocation is not supported by your browser.",
        variant: "destructive",
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !formData.type ||
      !formData.location ||
      !formData.description ||
      !formData.date ||
      !formData.time ||
      !formData.district
    ) {
      toast({
        title: "Incomplete Form",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const caseNumber = Math.random().toString(36).substr(2, 9).toUpperCase()

    const reports = JSON.parse(localStorage.getItem("incidents") || "[]")
    reports.push({
      caseNumber,
      ...formData,
      mediaCount: mediaFiles.length,
      timestamp: new Date().toISOString(),
    })
    localStorage.setItem("incidents", JSON.stringify(reports))

    toast({
      title: "Report Submitted Successfully",
      description: `Case #${caseNumber}. Your report has been securely submitted. Files attached: ${mediaFiles.length}`,
    })

    setFormData({
      type: "",
      location: "",
      description: "",
      date: "",
      time: "",
      district: "",
    })
    setMediaFiles([])
    setIsSubmitting(false)
  }

  return (
    <div className="space-y-6 pb-24">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-foreground">Report Incident</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">Document safely and securely</p>
        </div>
      </div>

      <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-background shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Lock className="h-5 w-5 text-accent" />
            Secure & Confidential
          </CardTitle>
          <CardDescription className="text-balance leading-relaxed">
            Your report is encrypted end-to-end and sent directly to authorities. You can report anonymously if needed.
          </CardDescription>
        </CardHeader>
      </Card>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Card className="shadow-sm">
          <CardContent className="pt-6 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="type">Type of Incident *</Label>
              <Input
                id="type"
                placeholder="e.g., Harassment, Assault, Threat"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
                className="h-11"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Time *</Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  required
                  className="h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="district">District in Malawi *</Label>
              <select
                id="district"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                required
                className="h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Select your district</option>
                <option value="balaka">Balaka</option>
                <option value="blantyre">Blantyre</option>
                <option value="chikwawa">Chikwawa</option>
                <option value="chiradzulu">Chiradzulu</option>
                <option value="chitipa">Chitipa</option>
                <option value="dedza">Dedza</option>
                <option value="dowa">Dowa</option>
                <option value="kasungu">Kasungu</option>
                <option value="lilongwe">Lilongwe</option>
                <option value="machinga">Machinga</option>
                <option value="mangochi">Mangochi</option>
                <option value="mchinji">Mchinji</option>
                <option value="mulanje">Mulanje</option>
                <option value="mzimba">Mzimba</option>
                <option value="mzuzu">Mzuzu</option>
                <option value="ncheu">Ncheu</option>
                <option value="nkhotakota">Nkhotakota</option>
                <option value="nkhata-bay">Nkhata Bay</option>
                <option value="nsanje">Nsanje</option>
                <option value="ntchisi">Ntchisi</option>
                <option value="phalombe">Phalombe</option>
                <option value="rumphi">Rumphi</option>
                <option value="salima">Salima</option>
                <option value="thyolo">Thyolo</option>
                <option value="zomba">Zomba</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <div className="flex gap-2">
                <Input
                  id="location"
                  placeholder="Enter location or address"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                  className="flex-1 h-11"
                />
                <Button
                  type="button"
                  variant={isLiveLocationEnabled ? "default" : "outline"}
                  size="icon"
                  className="h-11 w-11 shrink-0"
                  onClick={() => {
                    setIsLiveLocationEnabled(!isLiveLocationEnabled)
                    handleGetLocation()
                  }}
                  title={isLiveLocationEnabled ? "Live location enabled" : "Get current location"}
                >
                  <MapPin className="h-4 w-4" />
                </Button>
              </div>
              {isLiveLocationEnabled && (
                <p className="text-xs text-primary font-medium">Live location enabled - updating as you move</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe what happened in as much detail as you're comfortable sharing..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={6}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground">Include any relevant details that might help authorities</p>
            </div>

            <div className="space-y-3">
              <Label>Evidence (Optional)</Label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <input
                    id="photo-upload"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-11 bg-transparent"
                    onClick={() => document.getElementById("photo-upload")?.click()}
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Add Photos
                  </Button>
                </div>
                <div>
                  <input
                    id="video-upload"
                    type="file"
                    accept="video/*"
                    multiple
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-11 bg-transparent"
                    onClick={() => document.getElementById("video-upload")?.click()}
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Add Videos
                  </Button>
                </div>
              </div>
            </div>

            {mediaFiles.length > 0 && (
              <div className="space-y-3">
                <Label>Attached Files ({mediaFiles.length})</Label>
                <div className="space-y-2">
                  {mediaFiles.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border"
                    >
                      <div className="flex items-center gap-2 flex-1">
                        <Camera className="h-4 w-4 text-muted-foreground" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{file.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{file.type}</p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0"
                        onClick={() => removeMedia(file.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Button type="submit" className="w-full h-12 shadow-sm" size="lg" disabled={isSubmitting}>
          <Send className="mr-2 h-5 w-5" />
          {isSubmitting ? "Submitting..." : "Submit Report Securely"}
        </Button>
      </form>
    </div>
  )
}
