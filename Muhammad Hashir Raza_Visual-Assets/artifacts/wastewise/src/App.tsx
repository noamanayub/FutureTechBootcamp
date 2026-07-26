import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { useEffect } from 'react';

// Layout
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

// Pages
import HomePage from '@/pages/home';
import ReportPage from '@/pages/report';
import TrackPage from '@/pages/track';
import MapPage from '@/pages/map';
import SchedulePage from '@/pages/schedule';
import RecyclingGuidePage from '@/pages/recycling-guide';
import RecyclingCentersPage from '@/pages/recycling-centers';
import CommunityPage from '@/pages/community';
import AboutPage from '@/pages/about';
import ContactPage from '@/pages/contact';
import LoginPage from '@/pages/login';
import RegisterPage from '@/pages/register';
import DashboardPage from '@/pages/dashboard';

// Admin
import AdminIndexPage from '@/pages/admin/index';
import AdminReportsPage from '@/pages/admin/reports';
import AdminUsersPage from '@/pages/admin/users';
import AdminSchedulesPage from '@/pages/admin/schedules';
import AdminCentersPage from '@/pages/admin/centers';
import AdminMessagesPage from '@/pages/admin/messages';
import AdminAnalyticsPage from '@/pages/admin/analytics';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function ScrollToTop() {
  const [pathname] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Router() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/report" component={ReportPage} />
          <Route path="/track" component={TrackPage} />
          <Route path="/map" component={MapPage} />
          <Route path="/schedule" component={SchedulePage} />
          <Route path="/recycling-guide" component={RecyclingGuidePage} />
          <Route path="/recycling-centers" component={RecyclingCentersPage} />
          <Route path="/community" component={CommunityPage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/login" component={LoginPage} />
          <Route path="/register" component={RegisterPage} />
          <Route path="/dashboard" component={DashboardPage} />
          
          <Route path="/admin" component={AdminIndexPage} />
          <Route path="/admin/reports" component={AdminReportsPage} />
          <Route path="/admin/users" component={AdminUsersPage} />
          <Route path="/admin/schedules" component={AdminSchedulesPage} />
          <Route path="/admin/centers" component={AdminCentersPage} />
          <Route path="/admin/messages" component={AdminMessagesPage} />
          <Route path="/admin/analytics" component={AdminAnalyticsPage} />
          
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
