import { lazy, Suspense } from "react"
import { Navigate, Route, Routes } from "react-router-dom"

import PageLoader from "components/common/loaders/PageLoader"
import RoleGuard from "guards/RoleGuard"
import DefaultPanelRedirect from "guards/DefaultPanelRedirect"
import MainLayout from "layouts/public/MainLayout"
import PanelLayout from "layouts/panel/PanelLayout"

const HomePage = lazy(() => import("pages/public/HomePage"));
const LoginPage = lazy(() => import("pages/public/LoginPage"));
const UserDetailsPage = lazy(() => import("pages/public/UserDetailsPage"));

const AdminDashboard = lazy(() => import("pages/panel/admin/AdminDashboard"));
const TeacherDashboard = lazy(() => import("pages/panel/teacher/TeacherDashboard"));
const StudentDashboard = lazy(() => import("pages/panel/student/StudentDashboard"));
const OwnerDashboard = lazy(() => import("pages/panel/owner/OwnerDashboard"));
const StudentsManagementPage = lazy(() => import("pages/panel/user-management/StudentsManagementPage"));
const TeachersManagementPage = lazy(() => import("pages/panel/user-management/TeachersManagementPage"));
const AdminsManagementPage = lazy(() => import("pages/panel/user-management/AdminsManagementPage"));
const ProfilePage = lazy(() => import("pages/panel/shared/ProfilePage"));
const CourseCategoriesPage = lazy(() => import("pages/panel/courses/CourseCategoriesPage"));
const CoursesPage = lazy(() => import("pages/panel/courses/CoursesPage"));
const TermsPage = lazy(() => import("pages/panel/terms/TermsPage"));
const TermSessionsPage = lazy(() => import("pages/panel/terms/TermSessionsPage"));
const AboutUsPage = lazy(() => import("pages/public/AboutUsPage"));
const InstructorsPage = lazy(() => import("pages/public/InstructorsPage"));
const PublicCoursesPage = lazy(() => import("pages/public/PublicCoursesPage"));
const NotFoundPage = lazy(() => import("pages/shared/NotFoundPage"));


function Router() {
    return (
        <Suspense fallback={<PageLoader />}>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route index element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/user-details/:id" element={<UserDetailsPage />} />
                    <Route path="/about-us" element={<AboutUsPage />} />
                    <Route path="/instructors" element={<InstructorsPage />} />
                    <Route path="/courses" element={<PublicCoursesPage />} />

                    <Route path="*" element={<NotFoundPage />} />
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
                        <Route path="courses" element={<CoursesPage />} />
                        <Route path="terms" element={<TermsPage />} />
                        <Route path="term-sessions" element={<TermSessionsPage />} />
                    </Route>

                    <Route path="admin" element={<RoleGuard role="admin" />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="profile" element={<ProfilePage />} />

                        <Route path="students" element={<StudentsManagementPage />} />
                        <Route path="teachers" element={<TeachersManagementPage />} />

                        <Route path="course-categories" element={<CourseCategoriesPage />} />
                        <Route path="courses" element={<CoursesPage />} />
                        <Route path="terms" element={<TermsPage />} />
                        <Route path="term-sessions" element={<TermSessionsPage />} />
                    </Route>

                    <Route path="teacher" element={<RoleGuard role="teacher" />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<TeacherDashboard />} />
                        <Route path="profile" element={<ProfilePage />} />

                        <Route path="term-sessions" element={<TermSessionsPage />} />
                    </Route>

                    <Route path="student" element={<RoleGuard role="student" />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<StudentDashboard />} />
                        <Route path="profile" element={<ProfilePage />} />
                    </Route>

                    <Route path="*" element={<NotFoundPage />} />

                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    )
}

export default Router