import { BsAwardFill, BsBarChartFill, BsCalendarWeekFill, BsCardText, BsClipboardCheckFill, BsFillMortarboardFill, BsFillPeopleFill, BsFillPersonCheckFill, BsGraphUpArrow, BsJournalCode, BsMortarboard, BsPersonGear, BsPersonWorkspace, BsWallet2, BsWindowStack } from "react-icons/bs"


const ownerMembers = [
    { label: "ادمین ها", icon: BsPersonGear, path: "admins" },
    { label: "هنرجویان", icon: BsFillMortarboardFill, path: "students" },
    { label: "اساتید", icon: BsPersonWorkspace, path: "teachers" },
];

const adminMembers = [
    { label: "هنرجویان", icon: BsFillMortarboardFill, path: "students" },
    { label: "اساتید", icon: BsPersonWorkspace, path: "teachers" },
];

const coursesClassesSubItems = [
    { label: "دوره‌ها", icon: BsJournalCode, path: "courses" },
    { label: "کلاس‌ها و تقویم", icon: BsCalendarWeekFill, path: "classes" },
    { label: "ثبت‌نام‌ها", icon: BsClipboardCheckFill, path: "enrollments" },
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
            { title: "سایر آیتم‌ها", icon: BsCardText, name: "otherNavItems", items: otherNavItems }
        ]
    },
    {
        role: "admin", groups: [
            { title: "کاربران و اعضا", icon: BsFillPeopleFill, name: "userSubItems", items: adminMembers },
            { title: "سایر آیتم‌ها", icon: BsCardText, name: "otherNavItems", items: otherNavItems }
        ]
    },
    {
        role: "teacher", groups: [
            { title: "دوره‌ها و کلاس‌ها", icon: BsJournalCode, name: "coursesClassesSubItems", items: coursesClassesSubItems }
        ]
    },
    {
        role: "student", groups: [
            { title: "مدیریت آموزشی", icon: BsMortarboard, name: "eduAcademicSubItems", items: eduAcademicSubItems }
        ]
    },
];
