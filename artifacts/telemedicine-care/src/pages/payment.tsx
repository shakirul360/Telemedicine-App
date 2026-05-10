import { useCreatePayment, useGetAppointment, getGetAppointmentQueryKey } from "@workspace/api-client-react";
import { Link, useParams } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, CreditCard, ShieldCheck } from "lucide-react";
import { useState } from "react";

export function Payment() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { data: appointment, isLoading } = useGetAppointment(id || "", {
    query: { enabled: !!id && !isSuccess, queryKey: getGetAppointmentQueryKey(id || "") }
  });
  
  const createPayment = useCreatePayment();

  const handlePayment = (method: string) => {
    if (!id || !appointment) return;
    
    createPayment.mutate({
      data: {
        appointmentId: id,
        amountBdt: appointment.priceBdt,
        method: method
      }
    }, {
      onSuccess: () => {
        setIsSuccess(true);
        toast({
          title: "Payment Successful",
          description: "Your session is fully confirmed.",
        });
      },
      onError: (err) => {
        toast({
          title: "Payment Failed",
          description: err.message || "Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  if (isLoading && !isSuccess) {
    return (
      <div className="max-w-md mx-auto flex flex-col gap-6">
        <Skeleton className="h-8 w-48 mx-auto" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="max-w-md mx-auto mt-12 animate-in zoom-in duration-300">
        <Card className="border-green-200 bg-green-50/50 shadow-sm text-center">
          <CardContent className="pt-10 pb-10 flex flex-col items-center gap-4">
            <div className="h-20 w-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-inner">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Confirmed</h2>
              <p className="text-muted-foreground mb-6">Your appointment is locked in.</p>
            </div>
            <Button size="lg" className="w-full font-bold h-14" asChild>
              <Link href={`/consultation/${id}`}>Enter Consultation Room</Link>
            </Button>
          </CardContent>
        </Card>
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
    <div className="max-w-md mx-auto animate-in fade-in duration-500">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Complete Payment</h1>
        <p className="text-muted-foreground mt-2">Secure checkout via mock gateway.</p>
      </div>

      <Card className="border-muted/60 shadow-md">
        <CardHeader className="bg-primary/5 border-b pb-6">
          <CardTitle className="flex justify-between items-center text-lg">
            <span>Amount Due</span>
            <span className="text-2xl font-bold text-primary">{appointment.priceBdt}৳</span>
          </CardTitle>
          <CardDescription>
            For {appointment.sessionMinutes} min session with {appointment.doctorName}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-green-600 mb-4 bg-green-50 px-3 py-2 rounded-md">
            <ShieldCheck className="h-4 w-4" /> 100% Secure Encrypted Payment
          </div>
          
          <Button 
            variant="outline" 
            className="w-full h-16 justify-between text-lg px-6 hover:border-primary"
            onClick={() => handlePayment('bKash')}
            disabled={createPayment.isPending}
          >
            <span>Pay with bKash</span>
            <span className="text-pink-600 font-bold text-sm">Mock</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full h-16 justify-between text-lg px-6 hover:border-primary"
            onClick={() => handlePayment('Card')}
            disabled={createPayment.isPending}
          >
            <span className="flex items-center gap-2"><CreditCard className="h-5 w-5"/> Credit/Debit Card</span>
            <span className="text-blue-600 font-bold text-sm">Mock</span>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
