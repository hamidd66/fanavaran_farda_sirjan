import { Navigate, Route, Routes } from "react-router-dom"

import RoleGuard from "guards/RoleGuard"
import DefaultPanelRedirect from "guards/DefaultPanelRedirect"
import MainLayout from "layouts/public/MainLayout"
import PanelLayout from "layouts/panel/PanelLayout"

import HomePage from "pages/public/HomePage"
import LoginPage from "pages/public/LoginPage"
import UserDetailsPage from "pages/public/UserDetailsPage"

import AdminDashboard from "pages/panel/admin/AdminDashboard"
import TeacherDashboard from "pages/panel/teacher/TeacherDashboard"
import StudentDashboard from "pages/panel/student/StudentDashboard"
import StaffStudents from "pages/panel/staff/StaffStudents"
import StaffTeachers from "pages/panel/staff/StaffTeachers"
import OwnerDashboard from "pages/panel/owner/OwnerDashboard"
import OwnerAdmins from "pages/panel/owner/OwnerAdmins"
import ProfilePage from "pages/panel/shared/ProfilePage"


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
                    <Route path="profile" element={<ProfilePage />} />
                    <Route path="students" element={<StaffStudents />} />
                    <Route path="teachers" element={<StaffTeachers />} />

                    <Route path="dashboard" element={<OwnerDashboard />} />
                    <Route path="admins" element={<OwnerAdmins />} />
                </Route>

                <Route path="admin" element={<RoleGuard role="admin" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="profile" element={<ProfilePage />} />
                    <Route path="students" element={<StaffStudents />} />
                    <Route path="teachers" element={<StaffTeachers />} />

                    <Route path="dashboard" element={<AdminDashboard />} />
                </Route>

                <Route path="teacher" element={<RoleGuard role="teacher" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="profile" element={<ProfilePage />} />

                    <Route path="dashboard" element={<TeacherDashboard />} />
                </Route>

                <Route path="student" element={<RoleGuard role="student" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="profile" element={<ProfilePage />} />
                    
                    <Route path="dashboard" element={<StudentDashboard />} />
                </Route>

            </Route>

            <Route path="*" element={<h1>صفحه موردنظر پیدا نشد!</h1>} />
        </Routes >
    )
}

export default Router