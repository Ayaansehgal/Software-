import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import RegionalRiskPage from './pages/RegionalRiskPage';
import PredictionsPage from './pages/PredictionsPage';
import AlertsPage from './pages/AlertsPage';
import HospitalReadinessPage from './pages/HospitalReadinessPage';
import SupplyPlanningPage from './pages/SupplyPlanningPage';
import ReportsPage from './pages/ReportsPage';
import HelpPage from './pages/HelpPage';
import SettingsPage from './pages/SettingsPage';
import ResearchPage from './pages/ResearchPage';

function App() {
    return (
        <Router>
            <AuthProvider>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/research" element={<ResearchPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    {/* Protected Application Routes */}
                    <Route path="/dashboard" element={
                        <ProtectedRoute>
                            <Layout>
                                <DashboardPage />
                            </Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/regional-risk" element={
                        <ProtectedRoute>
                            <Layout>
                                <RegionalRiskPage />
                            </Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/predictions" element={
                        <ProtectedRoute>
                            <Layout>
                                <PredictionsPage />
                            </Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/alerts" element={
                        <ProtectedRoute>
                            <Layout>
                                <AlertsPage />
                            </Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/hospital-readiness" element={
                        <ProtectedRoute>
                            <Layout>
                                <HospitalReadinessPage />
                            </Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/supply-planning" element={
                        <ProtectedRoute>
                            <Layout>
                                <SupplyPlanningPage />
                            </Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/reports" element={
                        <ProtectedRoute>
                            <Layout>
                                <ReportsPage />
                            </Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/help" element={
                        <ProtectedRoute>
                            <Layout>
                                <HelpPage />
                            </Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/settings" element={
                        <ProtectedRoute>
                            <Layout>
                                <SettingsPage />
                            </Layout>
                        </ProtectedRoute>
                    } />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />

                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;
