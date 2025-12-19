import React from 'react';

const GeneralInfo = () => {
  return (
    <div className="panel py-16 px-8" style={{ backgroundColor: '#f5f0eb' }}>
      <div className="general-copy max-w-5xl mx-auto" data-aos="fade-up" data-aos-duration="1700">

        <p className="paragraph paragraph--lg paragraph--orange text-2xl md:text-3xl font-bold mb-6 leading-relaxed" style={{ color: '#b4765a' }}>
          We create memories and experiences for our children that last a lifetime; where they feel truly loved, cared for, safe and&nbsp;secure.
        </p>

        <p className="paragraph paragraph--rg paragraph--orange text-lg md:text-xl font-light mb-8 leading-relaxed" style={{ color: '#b4765a' }}>
          We provide safe and stable environments through high quality care and education, utilising appropriate therapeutic interventions to drive&nbsp;stability.
        </p>

        <ul className="paragraph paragraph--rg paragraph--orange text-lg md:text-xl font-light space-y-4 leading-relaxed" style={{ color: '#b4765a' }}>
          <li>
            <strong className="font-semibold">Care</strong> – our homes support a range of placements from solo up to four bed homes, matching the child, the location and manager appropriately. Our aim is to support children to fulfil their potential by developing healthy lifestyles, well-being and resilience.
          </li>
          <li className="mt-2">
            <strong className="font-semibold">Education</strong> – our schools support the learning and education of children from ages 7 to 18. Our aim is to provide the right range of academic, outdoor and vocational education for all our children, to achieve a wide variety of accreditation ranging from Entry Level to GCSE/Level 2.
          </li>
          <li className="mt-2">
            <strong className="font-semibold">Therapy</strong> – Our specialist therapeutic interventions are individually tailored to the varied needs of children and aim to improve emotional, developmental and psychological needs.
          </li>
        </ul>

      </div>
    </div>
  );
};

export default GeneralInfo;
