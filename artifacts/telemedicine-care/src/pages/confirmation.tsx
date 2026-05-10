import { useGetAppointment, getGetAppointmentQueryKey } from "@workspace/api-client-react";
import { Link, useParams } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarCheck, Clock, User, CreditCard, ChevronRight } from "lucide-react";

export function Confirmation() {
  const { id } = useParams<{ id: string }>();
  const { data: appointment, isLoading } = useGetAppointment(id || "", {
    query: { enabled: !!id, queryKey: getGetAppointmentQueryKey(id || "") }
  });

  if (isLoading) {
    return (
      <div className="max-w-xl mx-auto flex flex-col gap-6">
        <Skeleton className="h-12 w-64 mx-auto" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl font-bold">Appointment not found</h2>
        <Button variant="link" asChild className="mt-4">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto animate-in zoom-in-95 duration-500">
      <div className="text-center mb-8">
        <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CalendarCheck className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Booking Confirmed!</h1>
        <p className="text-muted-foreground mt-2">Your appointment has been saved successfully.</p>
      </div>

      <Card className="border-muted/60 shadow-lg overflow-hidden">
        <div className="bg-primary/5 px-6 py-4 border-b border-primary/10">
          <p className="text-sm font-medium text-primary">Appointment ID: #{appointment.id.substring(0, 8)}</p>
        </div>
        <CardContent className="p-6 space-y-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <User className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground font-medium">Patient</p>
                <p className="text-lg font-semibold">{appointment.patientName}</p>
                <p className="text-sm text-muted-foreground">{appointment.phone}</p>
              </div>
            </div>
            
            <div className="h-px bg-border" />
            
            <div className="flex items-start gap-4">
              <div className="h-5 w-5 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-[10px] mt-0.5 shrink-0">
                Dr
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Doctor</p>
                <p className="text-lg font-semibold">{appointment.doctorName}</p>
                <p className="text-sm text-primary">{appointment.specialty}</p>
              </div>
            </div>

            <div className="h-px bg-border" />

            <div className="flex items-start gap-4">
              <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground font-medium">Time & Duration</p>
                <p className="text-lg font-semibold">{appointment.time}</p>
                <p className="text-sm text-muted-foreground">{appointment.sessionMinutes} Minutes Session</p>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-muted/30 p-6 flex-col gap-4 border-t">
          <div className="w-full flex justify-between items-center mb-2">
            <span className="font-semibold text-muted-foreground flex items-center gap-2">
              <CreditCard className="h-4 w-4" /> Total Amount
            </span>
            <span className="text-2xl font-bold text-primary">{appointment.priceBdt}৳</span>
          </div>
          
          <Button size="lg" className="w-full font-bold text-md h-14" asChild>
            <Link href={`/payment/${appointment.id}`}>
              Proceed to Payment <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Payment is required to join the consultation room.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
