import { lazy, Suspense } from "react";

import HeroSection from "features/home/HeroSection";
import StatsBar from "features/home/StatsBar";

const TalentSection = lazy(() => import("features/home/TalentSection"));
const CourseCategorySection = lazy(() => import("features/home/CourseCategorySection"));
const TopTeachersSection = lazy(() => import("features/home/TopTeachersSection"));
const PromoSection = lazy(() => import("features/home/PromoSection"));
const WhyUsSection = lazy(() => import("features/home/WhyUsSection"));
const NewsSection = lazy(() => import("features/home/NewsSection"));


function HomePage() {
    return (
        <section>
            <HeroSection />
            <StatsBar />
            <Suspense fallback={null}>
                <TalentSection />
                <CourseCategorySection />
                <TopTeachersSection />
                <PromoSection />
                <WhyUsSection />
                <NewsSection />
            </Suspense>
        </section>
    )
}

export default HomePage