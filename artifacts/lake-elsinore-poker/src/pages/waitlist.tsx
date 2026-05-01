import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * /waitlist is now consolidated into the Tables page (Floor / Waitlist tabs).
 * This route redirects so existing bookmarks and external links keep working.
 */
export default function Waitlist() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Update both the wouter location and the URL search string in one go.
    window.history.replaceState(null, "", "/tables?tab=waitlist");
    setLocation("/tables", { replace: true });
  }, [setLocation]);

  return null;
}
