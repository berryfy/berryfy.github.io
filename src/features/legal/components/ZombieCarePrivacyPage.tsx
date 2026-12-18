import {
  PrivacyContactDetails,
  PrivacyContactLink,
  PrivacyRemedies,
} from "@/features/legal/components/privacy-contact";
import PrivacySectionsPage from "@/features/legal/components/PrivacySectionsPage";
import PrivacyDataTable from "@/features/legal/components/privacy-data-table";
import { privacyLinks } from "@/features/legal/constants/privacy-links";
import { privacyPolicyCopy } from "@/features/legal/constants/privacy-policy-copy";
import { zombieCarePrivacy } from "@/features/legal/constants/zombie-care-privacy";
import {
  zombieCarePolicySections,
  zombieCarePrivacyCopy,
  zombieCarePrivacyLocalePaths,
} from "@/features/legal/constants/zombie-care-privacy-copy";
import type { PrivacyLocale } from "@/features/legal/types/privacy-policy";

interface ZombieCarePrivacyPageProps {
  locale: PrivacyLocale;
  fontClassName: string;
}

const ZombieCarePrivacyPage = ({
  locale,
  fontClassName,
}: ZombieCarePrivacyPageProps) => {
  const copy = zombieCarePrivacyCopy[locale];
  const policy = zombieCarePolicySections[locale];
  const { pageTitle, labels } = privacyPolicyCopy[locale];
  const contactLink = <PrivacyContactLink />;
  const sections = [
    {
      id: "purpose",
      label: policy.purpose,
      content: (
        <>
          <p>{policy.emailData.purpose}</p>
          <p>{copy.local}</p>
        </>
      ),
    },
    {
      id: "data",
      label: policy.data,
      content: <PrivacyDataTable items={[policy.emailData]} labels={labels} />,
    },
    {
      id: "third-parties",
      label: policy.thirdParties,
      content: <p>{policy.thirdPartyText}</p>,
    },
    {
      id: "external-services",
      label: policy.transfer,
      content: (
        <div className="flex flex-col gap-3 rounded-lg bg-card p-5">
          <h3 className="m-0!">Google AdMob · UMP</h3>
          <p>{copy.transfer}</p>
          <p>
            <a href={privacyLinks.googlePrivacy}>{copy.googlePrivacy}</a>
          </p>
        </div>
      ),
    },
    {
      id: "deletion",
      label: policy.deletion,
      content: <p>{policy.deletionText}</p>,
    },
    {
      id: "rights",
      label: policy.rights,
      content: (
        <>
          <p>{copy.rights}</p>
          <p>{contactLink}</p>
        </>
      ),
    },
    {
      id: "security",
      label: policy.security,
      content: <p>{policy.securityText}</p>,
    },
    {
      id: "automatic",
      label: policy.automatic,
      content: (
        <>
          <p>{copy.ads}</p>
          <p>{copy.choices}</p>
          <p>
            <a href={privacyLinks.googleMobileAdsData}>{copy.googleAdsData}</a>
          </p>
        </>
      ),
    },
    {
      id: "contact",
      label: policy.contact,
      content: (
        <PrivacyContactDetails
          businessLabel={labels.business}
          emailLabel={privacyPolicyCopy[locale].contact.email}
        />
      ),
    },
    {
      id: "remedies",
      label: policy.remedies,
      content: (
        <PrivacyRemedies
          complaint={policy.complaint}
          dispute={policy.dispute}
        />
      ),
    },
    { id: "changes", label: policy.changes, content: <p>{copy.changes}</p> },
  ];

  return (
    <PrivacySectionsPage
      locale={locale}
      fontClassName={fontClassName}
      localePaths={zombieCarePrivacyLocalePaths}
      appName={zombieCarePrivacy.appName}
      effectiveDate={zombieCarePrivacy.effectiveDate}
      pageTitle={pageTitle}
      intro={copy.intro}
      labels={labels}
      overview={policy.overview}
      summary={policy.summary}
      sections={sections}
    />
  );
};

export default ZombieCarePrivacyPage;
