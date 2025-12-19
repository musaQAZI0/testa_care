import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import ContactUs from '../components/ContactUs';

const assessmentSections = [
  {
    title: 'Holistic Understanding',
    description:
      'Every young person arrives with their own story. Our assessment pathway combines clinical interviews, observation in daily routines and evidence-based tools so we can understand strengths, worries and protective factors before we design any intervention.',
    bullets: [
      'Screening within 72 hours of arrival to identify immediate risks and stabilisation needs.',
      'Multi-disciplinary formulation sessions with psychologists, therapists, education leads and care staff.',
      'Voice of the child woven throughout the process with adapted communication tools when required.'
    ]
  },
  {
    title: 'Assessment Packages',
    description:
      'Commissioners can select a single assessment or request a combined package. Findings are delivered in a concise report with recommendations that integrate care planning, clinical needs and education goals.',
    bullets: [
      'Psychological assessments, including cognitive, trauma impact and emotional wellbeing scales.',
      'Occupational therapy assessments focusing on sensory needs, routines and adaptive skills.',
      'Speech and language, functional communication and social interaction profiles.',
      'Risk assessments covering exploitation, going missing, self-harm and community safety.'
    ]
  },
  {
    title: 'Turning Insight Into Planning',
    description:
      'Following each assessment we run a feedback workshop for carers, social workers and, where appropriate, family members. Together we agree clear outcomes, success measures and the clinical input required to achieve them.',
    bullets: [
      'SMART recommendations translated into daily care strategies.',
      'Tracking dashboards shared with placing authorities.',
      'Structured review timetable so progress is continuously monitored.'
    ]
  }
];

const TherapyAssessments = () => (
  <div className="TherapyAssessments bg-white">
    <Header />
    <div className="mt-[84px] lg:mt-[136px]">
      <Hero
        image="/assets/images/EE_CTA_Therapy_Services.jpg"
        heightClass="min-h-[45vh]"
        position="center"
      />

      <section className="bg-white py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-[#EA8B3C] mb-4">
          Therapy Services
        </p>
        <h1 className="text-4xl md:text-6xl font-light text-[#2c5f7c] mb-6">
          Assessments
        </h1>
        <p className="text-xl text-[#2c5f7c] max-w-4xl leading-relaxed">
          Our Multi-Disciplinary Assessment and Therapy Service (YP-MATS) ensures each child
          benefits from a comprehensive baseline assessment before any intervention begins.
          We focus on relational safety, trauma informed practice and practical next steps so
          everyone supporting the young person knows how to help.
        </p>
      </div>
    </section>

    <div className="bg-[#faf8f5] py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto space-y-12">
        {assessmentSections.map((section) => (
          <div key={section.title} className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-3xl font-light text-[#2c5f7c] mb-4">{section.title}</h2>
            <p className="text-base text-[#2c5f7c] mb-4 leading-relaxed">{section.description}</p>
            {section.bullets && (
              <ul className="list-disc list-inside space-y-2 text-[#2c5f7c]">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>

    <section className="bg-white py-16 px-6 lg:px-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <h3 className="text-3xl font-light text-[#2c5f7c] mb-4">Sharing Outcomes</h3>
          <p className="text-[#2c5f7c] leading-relaxed">
            Reports are written in accessible language with executive summaries for commissioners,
            practical strategies for frontline teams and easy-read formats for young people. We
            present findings virtually or in-person and remain available for follow-up discussion.
          </p>
        </div>
        <div className="bg-[#fef4ec] p-6 rounded-lg">
          <h4 className="text-xl font-semibold text-[#2c5f7c] mb-2">Need an Assessment?</h4>
          <p className="text-[#2c5f7c] mb-4">
            Contact our clinical coordination team to discuss referral criteria, timescales and
            bespoke requirements.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#EA8B3C] px-6 py-2 text-[#2c5f7c] transition hover:bg-[#EA8B3C] hover:text-white"
          >
            Talk to us
          </a>
        </div>
      </div>
    </section>

      <ContactUs />
      <Footer />
    </div>
  </div>
);

export default TherapyAssessments;
