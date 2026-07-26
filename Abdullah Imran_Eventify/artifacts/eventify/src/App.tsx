import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { AuthProvider } from '@/contexts/AuthContext';
import { Layout } from '@/components/layout/Layout';
import { ProtectedRoute } from '@/components/ProtectedRoute';

// Pages
import Home from '@/pages/Home';
import Events from '@/pages/Events';
import EventDetail from '@/pages/EventDetail';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Dashboard from '@/pages/Dashboard';
import Profile from '@/pages/Profile';
import OrganizerDashboard from '@/pages/organizer/Dashboard';
import CreateEvent from '@/pages/organizer/CreateEvent';
import EditEvent from '@/pages/organizer/EditEvent';
import Participants from '@/pages/organizer/Participants';
import AdminDashboard from '@/pages/admin/Dashboard';
import AdminUsers from '@/pages/admin/Users';
import AdminEvents from '@/pages/admin/Events';
import AdminRegistrations from '@/pages/admin/Registrations';
import AdminContact from '@/pages/admin/Contact';
import AdminCategories from '@/pages/admin/Categories';
import RegistrationConfirmation from '@/pages/RegistrationConfirmation';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/events" component={Events} />
        <Route path="/events/:id" component={EventDetail} />
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        
        <Route path="/dashboard">
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/profile">
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        </Route>

        <Route path="/organizer">
          <ProtectedRoute requireRole="organizer">
            <OrganizerDashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/organizer/events/new">
          <ProtectedRoute requireRole="organizer">
            <CreateEvent />
          </ProtectedRoute>
        </Route>
        <Route path="/organizer/events/:id/edit">
          <ProtectedRoute requireRole="organizer">
            <EditEvent />
          </ProtectedRoute>
        </Route>
        <Route path="/organizer/events/:id/participants">
          <ProtectedRoute requireRole="organizer">
            <Participants />
          </ProtectedRoute>
        </Route>

        <Route path="/admin">
          <ProtectedRoute requireRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/admin/users">
          <ProtectedRoute requireRole="admin">
            <AdminUsers />
          </ProtectedRoute>
        </Route>
        <Route path="/admin/events">
          <ProtectedRoute requireRole="admin">
            <AdminEvents />
          </ProtectedRoute>
        </Route>
        <Route path="/admin/registrations">
          <ProtectedRoute requireRole="admin">
            <AdminRegistrations />
          </ProtectedRoute>
        </Route>
        <Route path="/admin/contact">
          <ProtectedRoute requireRole="admin">
            <AdminContact />
          </ProtectedRoute>
        </Route>
        <Route path="/admin/categories">
          <ProtectedRoute requireRole="admin">
            <AdminCategories />
          </ProtectedRoute>
        </Route>

        <Route path="/registration-confirmation/:id">
          <ProtectedRoute>
            <RegistrationConfirmation />
          </ProtectedRoute>
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster position="top-right" richColors closeButton />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
