import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import ContactUs from '../components/ContactUs';

const interventionStrands = [
  {
    title: 'Stabilisation & Safety',
    points: [
      'Crisis planning, safety mapping and daily regulation routines delivered alongside the residential team.',
      'Psychoeducation for young people, carers and schools covering trauma responses and coping strategies.',
      'Access to rapid consultations with our clinical on-call rota when risk changes.'
    ]
  },
  {
    title: 'Therapeutic Interventions',
    points: [
      'Evidence-based one-to-one therapy including CBT, DBT-informed skills, ACT and creative therapies.',
      'Family and network sessions to rebuild relationships and prepare young people for future transitions.',
      'Group work modules focusing on identity, relationships, online safety, substance misuse and resilience.'
    ]
  },
  {
    title: 'Integration With Daily Life',
    points: [
      'Clinical walkthroughs to translate formulation into care-team practice.',
      'Reflective practice spaces for staff so they feel supported and confident.',
      'Collaborative goal tracking dashboards visible to the whole team.'
    ]
  }
];

const TherapyInterventions = () => (
  <div className="TherapyInterventions bg-white">
    <Header />
    <div className="mt-[84px] lg:mt-[136px]">
      <Hero
        image="/assets/images/EE_CTA_Therapy_Services.jpg"
        heightClass="min-h-[45vh]"
        position="center"
      />

      <section className="bg-white py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-[#EA8B3C] mb-4">Therapy Services</p>
        <h1 className="text-4xl md:text-6xl font-light text-[#2c5f7c] mb-6">Interventions</h1>
        <p className="text-xl text-[#2c5f7c] max-w-4xl leading-relaxed">
          Our YP-MATS team delivers interventions that balance clinical rigor with creativity. We
          combine goal-focused therapy with everyday routines so young people feel safe, listened to
          and empowered to progress at their own pace.
        </p>
      </div>
    </section>

    <section className="bg-[#faf8f5] py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {interventionStrands.map((strand) => (
          <div key={strand.title} className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-light text-[#2c5f7c] mb-4">{strand.title}</h2>
            <ul className="space-y-3 text-[#2c5f7c] list-disc list-inside">
              {strand.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section className="py-16 px-6 lg:px-12 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        <div className="bg-[#fef4ec] rounded-lg p-8">
          <h3 className="text-3xl font-light text-[#2c5f7c] mb-4">Measuring Progress</h3>
          <p className="text-[#2c5f7c] leading-relaxed">
            We use session-by-session outcome tools, goal attainment scaling and bespoke wellbeing
            indicators to demonstrate change. Insights are shared at reviews and help commissioners
            evidence the impact of the placement.
          </p>
        </div>
        <div className="bg-[#2c5f7c] text-white rounded-lg p-8">
          <h3 className="text-3xl font-light mb-4">Flexible Delivery</h3>
          <p className="mb-6 leading-relaxed">
            Interventions can take place in our therapy rooms, schools, community spaces or online.
            We adapt duration and frequency to meet assessed need, including intensive programmes
            following periods of crisis.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border-2 border-white px-6 py-2 text-white hover:bg-white hover:text-[#2c5f7c] transition"
          >
            Refer a young person
          </a>
        </div>
      </div>
    </section>

      <ContactUs />
      <Footer />
    </div>
  </div>
);

export default TherapyInterventions;
