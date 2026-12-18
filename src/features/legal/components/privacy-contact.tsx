import { businessInfo } from "@/constants/business";
import { privacyLinks } from "@/features/legal/constants/privacy-links";

// 앱별 개인정보처리방침이 함께 쓰는 문의·구제 절 내용.

export const PrivacyContactLink = () => (
  <a href={`mailto:${businessInfo.contactEmail}`}>
    {businessInfo.contactEmail}
  </a>
);

export const PrivacyContactDetails = ({
  businessLabel,
  emailLabel,
}: {
  businessLabel: string;
  emailLabel: string;
}) => (
  <dl className="grid gap-2 rounded-lg bg-card p-5 text-small sm:grid-cols-2">
    <div>
      <dt className="font-semibold">{businessLabel}</dt>
      <dd>{businessInfo.name}</dd>
    </div>
    <div>
      <dt className="font-semibold">{emailLabel}</dt>
      <dd>
        <PrivacyContactLink />
      </dd>
    </div>
  </dl>
);

// 한국 개인정보 침해 신고·분쟁조정 안내.
export const PrivacyRemedies = ({
  complaint,
  dispute,
}: {
  complaint: string;
  dispute: string;
}) => (
  <ul>
    <li>
      <a href={privacyLinks.kisaPrivacy}>{complaint}</a>
    </li>
    <li>
      <a href={privacyLinks.privacyDispute}>{dispute}</a>
    </li>
  </ul>
);
