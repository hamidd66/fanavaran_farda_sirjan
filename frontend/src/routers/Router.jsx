import { Navigate, Route, Routes } from "react-router-dom"

import RoleGuard from "guards/RoleGuard"
import DefaultPanelRedirect from "guards/DefaultPanelRedirect"
import MainLayout from "layouts/public/MainLayout"
import PanelLayout from "layouts/panel/PanelLayout"

import HomePage from "pages/public/HomePage"
import AdminDashboard from "pages/admin/AdminDashboard"
import TeacherDashboard from "pages/teacher/TeacherDashboard"
import StudentDashboard from "pages/student/StudentDashboard"
import LoginPage from "pages/public/LoginPage"
import UserDetailsPage from "pages/public/UserDetailsPage"
import StaffStudents from "pages/staff/StaffStudents"
import StaffTeachers from "pages/staff/StaffTeachers"
import OwnerDashboard from "pages/owner/OwnerDashboard"
import OwnerAdmins from "pages/owner/OwnerAdmins"


function Router() {

    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/user-details/:id" element={<UserDetailsPage />} />
            </Route>

            <Route path="/panel" element={<PanelLayout />}>

                <Route index element={<DefaultPanelRedirect />} />

                <Route path="owner" element={<RoleGuard role="owner" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<OwnerDashboard />} />
                    <Route path="students" element={<StaffStudents />} />
                    <Route path="teachers" element={<StaffTeachers />} />
                    <Route path="admins" element={<OwnerAdmins />} />
                </Route>

                <Route path="admin" element={<RoleGuard role="admin" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="students" element={<StaffStudents />} />
                    <Route path="teachers" element={<StaffTeachers />} />
                </Route>

                <Route path="teacher" element={<RoleGuard role="teacher" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<TeacherDashboard />} />
                </Route>

                <Route path="student" element={<RoleGuard role="student" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<StudentDashboard />} />
                </Route>

            </Route>

            <Route path="*" element={<h1>صفحه موردنظر پیدا نشد!</h1>} />
        </Routes >
    )
}

export default Router