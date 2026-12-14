import { TraceDriver } from "@/components/trace/trace-driver";
import { ScrollProgress } from "@/components/trace/mobile-progress";

/** Home-only chrome: a scroll progress bar, and the tracker that feeds the navbar's active link. */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <TraceDriver />
      {/* clip-x: local glows may bleed past the edge (clip keeps sticky working) */}
      <div className="overflow-x-clip">{children}</div>
    </>
  );
}
