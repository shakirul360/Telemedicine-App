import { useCreateConsultation, useGetAppointment, getGetAppointmentQueryKey } from "@workspace/api-client-react";
import { Link, useParams } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Video, ShieldAlert, AlertCircle, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function Consultation() {
  const { id } = useParams<{ id: string }>();
  const [roomUrl, setRoomUrl] = useState<string | null>(null);
  
  const { data: appointment, isLoading: isApptLoading } = useGetAppointment(id || "", {
    query: { enabled: !!id && !roomUrl, queryKey: getGetAppointmentQueryKey(id || "") }
  });
  
  const createConsultation = useCreateConsultation();

  const handleJoin = () => {
    if (!id || !appointment) return;
    
    createConsultation.mutate({
      data: {
        appointmentId: id,
        participantName: appointment.patientName
      }
    }, {
      onSuccess: (room) => {
        setRoomUrl(room.joinUrl);
      }
    });
  };

  if (roomUrl) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex flex-col">
        <div className="h-14 bg-gray-900 flex items-center justify-between px-4 text-white border-b border-gray-800">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white" onClick={() => setRoomUrl(null)}>
              <ArrowLeft className="h-4 w-4 mr-2" /> Leave Session
            </Button>
            <span className="font-medium text-sm text-gray-400">Encrypted Consultation</span>
          </div>
          <div className="font-bold">Dr. {appointment?.doctorName}</div>
        </div>
        <div className="flex-1 w-full relative">
          <iframe 
            src={roomUrl} 
            allow="camera; microphone; fullscreen; display-capture"
            className="absolute inset-0 w-full h-full border-0"
            title="Video Consultation"
          />
        </div>
      </div>
    );
  }

  if (isApptLoading) {
    return (
      <div className="max-w-xl mx-auto flex flex-col gap-6 mt-12">
        <Skeleton className="h-64 w-full rounded-2xl" />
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
    <div className="max-w-xl mx-auto mt-8 animate-in fade-in duration-500">
      
      <Alert className="mb-6 bg-blue-50 text-blue-900 border-blue-200">
        <ShieldAlert className="h-4 w-4 text-blue-600" />
        <AlertTitle className="text-blue-800 font-bold">Secure Environment</AlertTitle>
        <AlertDescription className="text-blue-700/80">
          This consultation is strictly confidential and end-to-end encrypted.
        </AlertDescription>
      </Alert>

      <Card className="border-muted/60 shadow-xl overflow-hidden">
        <CardHeader className="bg-primary text-primary-foreground text-center py-10">
          <div className="h-20 w-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <Video className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">Ready to join?</CardTitle>
          <CardDescription className="text-primary-foreground/80 mt-2">
            Your doctor is preparing the virtual room.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          
          <div className="bg-muted/30 rounded-xl p-4 flex flex-col gap-2 text-center">
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Session Details</p>
            <p className="text-xl font-bold text-gray-900">{appointment.doctorName}</p>
            <p className="text-primary font-medium">{appointment.specialty}</p>
            <p className="text-sm text-muted-foreground mt-2">Duration: {appointment.sessionMinutes} Minutes</p>
          </div>

          <div className="space-y-4">
            <Button 
              size="lg" 
              className="w-full h-16 text-lg font-bold shadow-lg"
              onClick={handleJoin}
              disabled={createConsultation.isPending}
            >
              {createConsultation.isPending ? "Connecting..." : "Join Video Call"}
            </Button>
            <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
              <AlertCircle className="h-3 w-3" /> Please allow camera and microphone access when prompted.
            </p>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
