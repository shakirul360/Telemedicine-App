import { Link } from "wouter";
import { Activity, Download, ShieldPlus, HeartPulse } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { useInstallPrompt } from "@/hooks/use-install-prompt";

export function Layout({ children }: { children: React.ReactNode }) {
  const { canInstall, installApp } = useInstallPrompt();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto max-w-5xl h-16 flex items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
            <Activity className="h-6 w-6" />
            <span className="font-bold text-lg tracking-tight">Telemedicine Care</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/doctors" className="hover:text-primary transition-colors">
              Find a Doctor
            </Link>
            <Link href="/upload" className="hover:text-primary transition-colors">
              Upload Prescription
            </Link>
            <Link href="/booking" className="text-primary hover:text-primary/80 transition-colors font-semibold">
              Book Now
            </Link>
            {canInstall ? (
              <Button size="sm" variant="outline" className="hidden sm:inline-flex" onClick={installApp}>
                <Download className="h-4 w-4" />
                Install App
              </Button>
            ) : null}
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto p-4 md:p-8">
        {children}
      </main>

      <footer className="border-t bg-white mt-auto">
        <div className="container mx-auto max-w-5xl py-8 px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <ShieldPlus className="h-5 w-5 text-primary" />
            <span>Secure & Private Consultations</span>
          </div>
          <div className="flex items-center gap-2">
            <HeartPulse className="h-5 w-5 text-primary" />
            <span>24/7 Available for Bangladesh</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Telemedicine Care</p>
        </div>
      </footer>
    </div>
  );
}
