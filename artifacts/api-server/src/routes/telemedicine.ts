import { Router, type IRouter } from "express";
import {
  CreateAppointmentBody,
  CreateConsultationBody,
  CreatePaymentBody,
  CreatePaymentResponse,
  GetAppointmentParams,
  GetAppointmentResponse,
  GetDoctorParams,
  GetDoctorResponse,
  GetTelemedicineSummaryResponse,
  ListDepartmentsResponse,
  ListDoctorsResponse,
  ListEmergencyDoctorsResponse,
  UploadPrescriptionBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

const departments = [
  {
    id: "cardiology",
    name: "Cardiology",
    description: "Heart care, blood pressure, chest pain, and long-term cardiac follow-ups.",
  },
  {
    id: "dermatology",
    name: "Dermatology",
    description: "Skin, hair, allergy, acne, rash, and cosmetic skin consultations.",
  },
  {
    id: "neurology",
    name: "Neurology",
    description: "Headache, migraine, seizure, nerve pain, and neurological symptom reviews.",
  },
  {
    id: "general-medicine",
    name: "General Medicine",
    description: "Everyday illness, fever, diabetes follow-ups, infections, and preventive care.",
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    description: "Child health, fever, nutrition, growth, and parent guidance sessions.",
  },
];

const doctors = [
  {
    id: "dr-farhan-ahmed",
    name: "Dr. Farhan Ahmed",
    specialty: "Consultant Cardiologist",
    department: "Cardiology",
    experienceYears: 14,
    description:
      "Experienced in preventive cardiology, hypertension management, and post-procedure cardiac follow-up.",
    qualifications: ["MBBS", "FCPS Cardiology", "MD Cardiology"],
    availability: ["10:00 AM", "12:30 PM", "7:00 PM"],
    emergencyAvailable: true,
  },
  {
    id: "dr-nusrat-chowdhury",
    name: "Dr. Nusrat Chowdhury",
    specialty: "Dermatology Specialist",
    department: "Dermatology",
    experienceYears: 9,
    description:
      "Treats acne, eczema, allergies, pigmentation concerns, and routine skin health issues.",
    qualifications: ["MBBS", "DDV", "Fellowship in Aesthetic Dermatology"],
    availability: ["9:30 AM", "2:00 PM", "6:30 PM"],
    emergencyAvailable: false,
  },
  {
    id: "dr-arif-hossain",
    name: "Dr. Arif Hossain",
    specialty: "Neurology Consultant",
    department: "Neurology",
    experienceYears: 12,
    description:
      "Focused on migraine, stroke follow-up, seizure care, peripheral neuropathy, and sleep-related symptoms.",
    qualifications: ["MBBS", "FCPS Medicine", "MD Neurology"],
    availability: ["11:00 AM", "4:00 PM", "8:30 PM"],
    emergencyAvailable: true,
  },
  {
    id: "dr-mehjabin-sultana",
    name: "Dr. Mehjabin Sultana",
    specialty: "General Medicine Physician",
    department: "General Medicine",
    experienceYears: 11,
    description:
      "Provides practical care for fever, infections, diabetes, thyroid concerns, and routine medical advice.",
    qualifications: ["MBBS", "FCPS Medicine"],
    availability: ["8:00 AM", "1:00 PM", "5:30 PM"],
    emergencyAvailable: true,
  },
  {
    id: "dr-samiul-karim",
    name: "Dr. Samiul Karim",
    specialty: "Pediatric Consultant",
    department: "Pediatrics",
    experienceYears: 8,
    description:
      "Supports parents with child fever, cough, nutrition, allergies, vaccination guidance, and growth concerns.",
    qualifications: ["MBBS", "DCH", "FCPS Pediatrics"],
    availability: ["10:30 AM", "3:30 PM", "9:00 PM"],
    emergencyAvailable: false,
  },
  {
    id: "dr-tanvir-rahman",
    name: "Dr. Tanvir Rahman",
    specialty: "Emergency Medicine Doctor",
    department: "General Medicine",
    experienceYears: 16,
    description:
      "Rapid triage for urgent symptoms, medication review, and guidance on whether hospital care is needed.",
    qualifications: ["MBBS", "MCPS", "Emergency Care Certification"],
    availability: ["Now", "30 minutes", "Tonight"],
    emergencyAvailable: true,
  },
];

const appointments = new Map<string, ReturnType<typeof GetAppointmentResponse.parse>>();
const uploads = new Map<string, { id: string; fileName: string; fileType: string; fileSize: number; uploadedAt: string }>();

router.get("/telemedicine/departments", (_req, res) => {
  const doctorCounts = departments.map((department) => ({
    ...department,
    doctorCount: doctors.filter((doctor) => doctor.department === department.name).length,
  }));

  res.json(ListDepartmentsResponse.parse(doctorCounts));
});

router.get("/telemedicine/doctors", (_req, res) => {
  res.json(ListDoctorsResponse.parse(doctors));
});

router.get("/telemedicine/doctors/:id", (req, res) => {
  const { id } = GetDoctorParams.parse(req.params);
  const doctor = doctors.find((item) => item.id === id);

  if (!doctor) {
    res.status(404).json({ message: "Doctor not found" });
    return;
  }

  res.json(GetDoctorResponse.parse(doctor));
});

router.get("/telemedicine/emergency-doctors", (_req, res) => {
  res.json(ListEmergencyDoctorsResponse.parse(doctors.filter((doctor) => doctor.emergencyAvailable)));
});

router.get("/telemedicine/summary", (_req, res) => {
  res.json(
    GetTelemedicineSummaryResponse.parse({
      doctorCount: doctors.length,
      departmentCount: departments.length,
      sessionPriceBdt: 300,
      averageWaitMinutes: 12,
      availableToday: doctors.reduce((total, doctor) => total + doctor.availability.length, 0),
    }),
  );
});

router.post("/telemedicine/appointments", (req, res) => {
  const body = CreateAppointmentBody.safeParse(req.body);

  if (!body.success) {
    res.status(400).json({ message: "Please complete all booking fields correctly." });
    return;
  }

  const doctor = doctors.find((item) => item.id === body.data.doctorId);

  if (!doctor) {
    res.status(400).json({ message: "Selected doctor is not available." });
    return;
  }

  const appointment = GetAppointmentResponse.parse({
    id: crypto.randomUUID(),
    patientName: body.data.patientName.trim(),
    phone: body.data.phone.trim(),
    doctorId: doctor.id,
    doctorName: doctor.name,
    specialty: doctor.specialty,
    time: body.data.time,
    sessionMinutes: body.data.sessionMinutes,
    priceBdt: 300,
    status: "confirmed",
  });

  appointments.set(appointment.id, appointment);
  res.status(201).json(appointment);
});

router.get("/telemedicine/appointments/:id", (req, res) => {
  const { id } = GetAppointmentParams.parse(req.params);
  const appointment = appointments.get(id);

  if (!appointment) {
    res.status(404).json({ message: "Appointment not found" });
    return;
  }

  res.json(GetAppointmentResponse.parse(appointment));
});

router.post("/telemedicine/uploads", (req, res) => {
  const body = UploadPrescriptionBody.safeParse(req.body);

  if (!body.success || !["application/pdf", "image/png"].includes(body.success ? body.data.fileType : "")) {
    res.status(400).json({ message: "Please upload a PDF or PNG prescription file." });
    return;
  }

  const upload = {
    id: crypto.randomUUID(),
    fileName: body.data.fileName,
    fileType: body.data.fileType,
    fileSize: body.data.fileSize,
    uploadedAt: new Date().toISOString(),
  };

  uploads.set(upload.id, upload);
  res.status(201).json(upload);
});

router.post("/telemedicine/payments", (req, res) => {
  const body = CreatePaymentBody.safeParse(req.body);

  if (!body.success || body.data.amountBdt !== 300) {
    res.status(400).json({ message: "Payment amount must be 300 BDT." });
    return;
  }

  if (!appointments.has(body.data.appointmentId)) {
    res.status(400).json({ message: "Please book an appointment before payment." });
    return;
  }

  const payment = CreatePaymentResponse.parse({
    id: crypto.randomUUID(),
    appointmentId: body.data.appointmentId,
    amountBdt: body.data.amountBdt,
    method: body.data.method,
    status: "success",
    paidAt: new Date().toISOString(),
  });

  res.json(payment);
});

router.post("/telemedicine/consultations", (req, res) => {
  const body = CreateConsultationBody.safeParse(req.body);

  if (!body.success || !appointments.has(body.data.appointmentId)) {
    res.status(400).json({ message: "Please provide a valid appointment before joining video consultation." });
    return;
  }

  const roomId = `telemedicine-care-${body.data.appointmentId}`;

  res.json(
    CreateConsultationResponse.parse({
      roomId,
      joinUrl: `https://meet.jit.si/${encodeURIComponent(roomId)}`,
      provider: "Jitsi Meet",
    }),
  );
});

export default router;