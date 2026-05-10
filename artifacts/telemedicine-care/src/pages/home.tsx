import { useGetTelemedicineSummary, useListEmergencyDoctors } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ArrowRight, Clock, Video, UploadCloud, ShieldPlus, Users, Activity, ActivitySquare } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function Home() {
  const { data: summary, isLoading: isSummaryLoading } = useGetTelemedicineSummary();
  const { data: emergencyDoctors, isLoading: isEmergencyLoading } = useListEmergencyDoctors();

  return (
    <div className="flex flex-col gap-12 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground px-6 py-16 md:px-12 md:py-24 shadow-xl">
        <div className="relative z-10 max-w-2xl flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-medium w-fit">
            <ActivitySquare className="h-4 w-4" />
            <span>Fast, Reliable Care</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            Healthcare at your fingertips, <br/> anytime in Bangladesh.
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-xl leading-relaxed">
            Connect with specialist doctors through secure video consultations. No account required. Immediate access when you need it most.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <Button size="lg" variant="secondary" className="font-semibold" asChild>
              <Link href="/booking">Book Consultation</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white" asChild>
              <Link href="/doctors">Browse Doctors</Link>
            </Button>
          </div>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full absolute transform translate-x-1/4 -translate-y-1/4">
            <path fill="#ffffff" d="M45.7,-76.4C58.9,-69.3,69.1,-55.3,77.3,-40.7C85.5,-26.1,91.8,-11,91.2,3.9C90.6,18.8,83.1,33.5,74.1,46.8C65.1,60.1,54.7,71.9,41.4,78.8C28.1,85.6,12.1,87.4,-2.9,92.3C-17.9,97.1,-31.8,99.9,-44.6,94.5C-57.4,89.1,-69.1,75.4,-77.2,60.2C-85.3,45,-89.9,28.2,-91.1,11.3C-92.3,-5.6,-90,-22.7,-82.1,-37.2C-74.2,-51.7,-60.7,-63.5,-46.4,-69.8C-32.1,-76.1,-17.1,-76.9,-1.2,-74.6C14.7,-72.3,29.4,-66.9,45.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
      </section>

      {/* Stats / Summary */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {isSummaryLoading ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)
        ) : summary ? (
          <>
            <Card className="bg-blue-50/50 border-none shadow-sm">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-2">
                <Users className="h-8 w-8 text-primary mb-2" />
                <p className="text-3xl font-bold text-primary">{summary.doctorCount}</p>
                <p className="text-sm text-muted-foreground font-medium">Specialist Doctors</p>
              </CardContent>
            </Card>
            <Card className="bg-blue-50/50 border-none shadow-sm">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-2">
                <Activity className="h-8 w-8 text-primary mb-2" />
                <p className="text-3xl font-bold text-primary">{summary.departmentCount}</p>
                <p className="text-sm text-muted-foreground font-medium">Departments</p>
              </CardContent>
            </Card>
            <Card className="bg-blue-50/50 border-none shadow-sm">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-2">
                <Clock className="h-8 w-8 text-primary mb-2" />
                <p className="text-3xl font-bold text-primary">~{summary.averageWaitMinutes}m</p>
                <p className="text-sm text-muted-foreground font-medium">Avg. Wait Time</p>
              </CardContent>
            </Card>
            <Card className="bg-blue-50/50 border-none shadow-sm">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-2">
                <ShieldPlus className="h-8 w-8 text-primary mb-2" />
                <p className="text-3xl font-bold text-primary">{summary.sessionPriceBdt}৳</p>
                <p className="text-sm text-muted-foreground font-medium">Flat Session Fee</p>
              </CardContent>
            </Card>
          </>
        ) : null}
      </section>

      {/* Quick Services */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/booking" className="group">
            <Card className="h-full border-muted/60 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Video className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Video Consultation</CardTitle>
                <CardDescription className="text-base mt-2">
                  Connect with doctors securely from anywhere. High quality video and audio.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/upload" className="group">
            <Card className="h-full border-muted/60 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Upload Prescription</CardTitle>
                <CardDescription className="text-base mt-2">
                  Send your previous prescriptions or lab reports securely for doctor review.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/doctors" className="group">
            <Card className="h-full border-muted/60 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Specialist Care</CardTitle>
                <CardDescription className="text-base mt-2">
                  Browse our directory of qualified doctors across multiple specialties.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </section>

      {/* Emergency Doctors */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            Available Now
          </h2>
          <Button variant="ghost" className="text-primary" asChild>
            <Link href="/doctors">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {isEmergencyLoading ? (
            Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-2xl" />)
          ) : emergencyDoctors?.map(doctor => (
            <Card key={doctor.id} className="overflow-hidden border-muted/60 shadow-sm transition-all hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-xl font-bold text-primary">
                    {doctor.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
                    <p className="text-sm text-primary font-medium">{doctor.specialty}</p>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{doctor.description}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <Button size="sm" asChild>
                        <Link href={`/booking?doctor=${doctor.id}`}>Book Now</Link>
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/doctor/${doctor.id}`}>Profile</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {emergencyDoctors?.length === 0 && (
            <p className="text-muted-foreground">No emergency doctors available at the moment. Please browse our regular listings.</p>
          )}
        </div>
      </section>

    </div>
  );
}
