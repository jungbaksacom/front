import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import LandingPage from './pages/LandingPage';
import ServiceIntro from './pages/ServiceIntro';
import Pricing from './pages/Pricing';
import CustomerSupport from './pages/CustomerSupport';
import OrganizationSelect from './pages/OrganizationSelect';
import LoginPage from './pages/auth/LoginPage';
import Onboarding from './pages/auth/Onboarding';
import Workspace from './pages/workspace/Workspace';
import UserProfile from './pages/user/UserProfile';
import UserAITwin from './pages/user/UserAITwin';
import JoinedOrganizations from './pages/user/JoinedOrganizations';

// Venture Combination
// Venture Combination - Components replaced by ConsultingRequestPage
// import VentureLanding from './pages/venture/VentureLanding';
// import Case1Search from './pages/venture/Case1Search';
// import Case2Matching from './pages/venture/Case2Matching';
// import Case3Strategy from './pages/venture/Case3Strategy';

// Startup Scenarios
import CorpInfo from './pages/startup/CorpInfo';
import KnowledgeDB from './pages/startup/KnowledgeDB';
import ProjectList from './pages/project/ProjectList';
import ProjectDetail from './pages/project/ProjectDetail';
import WorkAI from './pages/work/WorkAI';
import WorkAgentPage from './pages/work/WorkAgentPage';
import UseCases from './pages/UseCases';
import UseCaseDetail from './pages/UseCaseDetail';
import OrganizationProfile from './pages/organization/OrganizationProfile';
import CorporateAITwin from './pages/organization/CorporateAITwin';
import MemberManagement from './pages/organization/MemberManagement';
import MemberDetail from './pages/organization/MemberDetail';
import GovSupportList from './pages/gov/GovSupportList';
import GovSupportDetail from './pages/gov/GovSupportDetail';
import NewsletterPage from './pages/newsletter/NewsletterPage';
import NewsletterDetail from './pages/newsletter/NewsletterDetail';
import { MatchingProvider } from './context/MatchingContext';
import { ConsultingRequestPage } from './pages/venture/ConsultingRequestPage';
import { MatchingAnalysisPage } from './pages/kocc/MatchingAnalysisPage';

function App() {
  return (
    <AuthProvider>
      <MatchingProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/intro/:type" element={<ServiceIntro />} />
              <Route path="/cases" element={<UseCases />} />
              <Route path="/cases/:id" element={<UseCaseDetail />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/support" element={<CustomerSupport />} />
              <Route path="/terms" element={<Navigate to="/support?tab=terms" replace />} />
              <Route path="/privacy" element={<Navigate to="/support?tab=privacy" replace />} />
              <Route path="/ai-notice" element={<Navigate to="/support?tab=ai-notice" replace />} />

              {/* Auth Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<Navigate to="/login" replace />} />
              <Route path="/select-org" element={<OrganizationSelect />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/workspace" element={<Workspace />} />
              <Route path="/user/profile" element={<UserProfile />} />
              <Route path="/user/ai-twin" element={<UserAITwin />} />
              <Route path="/user/organizations" element={<JoinedOrganizations />} />


              {/* Organization Management Routes */}
              <Route path="/org/profile" element={<OrganizationProfile />} />
              <Route path="/org/ai-twin" element={<CorporateAITwin />} />
              <Route path="/org/members" element={<MemberManagement />} />
              <Route path="/org/members/:id" element={<MemberDetail />} />

              <Route path="/org/*" element={<Workspace />} />

              {/* Startup Scenarios */}
              <Route path="/corp-info" element={<CorpInfo />} />
              <Route path="/knowledge" element={<KnowledgeDB />} />
              <Route path="/projects" element={<ProjectList />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
              <Route path="/gov-support" element={<GovSupportList />} />
              <Route path="/gov-support/:id" element={<GovSupportDetail />} />
              <Route path="/newsletters" element={<NewsletterPage />} />
              <Route path="/newsletters/:id" element={<NewsletterDetail />} />

              {/* Venture Combination Routes - Updated */}
              <Route path="/venture-combination" element={<ConsultingRequestPage />} />

              <Route path="/work-ai" element={<WorkAgentPage />} />
              <Route path="/work/:id" element={<WorkAI />} />

              {/* KOCC Analysis Route - Updated */}
              <Route path="/matching-analysis" element={<MatchingAnalysisPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </MatchingProvider>
    </AuthProvider>
  );
}

export default App;
