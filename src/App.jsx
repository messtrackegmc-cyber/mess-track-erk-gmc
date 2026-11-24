import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MessMenu from './pages/MessMenu';
// FROZEN: LeaveSelection import disabled — leaves are now admin-granted only
// import LeaveSelection from './pages/LeaveSelection';
import MessBill from './pages/MessBill';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import ManageMenu from './pages/ManageMenu';
import ManageStudents from './pages/ManageStudents';
import ManageLeaves from './pages/ManageLeaves';
import AdminBills from './pages/AdminBills';
import AdminSettings from './pages/AdminSettings';
import LeaveTillJoinList from './pages/LeaveTillJoinList';
import Balance from './pages/Balance';
import AdminGpay from './pages/AdminGpay';
import BulkLeave from './pages/BulkLeave';
import ClaimMeal from './pages/ClaimMeal';
import ScanMeal from './pages/ScanMeal';
import AdminMealFeed from './pages/AdminMealFeed';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Standalone Protected Routes */}
            <Route
                path="/claim-meal"
                element={
                    <ProtectedRoute requiredRole="user">
                        <ClaimMeal />
                    </ProtectedRoute>
                }
            />

            {/* User Routes */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute requiredRole="user">
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<Dashboard />} />
                <Route path="scan" element={<ScanMeal />} />
                <Route path="menu" element={<MessMenu />} />
                {/* FROZEN: Leave route disabled — redirects students back to dashboard */}
                <Route path="leave" element={<Navigate to="/dashboard" replace />} />
                <Route path="bill" element={<MessBill />} />
                <Route path="balance" element={<Balance />} />
                <Route path="profile" element={<Profile />} />
            </Route>

            {/* Admin Routes */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute requiredRole="admin">
                        <AdminLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<AdminDashboard />} />
                <Route path="tomorrow" element={<AdminDashboard showTomorrow={true} />} />
                <Route path="meal-feed" element={<AdminMealFeed />} />
                <Route path="menu" element={<ManageMenu />} />
                <Route path="students" element={<ManageStudents />} />
                <Route path="leaves" element={<ManageLeaves />} />
                <Route path="bills" element={<AdminBills />} />
                <Route path="gpay" element={<AdminGpay />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="ltj-list" element={<LeaveTillJoinList />} />
                <Route path="bulk-leave" element={<BulkLeave />} />
            </Route>
        </Routes>
    );
}
