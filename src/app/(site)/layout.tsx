import { chrome } from "@/content/profile";
import { SiteHeader } from "@/components/site-header";
import { MotionProvider } from "@/components/motion/motion-provider";
import { Grain } from "@/components/ui/grain";
import { AuroraBackdrop } from "@/components/ui/aurora";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <AuroraBackdrop />
      <SmoothScroll />
      <a
        href="#main"
        className="trace-label fixed top-3 left-3 z-70 -translate-y-16 rounded-full bg-ink px-4 py-2 text-bg transition-transform focus:translate-y-0 print:hidden"
      >
        {chrome.skipLink}
      </a>

      <SiteHeader />

      <main id="main" tabIndex={-1} className="pt-header print:pt-0">
        {children}
      </main>

      <Grain />
    </MotionProvider>
  );
}
