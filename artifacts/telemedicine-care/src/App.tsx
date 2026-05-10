import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Home } from "@/pages/home";
import { Doctors } from "@/pages/doctors";
import { DoctorProfile } from "@/pages/doctor-profile";
import { Booking } from "@/pages/booking";
import { Confirmation } from "@/pages/confirmation";
import { Upload } from "@/pages/upload";
import { Payment } from "@/pages/payment";
import { Consultation } from "@/pages/consultation";
import { Layout } from "@/components/layout";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/doctors" component={Doctors} />
        <Route path="/doctor/:id" component={DoctorProfile} />
        <Route path="/booking" component={Booking} />
        <Route path="/confirmation/:id" component={Confirmation} />
        <Route path="/upload" component={Upload} />
        <Route path="/payment/:id?" component={Payment} />
        <Route path="/consultation/:id?" component={Consultation} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
