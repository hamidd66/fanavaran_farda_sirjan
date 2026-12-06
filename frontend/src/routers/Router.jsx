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
import OwnerDashboard from "pages/panel/owner/OwnerDashboard"
import StudentsManagementPage from "pages/panel/management/StudentsManagementPage"
import TeachersManagementPage from "pages/panel/management/TeachersManagementPage"
import AdminsManagementPage from "pages/panel/management/AdminsManagementPage"
import ProfilePage from "pages/panel/shared/ProfilePage"
import CourseCategoriesPage from "pages/panel/coursees/CourseCategoriesPage"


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
                    <Route path="profile" element={<ProfilePage />} />

                    <Route path="admins" element={<AdminsManagementPage />} />
                    <Route path="students" element={<StudentsManagementPage />} />
                    <Route path="teachers" element={<TeachersManagementPage />} />

                    <Route path="course-categories" element={<CourseCategoriesPage />} />
                </Route>

                <Route path="admin" element={<RoleGuard role="admin" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="profile" element={<ProfilePage />} />
                    
                    <Route path="students" element={<StudentsManagementPage />} />
                    <Route path="teachers" element={<TeachersManagementPage />} />

                    <Route path="course-categories" element={<CourseCategoriesPage />} />
                </Route>

                <Route path="teacher" element={<RoleGuard role="teacher" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<TeacherDashboard />} />
                    <Route path="profile" element={<ProfilePage />} />
                </Route>

                <Route path="student" element={<RoleGuard role="student" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<StudentDashboard />} />
                    <Route path="profile" element={<ProfilePage />} />
                </Route>

            </Route>

            <Route path="*" element={<h1>صفحه موردنظر پیدا نشد!</h1>} />
        </Routes >
    )
}

export default Router