import React from 'react';

const TherapyServicesContent = () => {
  return (
    <>
      {/* Orange Line */}
      <div className="orange-line"></div>

      {/* Panel 1 - Therapy Services Introduction (Beige Background) */}
      <div className="py-16 px-8" style={{ backgroundColor: '#faf8f5' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              <h1 className="text-5xl md:text-6xl font-light mb-8" style={{ color: '#2c5f7c' }}>
                Therapy Services
              </h1>
              <p className="text-xl md:text-2xl mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
                Welcome to our Therapy Services for children and young people.
              </p>
              <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
                Our mission is to support children and young people with complex and varied needs by assessing and guiding them in rebuilding their lives within a safe, nurturing, and professionally supported environment, always keeping them at the centre of their care. We provide personalised therapeutic packages tailored to each child's specific needs. Our services include a comprehensive therapy and assessment offering, which can be commissioned alongside the child's wider care plan.
              </p>
              <p className="text-base mb-8 leading-relaxed" style={{ color: '#2c5f7c' }}>
                If you would like to learn more about the services we provide, please feel free to get in touch or explore our website for further information.
              </p>
              <h4 className="text-2xl font-semibold mb-2" style={{ color: '#2c5f7c' }}>
                Stelios Kiosses
              </h4>
              <p className="text-sm" style={{ color: '#2c5f7c' }}>
                Clinical Lead, Testa Care YPMATS
              </p>
            </div>

            {/* Right Column - Mission Statement */}
            <div className="lg:col-span-1 lg:border-l-2 lg:border-dotted lg:border-gray-400 lg:pl-12">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-3xl font-light mb-4" style={{ color: '#2c5f7c' }}>
                  Mission Statement
                </h2>
                <p className="text-lg leading-relaxed" style={{ color: '#2c5f7c' }}>
                  To support children and young people with complex and diverse needs by providing safe, nurturing homes and integrated therapeutic services that promote healing, growth and stability. We place every young person at the centre of their care, ensuring they are heard, valued and empowered as they rebuild their lives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Panel 2 - What is YP-MATS (White Background) */}
      <div className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              <h1 className="text-5xl md:text-6xl font-light mb-8" style={{ color: '#2c5f7c' }}>
                What is The Young People's Multi-Disciplinary Assessment and Therapy Services?
              </h1>
              <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
                Our Therapy Services bring together the knowledge and skills of a team of professionals to assess, plan, and coordinate therapy for the young people in our care. This collaborative approach ensures that each child or young person has access to the most effective therapeutic support tailored to their individual needs.
              </p>
              <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
                At Testa Care, we believe that timely and well-structured clinical and therapeutic interventions can have a profound impact on a young person's life. Most importantly, we support young people in developing the understanding and maturity to make healthier choices for themselves.
              </p>
              <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
                If you would like to learn more about the services we offer, please feel free to get in touch or explore our website for further information.
              </p>
            </div>

            {/* Right Column - Assessment Card */}
            <div className="lg:col-span-1 lg:border-l-2 lg:border-dotted lg:border-gray-400 lg:pl-12">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-3xl font-light mb-4" style={{ color: '#2c5f7c' }}>
                  Assessment
                </h2>
                <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
                  Our services provide a personalised therapeutic package designed to meet the unique needs of each young person.
                </p>
                <a
                  href="/therapy-services/assessments"
                  className="inline-block px-8 py-3 rounded-full border-2 transition duration-300 hover:bg-orange-500 hover:text-white"
                  style={{ borderColor: '#EA8B3C', color: '#2c5f7c' }}
                >
                  Find out more
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Panel 3 - Why The Need For YP-MATS (Beige Background) */}
      <div className="py-16 px-8" style={{ backgroundColor: '#faf8f5' }}>
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-light mb-8" style={{ color: '#2c5f7c' }}>
              Why Are Multi-Disciplinary Assessment and Therapy Services Important?
            </h1>
            <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
              We believe that well-timed clinical and therapeutic support can profoundly impact a young person's life. Most importantly, it helps young people develop the maturity and understanding needed to make positive and healthy choices.
            </p>
            <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
              Our mission is to support children and young people with complex and diverse needs by providing thorough assessments and helping them rebuild their lives within a safe, nurturing, and professionally guided environment.
            </p>
          </div>
        </div>
      </div>

      {/* Panel 4 - Our Team (White Background) */}
      <div className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-light mb-8" style={{ color: '#2c5f7c' }}>
              Our Team
            </h1>
            <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
              We prioritise a multi-disciplinary approach, ensuring that every young person's therapy plan is developed with input from all members of our team, both clinical and non-clinical.
            </p>
            <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
              Our team includes Chartered Clinical and Forensic Psychologists, Psychiatrists, Occupational Therapists, Play Therapists, Psychotherapists, CAMHS Nursing Specialists, Family Therapists, and Art Therapists. This collaborative approach allows us to identify the most suitable professional to work with each child, ensuring effective and personalised support.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Grid - Edge to Edge */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* Assessments Card */}
        <a
          href="/therapy-services/assessments"
          className="relative h-96 bg-cover bg-center overflow-hidden group"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80')"
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-40 transition duration-300"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <h3 className="text-white text-4xl font-light z-10">Assessments</h3>
          </div>
        </a>

        {/* Interventions Card */}
        <a
          href="/therapy-services/interventions"
          className="relative h-96 bg-cover bg-center overflow-hidden group"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80')"
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-40 transition duration-300"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <h3 className="text-white text-4xl font-light z-10">Interventions</h3>
          </div>
        </a>

      </div>
    </>
  );
};

export default TherapyServicesContent;
