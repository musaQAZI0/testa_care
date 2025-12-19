import React from 'react';

const OurSchoolsContent = () => {
  return (
    <div className="py-16 px-8" style={{ backgroundColor: '#f5f0f0' }}>
      <div className="max-w-7xl mx-auto">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 gap-12">
          <div>
            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl font-light mb-8" style={{ color: '#2c5f7c' }}>
              Our Schools
            </h1>

            {/* Introduction - Large Paragraph */}
            <p className="text-xl md:text-2xl mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
              Testa Care's schools meet the needs of children and young people who find it difficult to achieve in mainstream education, where it is often not possible to meet their emotional and developmental needs.
            </p>

            {/* Regular Paragraph */}
            <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
              The ethos of our schools is about offering a specialist environment that identifies with the differences, challenges and aspirations of the children and young people referred to our schools. We believe that no child or young person should fail as a direct result of their past experiences or complex histories. We are committed to helping them overcome adversity, so that they can be successful in their current and future lives. High levels of individual teaching and support are central to our schools achieving these aims, so that individual attention for each pupil will support them with their own unique needs.
            </p>

            {/* Pace School */}
            <p className="text-base mb-4 leading-relaxed" style={{ color: '#2c5f7c' }}>
              <strong>Pace School</strong> is a newly expanded independent SEND school operating across two sites in Stoke-on-Trent and Newcastle-under-Lyme. It is a small calm school offering places to 96 young people aged between 7 years old and 16 years old. PACE School provides a broad and creative curriculum for young people who have high anxiety and who are socially reserved within a specialist setting, through our curriculum and in preparation for adulthood. We develop resilience, celebrate success and build confidence.
            </p>
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
              alt="Pace School Entrance"
              className="w-full rounded-lg shadow-md"
              style={{
                marginTop: '20px',
                marginBottom: '20px',
                height: '280px',
                objectFit: 'cover'
              }}
            />

            {/* The Place Independent School */}
            <p className="text-base mb-4 leading-relaxed" style={{ color: '#2c5f7c' }}>
              <strong>The Place Independent School</strong> is an independent SEND school operating on two sites based in the beautiful countryside of Bottesford and Barkstone. Offering places to children in Year 3 up to Year 13. The school offers a college and utilises the benefits of outdoor learning and the therapeutic support our of school animals including, alpacas, rescue ponies, pigs, sheep, goat, ducks, hamster, rabbit, a cat and chickens.
            </p>
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80"
              alt="The Place Independent School Countryside"
              className="w-full rounded-lg shadow-md"
              style={{
                marginTop: '20px',
                marginBottom: '20px',
                height: '280px',
                objectFit: 'cover'
              }}
            />

            {/* Class Sizes Paragraph */}
            <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
              Class sizes are small, offer support for one-to-one with no more than eight young people per class with specialised teachers and experienced support staff. This ensures that all young people feel safe and not overwhelmed.
            </p>

            {/* The Haven School */}
            <p className="text-base mb-4 leading-relaxed" style={{ color: '#2c5f7c' }}>
              <strong>The Haven School, Stafford</strong> is an independent special school based in Stafford for young people who have an EHCP for social, emotional and mental health difficulties. Pupils can come to us at any stage in their school career from 11 to 19 years of age. The school ethos is governed by a total commitment to supporting young people to become successful citizens by helping them overcome previous negative experiences. We want our pupils to be happy in school because this is the first step to becoming successful.
            </p>
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80"
              alt="The Haven School"
              className="w-full rounded-lg shadow-md"
              style={{
                marginTop: '20px',
                marginBottom: '20px',
                height: '280px',
                objectFit: 'cover'
              }}
            />

            {/* Careers Link Paragraph */}
            <p className="text-base mb-6 leading-relaxed" style={{ color: '#2c5f7c' }}>
              To view our school based careers and opportunities, please refer directly to our school websites where vacancies and application information will be shared. Links are provided on the careers page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurSchoolsContent;
