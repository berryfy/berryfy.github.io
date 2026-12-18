import {
  PrivacyContactDetails,
  PrivacyContactLink,
  PrivacyRemedies,
} from "@/features/legal/components/privacy-contact";
import PrivacySectionsPage from "@/features/legal/components/PrivacySectionsPage";
import PrivacyDataTable from "@/features/legal/components/privacy-data-table";
import PrivacyExternalService from "@/features/legal/components/privacy-external-service";
import { lottocatPrivacy } from "@/features/legal/constants/lottocat-privacy";
import {
  lottocatPolicySections,
  lottocatPrivacyPolicies,
  lottocatPrivacyCopy,
  lottocatPrivacyLocalePaths,
} from "@/features/legal/constants/lottocat-privacy-copy";
import { privacyLinks } from "@/features/legal/constants/privacy-links";
import { privacyPolicyCopy } from "@/features/legal/constants/privacy-policy-copy";
import type { PrivacyLocale } from "@/features/legal/types/privacy-policy";

interface LottocatPrivacyPageProps {
  locale: PrivacyLocale;
  fontClassName: string;
}

const LottocatPrivacyPage = ({
  locale,
  fontClassName,
}: LottocatPrivacyPageProps) => {
  const copy = lottocatPrivacyCopy[locale];
  const policy = lottocatPolicySections[locale];
  const { pageTitle, labels } = privacyPolicyCopy[locale];
  const contactLink = <PrivacyContactLink />;
  const sections = [
    {
      id: "purpose",
      label: policy.purpose,
      content: (
        <ul>
          {copy.purposes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "local",
      label: policy.local,
      content: (
        <>
          <p>{copy.local}</p>
          <p>{copy.localDeletion}</p>
          <p>{copy.legacy}</p>
          <p>
            <a href={privacyLinks.androidBackup}>{policy.androidBackup}</a>
          </p>
        </>
      ),
    },
    {
      id: "data",
      label: policy.data,
      content: <PrivacyDataTable items={copy.data} labels={labels} />,
    },
    {
      id: "permissions",
      label: policy.permissions,
      content: <p>{copy.permissions}</p>,
    },
    {
      id: "third-parties",
      label: policy.thirdParties,
      content: (
        <>
          <p>{copy.thirdParty}</p>
          <p>{copy.sharing}</p>
          <p>{copy.qrPage}</p>
          <p>{copy.review}</p>
        </>
      ),
    },
    {
      id: "external-services",
      label: policy.transfer,
      content: (
        <>
          <p>{copy.externalIntro}</p>
          <div className="flex flex-col gap-3">
            {copy.services.map((service) => (
              <PrivacyExternalService
                key={service.service}
                service={service}
                labels={labels}
              />
            ))}
          </div>
          <p>{copy.providerControl}</p>
          <p>
            <a href={privacyLinks.googlePrivacy}>{policy.googlePrivacy}</a>
          </p>
        </>
      ),
    },
    {
      id: "automatic",
      label: policy.automatic,
      content: <p>{copy.automatic}</p>,
    },
    {
      id: "deletion",
      label: policy.deletion,
      content: <p>{copy.deletion}</p>,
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
      content: <p>{copy.security}</p>,
    },
    {
      id: "children",
      label: policy.children,
      content: <p>{copy.children}</p>,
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
    {
      id: "notice",
      label: policy.notice,
      content: (
        <ul>
          {copy.notice.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    { id: "changes", label: policy.changes, content: <p>{copy.changes}</p> },
  ];

  return (
    <PrivacySectionsPage
      locale={locale}
      fontClassName={fontClassName}
      localePaths={lottocatPrivacyLocalePaths}
      appName={lottocatPrivacyPolicies[locale].appName}
      effectiveDate={lottocatPrivacy.effectiveDate}
      pageTitle={pageTitle}
      intro={copy.intro}
      labels={labels}
      overview={policy.overview}
      summary={copy.summary}
      sections={sections}
    />
  );
};

export default LottocatPrivacyPage;
