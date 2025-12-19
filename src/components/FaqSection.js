import React from 'react';

const faqs = [
  {
    question: "What's it like caring for a young person in residential care?",
    answer: (
      <>
        It's like being a parent, with the added dimension of supporting a young person who has experienced some form of
        trauma. You'll help set clear boundaries and routines while leaving space for play and fun, encouraging young
        people to be curious, try new things and pursue their interests. Daily tasks include preparing meals, attending
        medical appointments, getting the children to school and taking part in after-school activities. Above all, the
        aim is to establish a safe, joyful home environment where every young person can thrive.
      </>
    ),
  },
  {
    question: 'What if I have no experience of working with a young person with trauma?',
    answer: (
      <>
        That's okay! We do not expect you to know everything right away. Testa Care provides comprehensive induction and
        ongoing training so you can approach each situation with confidence. Where a home needs specific knowledge of a
        young person's complex needs, we deliver extra learning so the team feels fully equipped. You'll also meet
        regularly with your Registered Manager so you always have the support you need.
      </>
    ),
  },
  {
    question: 'What do I do when the children are at school?',
    answer: (
      <>
        We have a "ready by 10 am" rule, meaning it is all hands on deck to tidy and organise the home for visitors such
        as social workers, education specialists or Ofsted. There is always paperwork to complete for the young people,
        the home, and health and safety. Shopping for supplies keeps the household running, and you can also use the time
        to study toward your qualification or attend training. There is never a dull moment.
      </>
    ),
  },
  {
    question: 'Will my role always be based in the home?',
    answer: (
      <>
        No, not all the time. We love giving young people opportunities for positive life experiences such as family
        holidays, theme parks or museum trips. If one of the children is passionate about something, we do everything we
        can to support that interest - from accompanying them to a heavy metal gig to joining the gym so we can cheer on
        their fitness goals.
      </>
    ),
  },
  {
    question: 'Do you have graduate roles?',
    answer: (
      <>
        We do not run a specific graduate programme, however graduates thrive across many areas of the business. Email{' '}
        <a
          href="mailto:recruitment@testacare.co.uk"
          className="text-[#c46422] underline hover:text-[#8a3c11]"
        >
          recruitment@testacare.co.uk
        </a>{' '}
        or call 01782 345 282 and our recruitment team will happily help you explore the right opportunity.
      </>
    ),
  },
  {
    question: 'Do you have any tips for the recruitment process?',
    answer: (
      <>
        Absolutely. We have collected our favourite hints covering everything from interviews to assessments on our{' '}
        <a href="/our-tips" className="text-[#c46422] underline hover:text-[#8a3c11]">
          recruitment process and tips page
        </a>
        .
      </>
    ),
  },
  {
    question: 'Do I have a uniform?',
    answer: (
      <>
        No, we prefer our homes to feel relaxed and welcoming, so colleagues do not wear uniforms. We simply ask you to
        dress in smart, casual clothing that is comfortable for the hands-on duties of a residential care worker.
      </>
    ),
  },
  {
    question: 'Why do you need criminal records checks?',
    answer: (
      <>
        To keep the children in our care safe, employment is subject to a Disclosure and Barring Service (DBS) check plus
        satisfactory references that cover previous childcare roles. If there is anything in your background that may
        appear on a DBS check, please share this during the interview stage so we can risk assess the detail. Not all
        criminal convictions prevent employment.
      </>
    ),
  },
  {
    question: 'Can I start immediately?',
    answer: (
      <>
        The role of a Children's Residential Care Worker is challenging, so we look for people who share our values. We
        use the PACE model of therapeutic care (Playfulness, Acceptance, Curiosity and Empathy) which focuses on the whole
        child rather than just behaviours. These values and our ways of working are covered in depth during induction so
        you feel prepared from day one.
      </>
    ),
  },
  {
    question: 'How can I be sure my application has been received?',
    answer: (
      <>
        You will receive an email from our team confirming we have your application and outlining the next steps. If the
        email has not arrived, please check your junk folder just in case.
      </>
    ),
  },
];

const FaqSection = () => (
  <section id="faqs" className="relative z-10 -mt-16 md:-mt-24 pb-24 px-4">
    <div className="max-w-5xl mx-auto bg-white border border-[#f4e7da] shadow-[0_25px_65px_rgba(16,24,40,0.08)] rounded-[22px] overflow-hidden">
      <div className="px-6 md:px-12 py-12 md:py-16 space-y-10 text-[#4c4c4c] leading-relaxed">
        <div className="text-center space-y-4">
          <p className="text-xs uppercase tracking-[0.45em] text-[#c46422]">Support</p>
          <h2
            className="text-3xl md:text-4xl font-light text-[#0d0d0d]"
            style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}
          >
            Frequently Asked Questions
          </h2>
          <p>
            We have gathered the answers to the questions we hear most often, so you can understand the Testa Care journey
            before you even apply.
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <article
              key={faq.question}
              className="rounded-[22px] border border-[#eddac9] bg-[#fffdf8] px-6 py-6 shadow-[0_10px_30px_rgba(13,15,16,0.05)]"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <span className="text-[#c46422] font-semibold tracking-[0.4em] uppercase text-sm md:mt-1">Q.</span>
                <div className="space-y-3">
                  <h3 className="text-xl font-light text-[#0d0d0d]">{faq.question}</h3>
                  <p className="text-[#444]">{faq.answer}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default FaqSection;
