import { Navigate } from "react-router-dom";
import { ROUTES } from "../config/hospital";

/**
 * Every unknown route, and every speciality page that is still switched off
 * behind a feature flag, lands here. Rather than showing a dead end, the
 * visitor is sent straight back to the home page.
 *
 * `replace` keeps the history clean: the broken URL is swapped out, so pressing
 * Back does not bounce the visitor between the home page and the same 404.
 */
export function NotFoundPage() {
  return <Navigate to={ROUTES.home} replace />;
}
