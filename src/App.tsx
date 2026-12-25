import { lazy, Suspense, type ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LowBandwidthProvider } from "@/contexts/LowBandwidthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Navigate, Routes, Route } from "react-router-dom";
import { Seo } from "@/site/Seo";
import { articles } from "@/site/articles";
import Index from "./pages/Index";
import SignUp from "./pages/SignUp";
import EbooksPage from "./pages/EbooksPage";
import Quiz from "./pages/Quiz";
import Advice from "./pages/Advice";
import ArticlePage from "./pages/ArticlePage";
import Websites from "./pages/Websites";
import { usePageTracking } from "./hooks/usePageTracking";

// Loaded only when visited, so the public pages stay light.
const About = lazy(() => import("./pages/About"));
const WorkExperience = lazy(() => import("./pages/WorkExperience"));
const EbookDownload = lazy(() => import("./pages/EbookDownload"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const UserDashboard = lazy(() => import("./pages/Dashboard"));
const Reviews = lazy(() => import("./pages/admin/Reviews"));
const Services = lazy(() => import("./pages/admin/Services"));
const Blog = lazy(() => import("./pages/admin/Blog"));
const EbooksAdmin = lazy(() => import("./pages/admin/Ebooks"));
const Settings = lazy(() => import("./pages/admin/Settings"));
const AuditLog = lazy(() => import("./pages/admin/AuditLog"));
const AdminUsers = lazy(() => import("./pages/admin/AdminUsers"));
const Users = lazy(() => import("./pages/admin/Users"));
const FormSubmissions = lazy(() => import("./pages/admin/FormSubmissions"));
const Reports = lazy(() => import("./pages/admin/Reports"));
const JobPostings = lazy(() => import("./pages/admin/JobPostings"));
const SuperAdmin = lazy(() => import("./pages/admin/SuperAdmin"));
const BookCall = lazy(() => import("./pages/BookCall"));
const Partnership = lazy(() => import("./pages/Partnership"));
const Jobs = lazy(() => import("./pages/Jobs"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Auth = lazy(() => import("./pages/Auth"));

const queryClient = new QueryClient();

const PageTracker = () => {
  usePageTracking();
  return null;
};

/** The router comes from the caller: the browser in main.tsx, a fixed address in prerender.tsx. */
const App = ({ router }: { router: (children: ReactNode) => ReactNode }) => (
  <ThemeProvider>
    <LowBandwidthProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          {router(<>
            <PageTracker />
            <Seo />
            <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/sign-up" element={<SignUp />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/advice" element={<Advice />} />
              <Route path="/websites" element={<Websites />} />
              {articles.map((a) => (
                <Route key={a.slug} path={`/${a.slug}`} element={<ArticlePage article={a} />} />
              ))}
              <Route path="/about" element={<About />} />
              <Route path="/work-experience" element={<WorkExperience />} />
              <Route path="/ebooks" element={<EbooksPage />} />
              <Route path="/ebook-download" element={<EbookDownload />} />
              <Route path="/payment-success" element={<PaymentSuccess />} />
              <Route path="/book-call" element={<BookCall />} />
              <Route path="/order-service" element={<Navigate to="/sign-up" replace />} />
              <Route path="/partnership" element={<Partnership />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/website-building-services" element={<Navigate to="/websites" replace />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<UserDashboard />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<Dashboard />} />
              <Route path="/admin/super" element={<SuperAdmin />} />
              <Route path="/admin/users" element={<Users />} />
              <Route path="/admin/submissions" element={<FormSubmissions />} />
              <Route path="/admin/reports" element={<Reports />} />
              <Route path="/admin/jobs" element={<JobPostings />} />
              <Route path="/admin/users-management" element={<AdminUsers />} />
              <Route path="/admin/reviews" element={<Reviews />} />
              <Route path="/admin/services" element={<Services />} />
              <Route path="/admin/blog" element={<Blog />} />
              <Route path="/admin/ebooks" element={<EbooksAdmin />} />
              <Route path="/admin/settings" element={<Settings />} />
              <Route path="/admin/audit" element={<AuditLog />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
          </>)}
        </TooltipProvider>
      </QueryClientProvider>
    </LowBandwidthProvider>
  </ThemeProvider>
);

export default App;
