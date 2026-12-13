import { businessInfo } from "@/constants/business";
import PrivacyPolicyLayout from "@/features/legal/components/PrivacyPolicyLayout";
import PrivacyDataTable from "@/features/legal/components/privacy-data-table";
import PrivacyExternalService from "@/features/legal/components/privacy-external-service";
import PrivacySection from "@/features/legal/components/privacy-section";
import {
  vtuberIdolPolicySections,
  vtuberIdolPrivacyPolicies,
  vtuberIdolPrivacyCopy,
  vtuberIdolPrivacyLocalePaths,
} from "@/features/legal/constants/vtuber-idol-privacy-copy";
import { privacyLinks } from "@/features/legal/constants/privacy-links";
import { privacyPolicyCopy } from "@/features/legal/constants/privacy-policy-copy";
import {
  type VtuberIdolExtraLocale,
  vtuberIdolExtraCopy,
  vtuberIdolExtraPageCopy,
  vtuberIdolExtraSections,
} from "@/features/legal/constants/vtuber-idol-privacy-extra";
import {
  vtuberIdolLanguageLinks,
  type VtuberIdolLocale,
} from "@/features/legal/constants/vtuber-idol-privacy-locales";
import type { PrivacyLocale } from "@/features/legal/types/privacy-policy";

const isExtra = (locale: VtuberIdolLocale): locale is VtuberIdolExtraLocale =>
  locale === "zh-TW" || locale === "id";

interface VtuberIdolPrivacyPageProps {
  locale: VtuberIdolLocale;
  fontClassName: string;
}

const VtuberIdolPrivacyPage = ({
  locale,
  fontClassName,
}: VtuberIdolPrivacyPageProps) => {
  // Site chrome (header, footer) supports en·ko·ja; other languages use English chrome.
  const chrome: PrivacyLocale = isExtra(locale) ? "en" : locale;
  const copy = isExtra(locale)
    ? vtuberIdolExtraCopy[locale]
    : vtuberIdolPrivacyCopy[locale];
  const policy = isExtra(locale)
    ? vtuberIdolExtraSections[locale]
    : vtuberIdolPolicySections[locale];
  const { pageTitle, labels } = isExtra(locale)
    ? vtuberIdolExtraPageCopy[locale]
    : privacyPolicyCopy[locale];
  const emailLabel = isExtra(locale)
    ? vtuberIdolExtraPageCopy[locale].contactEmail
    : privacyPolicyCopy[locale].contact.email;
  const contactLink = (
    <a href={`mailto:${businessInfo.contactEmail}`}>
      {businessInfo.contactEmail}
    </a>
  );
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
          <p>{copy.chat}</p>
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
        <dl className="grid gap-2 rounded-lg bg-card p-5 text-small sm:grid-cols-2">
          <div>
            <dt className="font-semibold">{labels.business}</dt>
            <dd>{businessInfo.name}</dd>
          </div>
          <div>
            <dt className="font-semibold">{emailLabel}</dt>
            <dd>{contactLink}</dd>
          </div>
        </dl>
      ),
    },
    {
      id: "remedies",
      label: policy.remedies,
      content: (
        <ul>
          <li>
            <a href={privacyLinks.kisaPrivacy}>{policy.complaint}</a>
          </li>
          <li>
            <a href={privacyLinks.privacyDispute}>{policy.dispute}</a>
          </li>
        </ul>
      ),
    },
    { id: "changes", label: policy.changes, content: <p>{copy.changes}</p> },
  ];

  return (
    <PrivacyPolicyLayout
      locale={chrome}
      contentLang={locale}
      fontClassName={fontClassName}
      localePaths={vtuberIdolPrivacyLocalePaths}
      headerExtra={
        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-small">
          {vtuberIdolLanguageLinks.map((link) => (
            <li key={link.locale}>
              <a
                href={link.path}
                lang={link.locale}
                hrefLang={link.locale}
                aria-current={link.locale === locale ? "page" : undefined}
                className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      }
      appName={vtuberIdolPrivacyPolicies[chrome].appName}
      businessName={businessInfo.name}
      effectiveDate={vtuberIdolPrivacyPolicies[chrome].effectiveDate}
      pageTitle={pageTitle}
      intro={copy.intro}
      labels={labels}
      navigation={[
        { id: "overview", label: policy.overview },
        ...sections.map(({ id, label }) => ({ id, label })),
      ]}
    >
      <section
        id="overview"
        className="scroll-mt-24 rounded-lg bg-card p-6 sm:p-8"
      >
        <h2 className="font-display text-title-md font-extrabold tracking-[-0.02em]">
          1. {policy.overview}
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
          {copy.summary.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      {sections.map(({ id, label, content }, index) => (
        <PrivacySection
          key={id}
          id={id}
          number={String(index + 2)}
          title={label}
        >
          {content}
        </PrivacySection>
      ))}
    </PrivacyPolicyLayout>
  );
};

export default VtuberIdolPrivacyPage;
