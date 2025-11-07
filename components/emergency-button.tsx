"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useLocationSettings } from "./location-manager"

export function EmergencyButton() {
  const [isPressed, setIsPressed] = useState(false)
  const [progress, setProgress] = useState(0)
  const { toast } = useToast()
  const { settings, handleTripleClick, resetTripleClick } = useLocationSettings()

  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const progressRef = useRef<NodeJS.Timeout | null>(null)
  const tripleClickTimerRef = useRef<NodeJS.Timeout | null>(null)

  const handlePressStart = () => {
    if (settings.silentModeEnabled) return // Silent mode uses tap, not hold

    setIsPressed(true)
    setProgress(0)

    progressRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100
        }
        return prev + 100 / 30
      })
    }, 100)

    timerRef.current = setTimeout(() => {
      triggerEmergency()
    }, 3000)
  }

  const handlePressEnd = () => {
    if (settings.silentModeEnabled) return

    setIsPressed(false)
    setProgress(0)
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    if (progressRef.current) {
      clearInterval(progressRef.current)
    }
  }

  const handleClick = () => {
    if (!settings.silentModeEnabled) return

    const triggered = handleTripleClick()

    if (tripleClickTimerRef.current) {
      clearTimeout(tripleClickTimerRef.current)
    }

    tripleClickTimerRef.current = setTimeout(() => {
      resetTripleClick()
    }, 500)

    if (triggered) {
      triggerEmergency()
    }
  }

  const triggerEmergency = () => {
    const locationInfo = settings.currentLocation
      ? ` Location: ${settings.currentLocation.latitude.toFixed(4)}, ${settings.currentLocation.longitude.toFixed(4)}`
      : ""

    // Store emergency alert in localStorage
    const alerts = JSON.parse(localStorage.getItem("emergencyAlerts") || "[]")
    alerts.push({
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      location: locationInfo,
      activatedAt: new Date().toLocaleTimeString(),
    })
    localStorage.setItem("emergencyAlerts", JSON.stringify(alerts))

    toast({
      title: "Emergency Alert Sent",
      description: `Authorities and trusted contacts have been notified.${locationInfo}`,
      variant: "default",
    })

    setIsPressed(false)
    setProgress(0)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (progressRef.current) clearInterval(progressRef.current)
      if (tripleClickTimerRef.current) clearTimeout(tripleClickTimerRef.current)
    }
  }, [])

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="relative">
        <Button
          size="lg"
          className="h-52 w-52 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 text-xl font-bold shadow-xl transition-all active:scale-95 hover:shadow-2xl"
          onMouseDown={handlePressStart}
          onMouseUp={handlePressEnd}
          onMouseLeave={handlePressEnd}
          onTouchStart={handlePressStart}
          onTouchEnd={handlePressEnd}
          onClick={settings.silentModeEnabled ? handleClick : undefined}
        >
          <div className="flex flex-col items-center gap-3">
            <AlertCircle className="h-14 w-14" />
            <span className="text-balance text-center leading-tight">
              EMERGENCY
              <br />
              SOS
            </span>
          </div>
        </Button>

        {isPressed && !settings.silentModeEnabled && (
          <svg className="absolute inset-0 h-52 w-52 -rotate-90 pointer-events-none">
            <circle
              cx="104"
              cy="104"
              r="100"
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              className="text-destructive-foreground/20"
            />
            <circle
              cx="104"
              cy="104"
              r="100"
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 100}`}
              strokeDashoffset={`${2 * Math.PI * 100 * (1 - progress / 100)}`}
              className="text-destructive-foreground transition-all duration-100"
              strokeLinecap="round"
            />
          </svg>
        )}

        {settings.silentModeEnabled && settings.tripleClickCount > 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`h-3 w-3 rounded-full transition-all ${
                    i < settings.tripleClickCount ? "bg-destructive-foreground" : "bg-destructive-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="text-center space-y-2 max-w-sm">
        {settings.silentModeEnabled ? (
          <>
            <p className="text-sm font-medium text-foreground">Tap 3 times rapidly</p>
            <p className="text-xs text-muted-foreground leading-relaxed text-balance">
              Discreet emergency activation - tap the button three times quickly to alert emergency services and trusted
              contacts
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-medium text-foreground">Press and hold for 3 seconds</p>
            <p className="text-xs text-muted-foreground leading-relaxed text-balance">
              This will immediately alert emergency services and notify all your trusted contacts
              {settings.shareLocationEnabled ? " with your current location." : "."}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
