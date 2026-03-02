import MaxWidthWrapper from "./MaxWidthWrapper";
import { TrendingUp } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-sm">
      <MaxWidthWrapper className="flex items-center justify-between py-4">
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="bg-black text-white p-2 rounded-lg">
            <TrendingUp size={18} />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">TopIQ</h1>
            <p className="text-xs text-muted-foreground">
              AI-Powered LinkedIn Content Generator
            </p>
          </div>
        </div>

        {/* Optional Right Section (future use) */}
        {/* <div>Profile / Theme Toggle</div> */}
      </MaxWidthWrapper>
    </header>
  );
}
