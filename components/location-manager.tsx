"use client"

import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

export interface LocationSettings {
  shareLocationEnabled: boolean
  silentModeEnabled: boolean
  tripleClickCount: number
  currentLocation: { latitude: number; longitude: number } | null
  watchId: number | null
}

const DEFAULT_SETTINGS: LocationSettings = {
  shareLocationEnabled: false,
  silentModeEnabled: false,
  tripleClickCount: 0,
  currentLocation: null,
  watchId: null,
}

export function useLocationSettings() {
  const { toast } = useToast()
  const [settings, setSettings] = useState<LocationSettings>(DEFAULT_SETTINGS)

  // Initialize from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("locationSettings")
    if (saved) {
      try {
        setSettings(JSON.parse(saved))
      } catch (e) {
        setSettings(DEFAULT_SETTINGS)
      }
    }
  }, [])

  // Save to localStorage whenever settings change
  useEffect(() => {
    localStorage.setItem("locationSettings", JSON.stringify(settings))
  }, [settings])

  const startLocationSharing = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Location Not Supported",
        description: "Geolocation is not available on this device.",
        variant: "destructive",
      })
      return
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setSettings((prev) => ({
          ...prev,
          currentLocation: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
        }))
      },
      (error) => {
        toast({
          title: "Location Error",
          description: error.message,
          variant: "destructive",
        })
      },
      { enableHighAccuracy: true },
    )

    setSettings((prev) => ({
      ...prev,
      shareLocationEnabled: true,
      watchId,
    }))

    toast({
      title: "Location Sharing Enabled",
      description: "Your location will be shared during emergencies.",
    })
  }

  const stopLocationSharing = () => {
    if (settings.watchId !== null) {
      navigator.geolocation.clearWatch(settings.watchId)
    }

    setSettings((prev) => ({
      ...prev,
      shareLocationEnabled: false,
      watchId: null,
    }))

    toast({
      title: "Location Sharing Disabled",
      description: "Location sharing has been turned off.",
    })
  }

  const toggleLocationSharing = () => {
    if (settings.shareLocationEnabled) {
      stopLocationSharing()
    } else {
      startLocationSharing()
    }
  }

  const toggleSilentMode = () => {
    setSettings((prev) => ({
      ...prev,
      silentModeEnabled: !prev.silentModeEnabled,
    }))

    toast({
      title: settings.silentModeEnabled ? "Silent Mode Deactivated" : "Silent Mode Activated",
      description: settings.silentModeEnabled
        ? "Emergency activation will require 3-second hold again."
        : "Tap the SOS button 3 times rapidly to trigger emergency.",
    })
  }

  const handleTripleClick = () => {
    setSettings((prev) => ({
      ...prev,
      tripleClickCount: prev.tripleClickCount + 1,
    }))

    if (settings.tripleClickCount >= 2) {
      setSettings((prev) => ({
        ...prev,
        tripleClickCount: 0,
      }))
      return true // Signal that emergency should be triggered
    }

    return false
  }

  const resetTripleClick = () => {
    setSettings((prev) => ({
      ...prev,
      tripleClickCount: 0,
    }))
  }

  return {
    settings,
    toggleLocationSharing,
    toggleSilentMode,
    handleTripleClick,
    resetTripleClick,
  }
}
