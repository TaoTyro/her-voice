"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AlertCircle,
  Phone,
  Users,
  FileText,
  Home,
  Bell,
  Heart,
  MapPin,
  Volume2,
  VolumeX,
  Settings,
} from "lucide-react"
import { EmergencyButton } from "@/components/emergency-button"
import { TrustedContacts } from "@/components/trusted-contacts"
import { ReportIncident } from "@/components/report-incident"
import { SafetyResources } from "@/components/safety-resources"
import { useLocationSettings } from "@/components/location-manager"
import Link from "next/link"
import { Chatbot } from "@/components/chatbot"
import { useToast } from "@/hooks/use-toast"
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase"; 
import { useRouter } from "next/navigation";

export default function SafePlace() {
  const [activeTab, setActiveTab] = useState <"home" | "contacts" | "report" | "resources" | "settings">("home")
  const { toast } = useToast()
  const { settings, toggleLocationSharing, toggleSilentMode } = useLocationSettings()
  const [settingsData, setSettingsData] = useState({
    fullName: "",
    email: "",
    phone: "",
  })

  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Derive username from Firebase user
 const username = user?.displayName
  ? user.displayName
  : user?.email
  ? user.email.split("@")[0]
  : null;

 const prettyUsername = username
  ? username.charAt(0).toUpperCase() + username.slice(1)
  : null;

   useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (user) {
      //  Check if this user is the admin
      const adminEmail = "admin@gmail.com"; // <-- Replace with your admin email
      if (user.email === adminEmail) {
        router.replace("/dashboard");
      } else {
        // Non-admins are redirected away
        setUser(user);
      }
    } 
    setLoading(false);
  });

  return () => unsubscribe();
}, [router]);


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading your safety hub...</div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-sm">
                <Heart className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground tracking-tight">Her SafePlace</h1>
                <p className="text-xs text-muted-foreground">Empowering Women with Safety</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
  {user ? (
     <>
      <span className="text-sm text-muted-foreground">
        Welcome, <strong className="text-foreground">{prettyUsername}</strong>
      </span>
      
      <Button
        variant="outline" className="bg-transparent"
        size="sm"
        onClick={async () => {
          await auth.signOut();
          router.replace("/login");
        }}
      >
        Logout
      </Button>
      
    </>
  ) : (
    <>
      <Link href="/login">
        <Button variant="outline" size="sm" className="bg-transparent">
          Sign In
        </Button>
      </Link>
      <Link href="/signup">
        <Button size="sm">Sign Up</Button>
      </Link>
    </>
  )}
  <Button variant="ghost" size="icon" className="rounded-full">
    <Bell className="h-5 w-5" />
  </Button>
</div>

          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Chatbot />
        {activeTab === "home" && (
          <div className="space-y-6">
            <div className="text-center space-y-2 mb-8">
              <h2 className="text-2xl font-bold text-foreground text-balance">Welcome to Your Safety Hub</h2>
              <p className="text-muted-foreground text-balance leading-relaxed">
                We're here to support you. Access emergency help, manage trusted contacts, and find resources whenever
                you need them.
              </p>
            </div>

            <Card className="border-primary/30 bg-gradient-to-br from-primary/5 via-accent/5 to-background shadow-sm">
              <CardHeader className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  <CardTitle className="text-xl text-balance">Emergency SOS</CardTitle>
                </div>
                <CardDescription className="text-balance leading-relaxed">
                  {settings.silentModeEnabled
                    ? "Tap the button 3 times rapidly to trigger emergency alerts discreetly"
                    : "Press and hold the button below for 3 seconds to instantly alert authorities and your trusted contacts"}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <EmergencyButton />
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Heart className="h-5 w-5 text-primary" />
                  Safety Features
                </CardTitle>
                <CardDescription className="leading-relaxed">Configure your safety preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted">
                  <div className="space-y-1">
                    <p className="font-medium text-foreground flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Location Sharing
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {settings.shareLocationEnabled
                        ? "Currently sharing your location"
                        : "Share your location with trusted contacts during emergencies"}
                    </p>
                  </div>
                  <Button
                    variant={settings.shareLocationEnabled ? "default" : "outline"}
                    size="sm"
                    className="shrink-0"
                    onClick={toggleLocationSharing}
                  >
                    {settings.shareLocationEnabled ? "Disable" : "Enable"}
                  </Button>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted">
                  <div className="space-y-1">
                    <p className="font-medium text-foreground flex items-center gap-2">
                      {settings.silentModeEnabled ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      Silent Mode
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {settings.silentModeEnabled
                        ? "Active - tap SOS button 3 times to trigger"
                        : "Discreet emergency activation via triple-tap"}
                    </p>
                  </div>
                  <Button
                    variant={settings.silentModeEnabled ? "default" : "outline"}
                    size="sm"
                    className="shrink-0"
                    onClick={toggleSilentMode}
                  >
                    {settings.silentModeEnabled ? "Deactivate" : "Activate"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-background shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertCircle className="h-5 w-5 text-accent" />
                  Need Support?
                </CardTitle>
                <CardDescription className="leading-relaxed">
                  Access helplines, counseling services, and safety resources available 24/7
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-transparent" variant="outline" onClick={() => setActiveTab("resources")}>
                  View Safety Resources
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "contacts" && <TrustedContacts onBack={() => setActiveTab("home")} />}
        {activeTab === "report" && <ReportIncident onBack={() => setActiveTab("home")} />}
        {activeTab === "resources" && <SafetyResources onBack={() => setActiveTab("home")} />}
        {activeTab === "settings" && (
  user ? (
    /* your existing settings card */
    <div className="space-y-6">
      <Card>
        
              <CardHeader>
                <CardTitle>Settings & Profile</CardTitle>
                <CardDescription>Manage your account and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={settingsData.fullName}
                    onChange={(e) => setSettingsData({ ...settingsData, fullName: e.target.value })}
                    className="w-full mt-2 px-4 py-2 border border-border rounded-lg bg-input text-foreground"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={settingsData.email}
                    onChange={(e) => setSettingsData({ ...settingsData, email: e.target.value })}
                    className="w-full mt-2 px-4 py-2 border border-border rounded-lg bg-input text-foreground"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={settingsData.phone}
                    onChange={(e) => setSettingsData({ ...settingsData, phone: e.target.value })}
                    className="w-full mt-2 px-4 py-2 border border-border rounded-lg bg-input text-foreground"
                  />
                </div>
                <Button
                  className="w-full"
                  onClick={() => {
                    localStorage.setItem("userSettings", JSON.stringify(settingsData))
                    toast({ title: "Profile Updated", description: "Your profile has been saved successfully." })
                  }}
                >
                  Save Changes
                </Button>
                <Button variant="destructive" className="w-full"
                onClick={async () => {
          await auth.signOut();
          router.replace("/login");
        }}>
                  Logout
                </Button>
              </CardContent>
            
      </Card>
    </div>
  ) : (
    <Card className="p-6 text-center">
      <CardTitle className="mb-2">Sign In Required</CardTitle>
      <CardDescription>Login to manage your settings and profile.</CardDescription>
      <div className="mt-4 flex justify-center gap-3">
        <Link href="/login"><Button variant="outline">Sign In</Button></Link>
        <Link href="/signup"><Button>Sign Up</Button></Link>
      </div>
    </Card>
  )
)}  
      </main>

      <nav className="fixed bottom-0 left-0 right-0 border-t border-border/50 bg-card/95 backdrop-blur-md shadow-lg">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="grid grid-cols-5 gap-1 py-3">
            <Button
              variant={activeTab === "home" ? "default" : "ghost"}
              className="flex flex-col gap-1.5 h-auto py-3 rounded-xl"
              onClick={() => setActiveTab("home")}
            >
              <Home className="h-5 w-5" />
              <span className="text-xs font-medium">Home</span>
            </Button>
            <Button
              variant={activeTab === "contacts" ? "default" : "ghost"}
              className="flex flex-col gap-1.5 h-auto py-3 rounded-xl"
              onClick={() => setActiveTab("contacts")}
            >
              <Users className="h-5 w-5" />
              <span className="text-xs font-medium">Contacts</span>
            </Button>
            <Button
              variant={activeTab === "report" ? "default" : "ghost"}
              className="flex flex-col gap-1.5 h-auto py-3 rounded-xl"
              onClick={() => setActiveTab("report")}
            >
              <FileText className="h-5 w-5" />
              <span className="text-xs font-medium">Report</span>
            </Button>
            <Button
              variant={activeTab === "resources" ? "default" : "ghost"}
              className="flex flex-col gap-1.5 h-auto py-3 rounded-xl"
              onClick={() => setActiveTab("resources")}
            >
              <Phone className="h-5 w-5" />
              <span className="text-xs font-medium">Resources</span>
            </Button>
            <Button
              variant={activeTab === "settings" ? "default" : "ghost"}
              className="flex flex-col gap-1.5 h-auto py-3 rounded-xl"
              onClick={() => setActiveTab("settings")}
            >
              <Settings className="h-5 w-5" />
              <span className="text-xs font-medium">Settings</span>
            </Button>
          </div>
        </div>
      </nav>
    </div>
  )
}
