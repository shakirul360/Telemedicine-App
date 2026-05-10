import { useListDoctors, useListDepartments } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Clock } from "lucide-react";
import { useState } from "react";

export function Doctors() {
  const { data: doctors, isLoading: isDoctorsLoading } = useListDoctors();
  const { data: departments, isLoading: isDepartmentsLoading } = useListDepartments();
  const [selectedDept, setSelectedDept] = useState<string | null>(null);

  const filteredDoctors = doctors?.filter(d => !selectedDept || d.department === selectedDept);

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">Find a Doctor</h1>
        <p className="text-muted-foreground text-lg">Browse our directory of specialist doctors available for consultation.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <Button 
          variant={selectedDept === null ? "default" : "outline"} 
          onClick={() => setSelectedDept(null)}
          className="rounded-full"
        >
          All Departments
        </Button>
        {isDepartmentsLoading ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-10 w-24 rounded-full" />)
        ) : (
          departments?.map(dept => (
            <Button
              key={dept.id}
              variant={selectedDept === dept.id ? "default" : "outline"}
              onClick={() => setSelectedDept(dept.id)}
              className="rounded-full"
            >
              {dept.name}
            </Button>
          ))
        )}
      </div>

      {/* Doctor Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isDoctorsLoading ? (
          Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-2xl" />)
        ) : filteredDoctors?.length === 0 ? (
          <div className="col-span-full py-12 text-center text-muted-foreground">
            No doctors found for this department.
          </div>
        ) : (
          filteredDoctors?.map(doctor => (
            <Card key={doctor.id} className="overflow-hidden border-muted/60 shadow-sm transition-all hover:shadow-md flex flex-col">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
                    {doctor.name.charAt(0)}
                  </div>
                  {doctor.emergencyAvailable && (
                    <Badge variant="destructive" className="animate-pulse">Available Now</Badge>
                  )}
                </div>
                <CardTitle className="text-xl mt-4">{doctor.name}</CardTitle>
                <p className="text-sm font-medium text-primary">{doctor.specialty}</p>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-4">
                <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    <span className="truncate">{doctor.qualifications[0]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{doctor.experienceYears} Years Experience</span>
                  </div>
                </div>
                
                <div className="mt-auto flex items-center gap-2 pt-4">
                  <Button className="flex-1" asChild>
                    <Link href={`/booking?doctor=${doctor.id}`}>Book</Link>
                  </Button>
                  <Button variant="outline" className="flex-1" asChild>
                    <Link href={`/doctor/${doctor.id}`}>Profile</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
