import Header from '../components/Header';
import Footer from '../components/Footer';
import ValueCard from '../components/ValueCard';

const OurValues = () => {
  const values = [
    {
      title: "We deliver great outcomes",
      description: "Focusing on what matters and contributing to outcomes for young people and company performance."
    },
    {
      title: "We never give up",
      description: "Adapting to situations and finding a way forward."
    },
    {
      title: "We're in it together",
      description: "Thinking about our impact on others and working hard to be a great team player."
    },
    {
      title: "We're up for the challenge",
      description: "Handling conflict and challenging situations with confidence and professionalism."
    },
    {
      title: "We build trust",
      description: "Gaining the confidence and trust of others through openness, honesty and keeping promises."
    },
    {
      title: "We develop great relationships",
      description: "Working hard to build and maintain positive relationships that benefit young people and Testa Care."
    }
  ];

  return (
    <div className="OurValues">
      <Header />
      <div className="mt-[84px] lg:mt-[136px]">
        {/* Hero Section */}
        <div
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&q=80')",
          height: 'calc(66vh - 90px)',
          minHeight: '400px',
        }}
      >
        <div className="absolute inset-0 flex items-end justify-center pb-0">
          <div className="w-full bg-white bg-opacity-90 py-8 px-8">
            <div className="max-w-6xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-light mb-0" style={{ color: '#000' }}>
                Our Values
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <section className="py-16 px-8" style={{ backgroundColor: '#faf8f5' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <ValueCard
                key={index}
                title={value.title}
                description={value.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-8">
            <h2 className="text-2xl md:text-3xl font-normal text-center md:text-left" style={{ color: '#000' }}>
              Ready to start your journey with us?
            </h2>
            <a
              href="/join-our-team"
              className="px-16 py-4 text-white text-lg font-normal hover:opacity-90 transition-opacity"
              style={{ backgroundColor: '#EA8B3C', minWidth: '300px', textAlign: 'center', display: 'block' }}
            >
              Apply Today
            </a>
          </div>
        </div>
      </section>

        <Footer />
      </div>
    </div>
  );
};

export default OurValues;
