"use client"

import { useTranslations } from 'next-intl';
import MaxWidthWrapper from "@/components/MaxWidthWrapper";

export default function PoliciesPage() {
  const t = useTranslations('policies');

  return (
    <MaxWidthWrapper>
      <div className="py-12 space-y-12">
        {/* Introduction */}
        <section>
          <h1 className="text-3xl font-bold mb-6">{t('title')}</h1>
          <p className="text-gray-600 dark:text-gray-300">{t('introduction')}</p>
        </section>

        {/* Privacy Policy */}
        <section id="privacy">
          <h2 className="text-2xl font-bold mb-6">{t('privacy.title')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">{t('privacy.description')}</p>

          <div className="space-y-8">
            {/* Data Collection */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('privacy.collection.title')}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{t('privacy.collection.description')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('privacy.collection.personalData')}</li>
                <li>{t('privacy.collection.automaticData')}</li>
                <li>{t('privacy.collection.thirdPartyData')}</li>
              </ul>
            </div>

            {/* Data Usage */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('privacy.usage.title')}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{t('privacy.usage.description')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('privacy.usage.processing')}</li>
                <li>{t('privacy.usage.communication')}</li>
                <li>{t('privacy.usage.improvement')}</li>
              </ul>
            </div>

            {/* Data Sharing */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('privacy.sharing.title')}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{t('privacy.sharing.description')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('privacy.sharing.serviceProviders')}</li>
                <li>{t('privacy.sharing.businessPartners')}</li>
                <li>{t('privacy.sharing.legalRequirements')}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Terms of Use */}
        <section id="terms">
          <h2 className="text-2xl font-bold mb-6">{t('terms.title')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">{t('terms.description')}</p>

          <div className="space-y-8">
            {/* Service Usage */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('terms.usage.title')}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{t('terms.usage.description')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('terms.usage.restrictions')}</li>
                <li>{t('terms.usage.obligations')}</li>
                <li>{t('terms.usage.termination')}</li>
              </ul>
            </div>

            {/* User Accounts */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('terms.accounts.title')}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{t('terms.accounts.description')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('terms.accounts.registration')}</li>
                <li>{t('terms.accounts.security')}</li>
                <li>{t('terms.accounts.termination')}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Acceptable Use Policy */}
        <section id="legal">
          <h2 className="text-2xl font-bold mb-6">{t('acceptableUse.title')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">{t('acceptableUse.description')}</p>

          <div className="space-y-8">
            {/* Restricted Activities */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('acceptableUse.restrictions.title')}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{t('acceptableUse.restrictions.description')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('acceptableUse.restrictions.illegal')}</li>
                <li>{t('acceptableUse.restrictions.fraudulent')}</li>
                <li>{t('acceptableUse.restrictions.harmful')}</li>
                <li>{t('acceptableUse.restrictions.unauthorized')}</li>
                <li>{t('acceptableUse.restrictions.misuse')}</li>
              </ul>
            </div>

            {/* Consequences */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('acceptableUse.consequences.title')}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{t('acceptableUse.consequences.description')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('acceptableUse.consequences.warning')}</li>
                <li>{t('acceptableUse.consequences.suspension')}</li>
                <li>{t('acceptableUse.consequences.termination')}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Data Processing */}
        <section>
          <h2 className="text-2xl font-bold mb-6">{t('dataProcessing.title')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">{t('dataProcessing.description')}</p>

          <div className="space-y-8">
            {/* User Rights */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('dataProcessing.rights.title')}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{t('dataProcessing.rights.description')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('dataProcessing.rights.access')}</li>
                <li>{t('dataProcessing.rights.rectification')}</li>
                <li>{t('dataProcessing.rights.deletion')}</li>
                <li>{t('dataProcessing.rights.restriction')}</li>
                <li>{t('dataProcessing.rights.portability')}</li>
                <li>{t('dataProcessing.rights.objection')}</li>
              </ul>
            </div>

            {/* Data Security */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{t('dataProcessing.security.title')}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{t('dataProcessing.security.description')}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>{t('dataProcessing.security.encryption')}</li>
                <li>{t('dataProcessing.security.access')}</li>
                <li>{t('dataProcessing.security.monitoring')}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section>
          <h2 className="text-2xl font-bold mb-6">{t('contact.title')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{t('contact.description')}</p>
          <div className="space-y-2">
            <p>{t('contact.address')}</p>
            <p>{t('contact.email')}</p>
            <p>{t('contact.phone')}</p>
          </div>
        </section>
      </div>
    </MaxWidthWrapper>
  );
}
