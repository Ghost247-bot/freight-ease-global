import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ProtectedRoute } from "./components/ProtectedRoute";
import TawkTo from "./components/TawkTo";
import Index from "./pages/Index";

// Auth pages
import Auth from "./pages/Auth";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Insights from "./pages/Insights";
import OceanRoutes from "./pages/OceanRoutes";
import NotFound from "./pages/NotFound";

// Main Landing Pages
import Services from "./pages/Services";
import Industries from "./pages/Industries";
import Solutions from "./pages/Solutions";
import About from "./pages/About";

// Services Pages
import OceanFreight from "./pages/services/OceanFreight";
import AirCargo from "./pages/services/AirCargo";
import GroundTransport from "./pages/services/GroundTransport";
import Warehousing from "./pages/services/Warehousing";
import SupplyChain from "./pages/services/SupplyChain";
import CustomsClearance from "./pages/services/CustomsClearance";

// Industries Pages
import Automotive from "./pages/industries/Automotive";
import Energy from "./pages/industries/Energy";
import FoodBeverage from "./pages/industries/FoodBeverage";
import Healthcare from "./pages/industries/Healthcare";
import RetailFashion from "./pages/industries/RetailFashion";
import Technology from "./pages/industries/Technology";

// Solutions Pages
import APIIntegration from "./pages/solutions/APIIntegration";
import DigitalPlatform from "./pages/solutions/DigitalPlatform";

// Company Pages  
import AboutUs from "./pages/company/AboutUs";
import OurStory from "./pages/company/OurStory";
import Leadership from "./pages/company/Leadership";
import Careers from "./pages/company/Careers";

// Support Pages
import ContactUs from "./pages/support/ContactUs";
import TrackTrace from "./pages/support/TrackTrace";

// Case Studies Pages
import CaseStudies from "./pages/CaseStudies";

// Air Services Pages  
import AirServices from "./pages/services/AirServices";

// Insights Pages
import Sustainability from "./pages/insights/Sustainability";
import MarketAnalysis from "./pages/insights/MarketAnalysis";
import IndustryReports from "./pages/insights/IndustryReports";
import InnovationHub from "./pages/insights/InnovationHub";
import SupplyChainTrends from "./pages/insights/SupplyChainTrends";
import TradeInsights from "./pages/insights/TradeInsights";

// Legal Pages
import PrivacyPolicy from "./pages/legal/PrivacyPolicy";
import TermsOfService from "./pages/legal/TermsOfService";
import CookiePolicy from "./pages/legal/CookiePolicy";
import LegalNotice from "./pages/legal/LegalNotice";
import Accessibility from "./pages/legal/Accessibility";

// Demo and Support Pages
import Demo from "./pages/Demo";
import Chat from "./pages/Chat";
import Booking from "./pages/Booking";

// Additional Pages
import WarehouseLocations from "./pages/WarehouseLocations";
import CoverageMap from "./pages/CoverageMap";
import CustomsRequirements from "./pages/CustomsRequirements";
import NewsletterSubscribe from "./pages/NewsletterSubscribe";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <TawkTo />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/ocean-routes" element={<OceanRoutes />} />
            <Route path="/insights" element={<Insights />} />
            
            {/* Auth routes */}
            <Route path="/auth" element={<Auth />} />
            <Route path="/login" element={<Login />} />
            
            {/* Profile route - protected */}
            <Route path="/profile" element={
              <ProtectedRoute requiredRole="user">
                <Profile />
              </ProtectedRoute>
            } />
            
            {/* Protected user routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute requiredRole="user">
                <UserDashboard />
              </ProtectedRoute>
            } />
            
            {/* Protected admin routes */}
            <Route path="/admin" element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            {/* Main Landing Pages */}
            <Route path="/services" element={<Services />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/about" element={<About />} />
            
            {/* Services Routes */}
            <Route path="/services/ocean-freight" element={<OceanFreight />} />
            <Route path="/services/air-cargo" element={<AirCargo />} />
            <Route path="/services/air-services" element={<AirServices />} />
            <Route path="/services/ground-transport" element={<GroundTransport />} />
            <Route path="/services/warehousing" element={<Warehousing />} />
            <Route path="/services/supply-chain" element={<SupplyChain />} />
            <Route path="/services/customs-clearance" element={<CustomsClearance />} />
            
            {/* Industries Routes */}
            <Route path="/industries/automotive" element={<Automotive />} />
            <Route path="/industries/technology" element={<Technology />} />
            <Route path="/industries/retail-fashion" element={<RetailFashion />} />
            <Route path="/industries/healthcare" element={<Healthcare />} />
            <Route path="/industries/food" element={<FoodBeverage />} />
            <Route path="/industries/energy" element={<Energy />} />
            
            {/* Solutions Routes */}
            <Route path="/solutions/platform" element={<DigitalPlatform />} />
            <Route path="/solutions/api" element={<APIIntegration />} />
            
            {/* Company Routes */}
            <Route path="/company/about-us" element={<AboutUs />} />
            <Route path="/company/our-story" element={<OurStory />} />
            <Route path="/company/leadership" element={<Leadership />} />
            <Route path="/company/careers" element={<Careers />} />
            
            {/* Support Routes */}
            <Route path="/support/contact-us" element={<ContactUs />} />
            <Route path="/support/track-trace" element={<TrackTrace />} />
            
            {/* Case Studies Routes */}
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-studies/automotive" element={<CaseStudies />} />
            <Route path="/case-studies/food-beverage" element={<CaseStudies />} />
            <Route path="/case-studies/retail-fashion" element={<CaseStudies />} />
            
            {/* Air Services Routes */}
            <Route path="/air-services" element={<AirServices />} />
            
            {/* Insights Routes */}
            <Route path="/insights/sustainability" element={<Sustainability />} />
            <Route path="/insights/market-analysis" element={<MarketAnalysis />} />
            <Route path="/insights/industry-reports" element={<IndustryReports />} />
            <Route path="/insights/innovation-hub" element={<InnovationHub />} />
            <Route path="/insights/supply-chain-trends" element={<SupplyChainTrends />} />
            <Route path="/insights/trade-insights" element={<TradeInsights />} />
            
            {/* Legal Routes */}
            <Route path="/legal/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/legal/terms-of-service" element={<TermsOfService />} />
            <Route path="/legal/cookie-policy" element={<CookiePolicy />} />
            <Route path="/legal/legal-notice" element={<LegalNotice />} />
            <Route path="/legal/accessibility" element={<Accessibility />} />
            
            {/* Demo and Support Routes */}
            <Route path="/demo" element={<Demo />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/booking" element={<Booking />} />
            
            {/* Additional Routes */}
            <Route path="/warehouse-locations" element={<WarehouseLocations />} />
            <Route path="/coverage-map" element={<CoverageMap />} />
            <Route path="/customs-requirements" element={<CustomsRequirements />} />
            <Route path="/newsletter/subscribe" element={<NewsletterSubscribe />} />
            <Route path="/api-docs" element={<APIIntegration />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
