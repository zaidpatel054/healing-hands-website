import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ConsentBanner } from "./components/Consent/ConsentBanner";
import { Layout } from "./components/Layout/Layout";
import { ROUTES } from "./config/hospital";
import { ConsentProvider } from "./context/ConsentContext";
import { LanguageProvider } from "./context/LanguageContext";
import { HomePage } from "./pages/HomePage";

// Lazy-loaded inner pages for route-level code splitting
const AboutUsPage = lazy(() =>
  import("./pages/AboutUsPage").then((m) => ({ default: m.AboutUsPage }))
);
const OurDoctorPage = lazy(() =>
  import("./pages/OurDoctorPage").then((m) => ({ default: m.OurDoctorPage }))
);
const SpecialitiesPage = lazy(() =>
  import("./pages/SpecialitiesPage").then((m) => ({
    default: m.SpecialitiesPage,
  }))
);
const SpecialityDetailPage = lazy(() =>
  import("./pages/SpecialityDetailPage").then((m) => ({
    default: m.SpecialityDetailPage,
  }))
);
const GeneralSurgeryPage = lazy(() =>
  import("./pages/GeneralSurgeryPage").then((m) => ({
    default: m.GeneralSurgeryPage,
  }))
);
const GynaecologyPage = lazy(() =>
  import("./pages/GynaecologyPage").then((m) => ({
    default: m.GynaecologyPage,
  }))
);
const TreatmentsPage = lazy(() =>
  import("./pages/TreatmentsPage").then((m) => ({ default: m.TreatmentsPage }))
);
const LaparoscopicSurgeryPage = lazy(() =>
  import("./pages/LaparoscopicSurgeryPage").then((m) => ({
    default: m.LaparoscopicSurgeryPage,
  }))
);
const LaserProctologyPage = lazy(() =>
  import("./pages/LaserProctologyPage").then((m) => ({
    default: m.LaserProctologyPage,
  }))
);
const FacilitiesPage = lazy(() =>
  import("./pages/FacilitiesPage").then((m) => ({ default: m.FacilitiesPage }))
);
const PatientInformationPage = lazy(() =>
  import("./pages/PatientInformationPage").then((m) => ({
    default: m.PatientInformationPage,
  }))
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import("./pages/PrivacyPolicyPage").then((m) => ({
    default: m.PrivacyPolicyPage,
  }))
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    // Reserve at least one viewport while a lazy route chunk loads, so the
    // footer does not start above the fold and shift down during hydration.
    <div className="mx-auto min-h-[100svh] max-w-7xl px-gutter-md md:px-gutter-xl py-section-lg">
      <div className="h-8 w-48 rounded bg-surface-container-low animate-pulse" />
    </div>
  );
}

export default function App() {
  return (
    <ConsentProvider>
      <LanguageProvider>
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path={ROUTES.home} element={<HomePage />} />
              <Route path={ROUTES.about} element={<AboutUsPage />} />
              <Route path={ROUTES.doctor} element={<OurDoctorPage />} />
              <Route path={ROUTES.specialities} element={<SpecialitiesPage />} />
              <Route
                path={ROUTES.generalSurgery}
                element={<GeneralSurgeryPage />}
              />
              <Route path={ROUTES.gynaecology} element={<GynaecologyPage />} />
              <Route
                path={ROUTES.specialityDetail}
                element={<SpecialityDetailPage />}
              />
              <Route path={ROUTES.treatments} element={<TreatmentsPage />} />
              <Route
                path={ROUTES.laparoscopic}
                element={<LaparoscopicSurgeryPage />}
              />
              <Route
                path={ROUTES.laserProctology}
                element={<LaserProctologyPage />}
              />
              <Route path={ROUTES.facilities} element={<FacilitiesPage />} />
              <Route
                path={ROUTES.patientInfo}
                element={<PatientInformationPage />}
              />
              <Route path={ROUTES.contact} element={<ContactPage />} />
              <Route path={ROUTES.privacy} element={<PrivacyPolicyPage />} />

              {/* Canonical redirects for legacy routes */}
              <Route
                path="/doctors"
                element={<Navigate to={ROUTES.doctor} replace />}
              />
              <Route
                path="/services"
                element={<Navigate to={ROUTES.specialities} replace />}
              />
              <Route
                path="/appointments"
                element={<Navigate to={ROUTES.contact} replace />}
              />

              {/* 404 Catch-all */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
        <ConsentBanner />
      </LanguageProvider>
    </ConsentProvider>
  );
}
