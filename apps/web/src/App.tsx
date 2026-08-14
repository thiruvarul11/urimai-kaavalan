import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/Login';
import { Unauthorized } from './pages/Unauthorized';

// Family Portal
import { FamilyDashboard } from './pages/family/FamilyDashboard';
import { FamilyCases } from './pages/family/FamilyCases';
import { FamilyCaseDetail } from './pages/family/FamilyCaseDetail';
import { FamilyDocuments } from './pages/family/FamilyDocuments';
import { FamilyNotifications } from './pages/family/FamilyNotifications';
import { FamilyLegalRights } from './pages/family/FamilyLegalRights';

// Advocate Portal
import { AdvocateDashboard } from './pages/advocate/AdvocateDashboard';
import { AdvocateCases } from './pages/advocate/AdvocateCases';
import { AdvocateCaseDetail } from './pages/advocate/AdvocateCaseDetail';
import { AdvocateHearings } from './pages/advocate/AdvocateHearings';
import { AdvocateDocuments } from './pages/advocate/AdvocateDocuments';

// PLV Portal
import { PLVDashboard } from './pages/plv/PLVDashboard';
import { PLVCases } from './pages/plv/PLVCases';
import { PLVCaseDetail } from './pages/plv/PLVCaseDetail';
import { PLVVerification } from './pages/plv/PLVVerification';

// DLSA Portal
import { DLSADashboard } from './pages/dlsa/DLSADashboard';
import { DLSAQueue } from './pages/dlsa/DLSAQueue';
import { DLSACaseDetail } from './pages/dlsa/DLSACaseDetail';
import { DLSAAssignments } from './pages/dlsa/DLSAAssignments';
import { DLSAReports } from './pages/dlsa/DLSAReports';

// Generic Institutional Shell
import { InstitutionalShell } from './pages/InstitutionalShell';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-950 font-sans text-slate-100">
          <Header />
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/unauthorized" element={<Unauthorized />} />

              {/* Family Portal Routes */}
              <Route element={<ProtectedRoute allowedRoles={['FAMILY', 'ADMIN']} />}>
                <Route path="/family/dashboard" element={<FamilyDashboard />} />
                <Route path="/family/cases" element={<FamilyCases />} />
                <Route path="/family/cases/:id" element={<FamilyCaseDetail />} />
                <Route path="/family/documents" element={<FamilyDocuments />} />
                <Route path="/family/notifications" element={<FamilyNotifications />} />
                <Route path="/family/legal-rights" element={<FamilyLegalRights />} />
              </Route>

              {/* Advocate Portal Routes */}
              <Route element={<ProtectedRoute allowedRoles={['ADVOCATE', 'ADMIN']} />}>
                <Route path="/advocate/dashboard" element={<AdvocateDashboard />} />
                <Route path="/advocate/cases" element={<AdvocateCases />} />
                <Route path="/advocate/cases/:id" element={<AdvocateCaseDetail />} />
                <Route path="/advocate/hearings" element={<AdvocateHearings />} />
                <Route path="/advocate/documents" element={<AdvocateDocuments />} />
              </Route>

              {/* PLV Portal Routes */}
              <Route element={<ProtectedRoute allowedRoles={['PLV', 'ADMIN']} />}>
                <Route path="/plv/dashboard" element={<PLVDashboard />} />
                <Route path="/plv/cases" element={<PLVCases />} />
                <Route path="/plv/cases/:id" element={<PLVCaseDetail />} />
                <Route path="/plv/verification" element={<PLVVerification />} />
              </Route>

              {/* DLSA Portal Routes */}
              <Route element={<ProtectedRoute allowedRoles={['DLSA', 'ADMIN']} />}>
                <Route path="/dlsa/dashboard" element={<DLSADashboard />} />
                <Route path="/dlsa/queue" element={<DLSAQueue />} />
                <Route path="/dlsa/cases/:id" element={<DLSACaseDetail />} />
                <Route path="/dlsa/assignments" element={<DLSAAssignments />} />
                <Route path="/dlsa/reports" element={<DLSAReports />} />
              </Route>

              {/* Institutional Role Shell Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/police/*" element={<InstitutionalShell />} />
                <Route path="/prison/*" element={<InstitutionalShell />} />
                <Route path="/court/*" element={<InstitutionalShell />} />
                <Route path="/research/*" element={<InstitutionalShell />} />
                <Route path="/admin/*" element={<InstitutionalShell />} />
              </Route>

              {/* Fallback Route */}
              <Route path="*" element={<LandingPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
