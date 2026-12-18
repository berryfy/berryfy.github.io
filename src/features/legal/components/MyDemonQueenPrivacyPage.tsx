import {
  PrivacyContactDetails,
  PrivacyContactLink,
  PrivacyRemedies,
} from "@/features/legal/components/privacy-contact";
import PrivacySectionsPage from "@/features/legal/components/PrivacySectionsPage";
import PrivacyDataTable from "@/features/legal/components/privacy-data-table";
import PrivacyExternalService from "@/features/legal/components/privacy-external-service";
import {
  myDemonQueenPolicySections,
  myDemonQueenPrivacyPolicies,
  myDemonQueenPrivacyCopy,
  myDemonQueenPrivacyLocalePaths,
} from "@/features/legal/constants/my-demon-queen-privacy-copy";
import { privacyLinks } from "@/features/legal/constants/privacy-links";
import { privacyPolicyCopy } from "@/features/legal/constants/privacy-policy-copy";
import {
  type MyDemonQueenExtraLocale,
  myDemonQueenExtraCopy,
  myDemonQueenExtraPageCopy,
  myDemonQueenExtraSections,
} from "@/features/legal/constants/my-demon-queen-privacy-extra";
import {
  myDemonQueenLanguageOptions,
  type MyDemonQueenLocale,
} from "@/features/legal/constants/my-demon-queen-privacy-locales";
import type { PrivacyLocale } from "@/features/legal/types/privacy-policy";

const isExtra = (
  locale: MyDemonQueenLocale,
): locale is MyDemonQueenExtraLocale => locale === "zh-TW" || locale === "id";

interface MyDemonQueenPrivacyPageProps {
  locale: MyDemonQueenLocale;
  fontClassName: string;
}

const MyDemonQueenPrivacyPage = ({
  locale,
  fontClassName,
}: MyDemonQueenPrivacyPageProps) => {
  // Shared policy data uses the base language for these editions.
  const chrome: PrivacyLocale = isExtra(locale) ? "en" : locale;
  const copy = isExtra(locale)
    ? myDemonQueenExtraCopy[locale]
    : myDemonQueenPrivacyCopy[locale];
  const policy = isExtra(locale)
    ? myDemonQueenExtraSections[locale]
    : myDemonQueenPolicySections[locale];
  const { pageTitle, labels } = isExtra(locale)
    ? myDemonQueenExtraPageCopy[locale]
    : privacyPolicyCopy[locale];
  const emailLabel = isExtra(locale)
    ? myDemonQueenExtraPageCopy[locale].contactEmail
    : privacyPolicyCopy[locale].contact.email;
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
          <p>{copy.review}</p>
          <p>{copy.purchases}</p>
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
          emailLabel={emailLabel}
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
      locale={chrome}
      contentLang={locale}
      fontClassName={fontClassName}
      localePaths={myDemonQueenPrivacyLocalePaths}
      languageOptions={myDemonQueenLanguageOptions}
      appName={
        isExtra(locale)
          ? myDemonQueenExtraPageCopy[locale].appName
          : myDemonQueenPrivacyPolicies[locale].appName
      }
      effectiveDate={myDemonQueenPrivacyPolicies[chrome].effectiveDate}
      pageTitle={pageTitle}
      intro={copy.intro}
      labels={labels}
      overview={policy.overview}
      summary={copy.summary}
      sections={sections}
    />
  );
};

export default MyDemonQueenPrivacyPage;
