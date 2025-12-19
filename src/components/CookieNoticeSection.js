import React from 'react';

const defaultColumns = ['Cookie name', 'Domain/Type', 'Expiration', 'Provider', 'Purpose'];

const cookieTables = [
  {
    id: 'necessary',
    title: 'Necessary Cookies',
    description:
      'These cookies are essential for the website to operate correctly. They enable core features such as remembering items saved in an online basket, storing your cookie preferences, saving your language settings, and logging into secure areas of our website.',
    rows: [
      {
        name: 'cookiefirst-consent',
        domain: 'your-domain-here',
        expiration: '1 year',
        type: 'Cookie',
        provider: 'CookieFirst',
        description: 'Saves your cookie preferences for this site. You can update or withdraw your consent at any time.',
      },
      {
        name: 'cookiefirst-consent',
        domain: 'your-domain-here',
        expiration: 'Persistent',
        type: 'Local Storage',
        provider: 'CookieFirst',
        description: 'Stores your cookie preference settings for future visits.',
      },
      {
        name: 'cookiefirst-id',
        domain: 'your-domain-here',
        expiration: 'Persistent',
        type: 'Local Storage',
        provider: 'CookieFirst',
        description: 'Contains a unique visitor ID so CookieFirst can identify returning users.',
      },
    ],
  },
  {
    id: 'performance',
    title: 'Performance Cookies',
    description:
      'Performance (analytics) cookies collect statistical information about how visitors use our site. We use this data to review performance and enhance the website\'s functionality.',
    rows: [],
  },
  {
    id: 'functional',
    title: 'Functional Cookies',
    description:
      'These cookies provide additional features that improve your experience. They may be placed by our website or by third-party service providers. Depending on your choices, they may enable live chat support, video playback, social media sharing, and sign-in via third-party accounts.',
    rows: [],
  },
  {
    id: 'advertising',
    title: 'Advertising / Tracking Cookies',
    description:
      'These cookies are set by external advertising partners. They track browsing behaviour across different websites to build a profile of your interests. If allowed, these cookies help us display targeted advertisements on other websites, measure the performance of advertising campaigns, and understand how many people viewed or interacted with our adverts.',
    rows: [],
  },
];

const consentLinks = [
  { text: 'Change your consent', action: 'change' },
  { text: 'Withdraw your consent', action: 'withdraw' },
];

const CookieTable = ({ rows }) => {
  if (!rows || rows.length === 0) {
    return (
      <div className="bg-[#fdf5ed] p-6 rounded-lg border border-[#f4e7da] text-center text-[#666]">
        <p>No cookies in this category are currently being used on this website.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#eddac9] shadow-lg">
      <table className="w-full">
        <thead className="bg-[#f6e9dd] text-[0.65rem] md:text-xs uppercase tracking-[0.3em] text-[#a25421]">
          <tr>
            {defaultColumns.map((column) => (
              <th key={column} className="px-3 md:px-4 py-3 text-left">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-xs md:text-sm">
          {rows.map((row, index) => (
            <tr key={`${row.name}-${index}`} className={index % 2 === 0 ? 'bg-white' : 'bg-[#fdf5ed]'}>
              <td className="px-3 md:px-4 py-4 font-semibold text-[#1f1f1f] align-top">{row.name}</td>
              <td className="px-3 md:px-4 py-4 text-[#444] align-top">
                {row.domain && <div>{row.domain}</div>}
                {row.type && <div className="text-xs text-[#666]">{row.type}</div>}
              </td>
              <td className="px-3 md:px-4 py-4 text-[#444] align-top">{row.expiration}</td>
              <td className="px-3 md:px-4 py-4 text-[#444] align-top">{row.provider}</td>
              <td className="px-3 md:px-4 py-4 text-[#333] align-top">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const CookieNoticeSection = () => (
  <section id="cookie-notice" className="relative z-10 -mt-16 md:-mt-24 pb-24 px-4">
    <div className="max-w-5xl mx-auto bg-white border border-[#f4e7da] shadow-[0_25px_65px_rgba(16,24,40,0.08)] rounded-[22px] overflow-hidden">
      <div className="px-6 md:px-12 py-12 md:py-16 space-y-10 text-[#504f4c] leading-relaxed">

        <div className="space-y-6">
          <h2
            className="text-3xl md:text-4xl font-light text-[#0d0d0d]"
            style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}
          >
            What are cookies?
          </h2>
          <p>
            Cookies and similar technologies are small text files or pieces of code that usually include a unique identifier. When you visit a website or use an app, your device may be asked for permission to store this file and access certain information. These technologies can capture details such as the date and time of your visit and how you interact with the website or application.
          </p>
        </div>

        <div className="space-y-6">
          <h2
            className="text-3xl md:text-4xl font-light text-[#0d0d0d]"
            style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}
          >
            Why do we use cookies?
          </h2>
          <p>
            Cookies help ensure that our website functions reliably during your visit. They also allow us to understand how the site is used, enabling us to improve your experience. Depending on your preferences, cookies may also be used to show content or advertising that aligns with your interests.
          </p>
        </div>

        <div className="space-y-6">
          <h2
            className="text-3xl md:text-4xl font-light text-[#0d0d0d]"
            style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}
          >
            Types of cookies we use
          </h2>

          {cookieTables.map((table) => (
            <div key={table.id} className="space-y-4">
              <h3 className="text-2xl font-light text-[#c46422]">{table.title}</h3>
              <p>{table.description}</p>
              <CookieTable rows={table.rows} />
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <h2
            className="text-3xl md:text-4xl font-light text-[#0d0d0d]"
            style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}
          >
            How can I disable or delete cookies?
          </h2>
          <p>
            You may choose to reject all non-essential cookies.
          </p>
          <p>
            Your browser settings allow you to block or remove cookies, and most browsers include step-by-step instructions within their help sections.
          </p>
          <p>
            Be aware that disabling cookies may reduce website performance or limit certain features.
          </p>
          <p>
            We provide simple tools to manage your cookie preferences at any time:
          </p>
          <div className="flex gap-4 flex-wrap">
            {consentLinks.map((link, index) => (
              <button
                key={index}
                className="inline-flex items-center justify-center rounded-full bg-[#c46422] px-6 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-md hover:bg-[#8a3c11] transition-colors"
              >
                {link.text}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2
            className="text-3xl md:text-4xl font-light text-[#0d0d0d]"
            style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}
          >
            Cookie List
          </h2>
          <p className="text-sm text-[#666]">
            This cookie policy and cookie list have been created and maintained through the CookieFirst Consent Management Platform.
          </p>
        </div>

        <p className="pt-6 border-t border-[#f1e3d6] text-sm tracking-[0.2em] uppercase text-[#a25421]">
          Updated: 30-11-2025
        </p>
      </div>
    </div>
  </section>
);

export default CookieNoticeSection;
