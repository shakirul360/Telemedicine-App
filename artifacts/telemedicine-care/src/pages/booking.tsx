import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateAppointment, useListDoctors } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

const bookingSchema = z.object({
  patientName: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  doctorId: z.string().min(1, "Please select a doctor"),
  time: z.string().min(1, "Please select a time"),
  sessionMinutes: z.enum(["30", "45", "60"]).transform(val => Number(val)),
});

export function Booking() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { data: doctors, isLoading: isDoctorsLoading } = useListDoctors();
  const createAppointment = useCreateAppointment();

  const form = useForm<z.infer<typeof bookingSchema>>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      patientName: "",
      phone: "",
      doctorId: "",
      time: "",
      sessionMinutes: 30,
    }
  });

  // Pre-select doctor from URL if present
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const doctorId = params.get("doctor");
    if (doctorId && doctors?.find(d => d.id === doctorId)) {
      form.setValue("doctorId", doctorId);
    }
  }, [doctors, form]);

  const selectedDoctorId = form.watch("doctorId");
  const selectedDoctor = doctors?.find(d => d.id === selectedDoctorId);

  const onSubmit = (data: z.infer<typeof bookingSchema>) => {
    createAppointment.mutate({
      data: {
        patientName: data.patientName,
        phone: data.phone,
        doctorId: data.doctorId,
        time: data.time,
        sessionMinutes: data.sessionMinutes as 30 | 45 | 60,
      }
    }, {
      onSuccess: (appointment) => {
        toast({
          title: "Appointment Booked",
          description: "Your appointment has been successfully scheduled.",
        });
        setLocation(`/confirmation/${appointment.id}`);
      },
      onError: (error) => {
        toast({
          title: "Booking Failed",
          description: error.message || "An error occurred while booking.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Book Appointment</h1>
        <p className="text-muted-foreground mt-2">Fill out the details below. No account required.</p>
      </div>

      <Card className="border-muted/60 shadow-md">
        <CardHeader className="bg-muted/30 border-b pb-6">
          <CardTitle>Patient Details</CardTitle>
          <CardDescription>We'll use this to confirm your appointment and send the consultation link.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="patientName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Rahim Uddin" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="01XXXXXXXXX" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Consultation Details</h3>
                
                <FormField
                  control={form.control}
                  name="doctorId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select Doctor</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={isDoctorsLoading ? "Loading doctors..." : "Choose a specialist"} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {doctors?.map(doctor => (
                            <SelectItem key={doctor.id} value={doctor.id}>
                              {doctor.name} - {doctor.specialty}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {selectedDoctor && (
                  <FormField
                    control={form.control}
                    name="time"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available Slots</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a time" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {selectedDoctor.availability.map((time, i) => (
                              <SelectItem key={i} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <FormField
                  control={form.control}
                  name="sessionMinutes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Session Duration</FormLabel>
                      <Select onValueChange={field.onChange} value={String(field.value)}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select duration" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="30">30 Minutes (Standard)</SelectItem>
                          <SelectItem value="45">45 Minutes (Extended)</SelectItem>
                          <SelectItem value="60">60 Minutes (Comprehensive)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="pt-6 border-t flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Session Fee</p>
                  <p className="text-2xl font-bold text-primary">300৳</p>
                </div>
                <Button 
                  type="submit" 
                  size="lg" 
                  className="font-semibold px-8"
                  disabled={createAppointment.isPending}
                >
                  {createAppointment.isPending ? "Booking..." : "Confirm Booking"}
                </Button>
              </div>

            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
