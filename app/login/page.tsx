"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, Eye, EyeOff, ArrowLeft, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/firebase";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (password.length <= 6) {
      alert("Password must be more than 6 characters!")
      return
    }

    setIsLoading(true)

    try {
  setIsLoading(true);
  
  // 🔥 Sign in with Firebase
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  console.log("✅ Logged in:", user.email);

  // Store in localStorage (optional for local session)
  //localStorage.setItem("isLoggedIn", "true");
  //localStorage.setItem("userEmail", user.email || "");

  setIsLoading(false);
  router.push("/");
} catch (error: any) {
  setIsLoading(false);
  console.error("❌ Login failed:", error.message);
  alert("Invalid email or password. Please try again.");
}

  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg">
              <Shield className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground tracking-tight text-balance">Welcome</h1>
            <p className="text-muted-foreground mt-2 text-balance leading-relaxed">Sign in to access your safety hub</p>
          </div>
        </div>

        {/* Login Card */}
        <Card className="shadow-xl border-border/50">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl text-balance">Sign In</CardTitle>
            <CardDescription className="text-balance leading-relaxed">
              Enter your credentials to continue
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-medium">
                    Password
                  </Label>
                  <Link
                    href="/forgot-password"
                    className="text-sm text-primary hover:text-primary/80 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-11 w-11 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
                {password && password.length <= 6 && (
                  <div className="flex items-center gap-2 mt-2">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    <p className="text-xs text-red-600">Password must be more than 6 characters</p>
                  </div>
                )}
              </div>

              <Button type="submit" className="w-full h-11 text-base" disabled={isLoading || password.length <= 6}>
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Signing in...
                  </div>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/signup" className="text-primary font-medium hover:text-primary/80 transition-colors">
                  Create one
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Access */}
        <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-background shadow-sm">
          <CardContent className="pt-6">
            <div className="text-center space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">
                In an emergency? You don't need to sign in.
              </p>
              <Link href="/">
                <Button variant="outline" className="w-full bg-transparent">
                  Access Emergency Features
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Notice */}
        <p className="text-xs text-center text-muted-foreground leading-relaxed px-4">
          Your privacy and safety are our top priority. All data is encrypted and secure.
        </p>
      </div>
    </div>
  )
}
