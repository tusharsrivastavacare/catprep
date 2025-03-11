
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import MainLayout from "./layouts/MainLayout";

// Landing pages
import LandingPage from "./pages/landing/LandingPage";
import FreePreparation from "./pages/landing/FreePreparation";

// Assessment pages
import VARCAssessmentVA from "./pages/assessment/VARCAssessmentVA";
import VARCAssessmentRC from "./pages/assessment/VARCAssessmentRC";
import DILRAssessmentDI from "./pages/assessment/DILRAssessmentDI";
import DILRAssessmentLR from "./pages/assessment/DILRAssessmentLR";
import QuantsAssessment from "./pages/assessment/QuantsAssessment";
import ExamDetails from "./pages/assessment/ExamDetails";
import TimetableGenerator from "./pages/assessment/TimetableGenerator";

// Directory page
import CourseDirectory from "./pages/directory/CourseDirectory";

// SEO-optimized URLs
const routeMapping = {
  "cat-mock-tests": "/assessment/exam-details",
  "cat-study-material": "/directory",
  "cat-exam-strategy": "/assessment/timetable",
  "free-cat-preparation": "/free-preparation"
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MainLayout>
          <AnimatePresence mode="wait">
            <Routes>
              {/* Default route */}
              <Route path="/" element={<Index />} />
              
              {/* Landing pages */}
              <Route path="/landing" element={<LandingPage />} />
              <Route path="/free-preparation" element={<FreePreparation />} />
              
              {/* Assessment pages */}
              <Route path="/assessment/varc-va" element={<VARCAssessmentVA />} />
              <Route path="/assessment/varc-rc" element={<VARCAssessmentRC />} />
              <Route path="/assessment/dilr-di" element={<DILRAssessmentDI />} />
              <Route path="/assessment/dilr-lr" element={<DILRAssessmentLR />} />
              <Route path="/assessment/quants" element={<QuantsAssessment />} />
              <Route path="/assessment/exam-details" element={<ExamDetails />} />
              <Route path="/assessment/timetable" element={<TimetableGenerator />} />
              
              {/* Directory page */}
              <Route path="/directory" element={<CourseDirectory />} />
              
              {/* SEO-optimized URL routes */}
              <Route path="/cat-mock-tests" element={<ExamDetails />} />
              <Route path="/cat-study-material" element={<CourseDirectory />} />
              <Route path="/cat-exam-strategy" element={<TimetableGenerator />} />
              <Route path="/free-cat-preparation" element={<FreePreparation />} />
              
              {/* Catch-all for not found */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </MainLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
