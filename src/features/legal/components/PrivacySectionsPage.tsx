import type { ComponentProps, ReactNode } from "react";

import { businessInfo } from "@/constants/business";
import PrivacyPolicyLayout from "@/features/legal/components/PrivacyPolicyLayout";
import PrivacySection from "@/features/legal/components/privacy-section";

export interface PrivacyPageSection {
  id: string;
  label: string;
  content: ReactNode;
}

type LayoutProps = Omit<
  ComponentProps<typeof PrivacyPolicyLayout>,
  "businessName" | "navigation" | "children"
>;

interface PrivacySectionsPageProps extends LayoutProps {
  overview: string;
  summary: readonly string[];
  sections: readonly PrivacyPageSection[];
}

// 앱별 개인정보처리방침의 공통 틀. 1번 요약 절 뒤에 앱마다 다른 절을 2번부터 번호를 매겨 놓고,
// 같은 순서로 목차를 만든다.
const PrivacySectionsPage = ({
  overview,
  summary,
  sections,
  ...layout
}: PrivacySectionsPageProps) => (
  <PrivacyPolicyLayout
    {...layout}
    businessName={businessInfo.name}
    navigation={[
      { id: "overview", label: overview },
      ...sections.map(({ id, label }) => ({ id, label })),
    ]}
  >
    <section
      id="overview"
      className="scroll-mt-24 rounded-lg bg-card p-6 sm:p-8"
    >
      <h2 className="font-display text-title-md font-extrabold tracking-[-0.02em]">
        1. {overview}
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
        {summary.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
    {sections.map(({ id, label, content }, index) => (
      <PrivacySection key={id} id={id} number={String(index + 2)} title={label}>
        {content}
      </PrivacySection>
    ))}
  </PrivacyPolicyLayout>
);

export default PrivacySectionsPage;
