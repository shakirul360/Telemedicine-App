import { useGetDoctor, getGetDoctorQueryKey } from "@workspace/api-client-react";
import { Link, useParams } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Clock, CalendarDays, Award, ArrowLeft } from "lucide-react";

export function DoctorProfile() {
  const { id } = useParams<{ id: string }>();
  const { data: doctor, isLoading } = useGetDoctor(id || "", {
    query: { enabled: !!id, queryKey: getGetDoctorQueryKey(id || "") }
  });

  if (isLoading) {
    return (
      <div className="flex flex-col gap-8">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-64 w-full rounded-3xl" />
        <Skeleton className="h-48 w-full rounded-3xl" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl font-bold">Doctor not found</h2>
        <Button variant="link" asChild className="mt-4">
          <Link href="/doctors">Back to doctors list</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <Button variant="ghost" asChild className="w-fit -ml-4 text-muted-foreground hover:text-foreground">
        <Link href="/doctors">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Directory
        </Link>
      </Button>

      <div className="grid md:grid-cols-[1fr_350px] gap-8">
        {/* Main Info */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary shrink-0">
              {doctor.name.charAt(0)}
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">{doctor.name}</h1>
                {doctor.emergencyAvailable && (
                  <Badge variant="destructive" className="animate-pulse">Available Now</Badge>
                )}
              </div>
              <p className="text-xl text-primary font-medium">{doctor.specialty}</p>
            </div>
          </div>

          <Card className="border-muted/60 shadow-sm">
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {doctor.description}
              </p>
            </CardContent>
          </Card>

          <Card className="border-muted/60 shadow-sm">
            <CardHeader>
              <CardTitle>Qualifications & Experience</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="flex gap-4">
                <div className="mt-1">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Education</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    {doctor.qualifications.map((q, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1">
                  <Award className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Experience</h3>
                  <p className="text-muted-foreground">{doctor.experienceYears} Years in {doctor.specialty}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Booking Sidebar */}
        <div className="flex flex-col gap-6">
          <Card className="border-primary/20 shadow-md sticky top-24 bg-gradient-to-b from-white to-blue-50/30">
            <CardHeader>
              <CardTitle>Book Appointment</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-sm text-muted-foreground flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" /> Availability
                </h4>
                <div className="flex flex-col gap-2">
                  {doctor.availability.map((time, i) => (
                    <div key={i} className="px-3 py-2 bg-white rounded-md border text-sm font-medium">
                      {time}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-muted-foreground">Session Fee</span>
                  <span className="font-bold text-lg">300৳</span>
                </div>
                <Button size="lg" className="w-full font-semibold text-md" asChild>
                  <Link href={`/booking?doctor=${doctor.id}`}>Book Consultation</Link>
                </Button>
                <p className="text-xs text-center text-muted-foreground mt-3">
                  No account required to book.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
