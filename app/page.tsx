import MaxWidthWrapper from "@/components/layout/MaxWidthWrapper";
import LinkedinGenerator from "@/components/linkedin/LinkedinGenerator";

export default function HomePage() {
  return (
    <MaxWidthWrapper className="py-10">
      <LinkedinGenerator />
    </MaxWidthWrapper>
  );
}
