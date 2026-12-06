import { BsAwardFill, BsBarChartFill, BsCalendarWeekFill, BsCardText, BsClipboardCheckFill, BsFillMortarboardFill, BsFillPeopleFill, BsFillPersonCheckFill, BsGraphUpArrow, BsJournalCode, BsMortarboard, BsPersonGear, BsPersonWorkspace, BsWallet2, BsWindowStack } from "react-icons/bs"
import { MdCategory, MdDateRange, MdEventNote, MdLibraryBooks, MdOutlineVideoLibrary, MdSchool } from "react-icons/md";


const ownerMembers = [
    { label: "ادمین ها", icon: BsPersonGear, path: "admins" },
    { label: "هنرجویان", icon: BsFillMortarboardFill, path: "students" },
    { label: "اساتید", icon: BsPersonWorkspace, path: "teachers" },
];

const adminMembers = [
    { label: "هنرجویان", icon: BsFillMortarboardFill, path: "students" },
    { label: "اساتید", icon: BsPersonWorkspace, path: "teachers" },
];

const staffCourses = [
    { label: "دسته بندی دوره ها", icon: MdCategory, path: "course-categories" },
    { label: "دوره ها", icon: MdLibraryBooks, path: "courses" },
    { label: "ترم ها", icon: MdDateRange, path: "terms" },
    { label: "جلسات ترم ها", icon: MdEventNote, path: "term-sessions" },
    { label: "محتوای جلسات", icon: MdOutlineVideoLibrary, path: "session-contents" },
];

const teacherCourses = [
    { label: "جلسات ترم ها", icon: MdEventNote, path: "term-sessions" },
    { label: "محتوای جلسات", icon: MdOutlineVideoLibrary, path: "session-contents" },
];

const eduAcademicSubItems = [
    { label: "نمرات و کارنامه", icon: BsAwardFill, path: "grades" },
    { label: "حضور و غیاب", icon: BsFillPersonCheckFill, path: "attendance" },
    { label: "تحلیل غیبت و نمرات", icon: BsFillPersonCheckFill, path: "academicanalytics" },
];

const otherNavItems = [
    { label: "امور مالی", icon: BsWallet2, path: "finance" },
    { label: "نظرسنجی‌ها", icon: BsBarChartFill, path: "feedbackmanagement" },
    { label: "مسابقات", icon: BsWindowStack, path: "competitionmanagement" },
    { label: "پیام رسان", icon: BsWindowStack, path: "messages" },
    { label: "گزارش‌ها", icon: BsGraphUpArrow, path: "reports" },
];

export const accessibleItems = [
    {
        role: "owner", groups: [
            { title: "کاربران و اعضا", icon: BsFillPeopleFill, name: "userSubItems", items: ownerMembers },
            { title: "دوره ها و ترم ها", icon: MdSchool, name: "courses", items: staffCourses },
            { title: "سایر آیتم‌ها", icon: BsCardText, name: "otherNavItems", items: otherNavItems },
        ]
    },
    {
        role: "admin", groups: [
            { title: "کاربران و اعضا", icon: BsFillPeopleFill, name: "userSubItems", items: adminMembers },
            { title: "دوره ها و ترم ها", icon: MdSchool, name: "courses", items: staffCourses },
            { title: "سایر آیتم‌ها", icon: BsCardText, name: "otherNavItems", items: otherNavItems },
        ]
    },
    {
        role: "teacher", groups: [
            { title: "محتوای کلاس ها", icon: MdSchool, name: "courses", items: teacherCourses },
        ]
    },
    {
        role: "student", groups: [
            { title: "مدیریت آموزشی", icon: BsMortarboard, name: "eduAcademicSubItems", items: eduAcademicSubItems },
        ]
    },
];
