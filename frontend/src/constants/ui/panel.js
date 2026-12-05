import { BsAwardFill, BsBarChartFill, BsCalendarWeekFill, BsCardText, BsClipboardCheckFill, BsFillMortarboardFill, BsFillPeopleFill, BsFillPersonCheckFill, BsGraphUpArrow, BsJournalCode, BsMortarboard, BsPersonGear, BsPersonWorkspace, BsWallet2, BsWindowStack } from "react-icons/bs"


export const members = [
    { label: "کاربران سیستم", icon: BsPersonGear, path: "users" },
    { label: "هنرجویان", icon: BsFillMortarboardFill, path: "students" },
    { label: "مدرسین", icon: BsPersonWorkspace, path: "teachers" },
];

export const coursesClassesSubItems = [
    { label: "دوره‌ها", icon: BsJournalCode, path: "courses" },
    { label: "کلاس‌ها و تقویم", icon: BsCalendarWeekFill, path: "classes" },
    { label: "ثبت‌نام‌ها", icon: BsClipboardCheckFill, path: "enrollments" },
];

export const eduAcademicSubItems = [
    { label: "نمرات و کارنامه", icon: BsAwardFill, path: "grades" },
    { label: "حضور و غیاب", icon: BsFillPersonCheckFill, path: "attendance" },
    { label: "تحلیل غیبت و نمرات", icon: BsFillPersonCheckFill, path: "academicanalytics" },
];

export const otherNavItems = [
    { label: "امور مالی", icon: BsWallet2, path: "finance" },
    { label: "نظرسنجی‌ها", icon: BsBarChartFill, path: "feedbackmanagement" },
    { label: "مسابقات", icon: BsWindowStack, path: "competitionmanagement" },
    { label: "پیام رسان", icon: BsWindowStack, path: "messages" },
    { label: "گزارش‌ها", icon: BsGraphUpArrow, path: "reports" },
];

export const accessibleItems = [
    { role: "owner", groups: [{ title: "کاربران و اعضا", icon: BsFillPeopleFill, name: "userSubItems", items: members }, { title: "سایر آیتم‌ها", icon: BsCardText, name: "otherNavItems", items: otherNavItems }] },
    { role: "admin", groups: [{ title: "کاربران و اعضا", icon: BsFillPeopleFill, name: "userSubItems", items: members }, { title: "سایر آیتم‌ها", icon: BsCardText, name: "otherNavItems", items: otherNavItems }] },
    { role: "teacher", groups: [{ title: "دوره‌ها و کلاس‌ها", icon: BsJournalCode, name: "coursesClassesSubItems", items: coursesClassesSubItems }] },
    { role: "student", groups: [{ title: "مدیریت آموزشی", icon: BsMortarboard, name: "eduAcademicSubItems", items: eduAcademicSubItems }] },
];
