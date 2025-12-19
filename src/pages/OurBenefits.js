import Header from '../components/Header';
import Footer from '../components/Footer';
import BenefitCard from '../components/BenefitCard';

const OurBenefits = () => {
  const benefits = [
    {
      icon: (
        <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Shopping bag */}
          <path d="M30 35 L30 100 L90 100 L90 35 Z" stroke="#000" strokeWidth="4" fill="none"/>
          <path d="M40 35 C40 25 50 20 60 20 C70 20 80 25 80 35" stroke="#000" strokeWidth="4" fill="none"/>
          {/* Price tag */}
          <rect x="45" y="55" width="30" height="20" stroke="#000" strokeWidth="3" fill="none"/>
          <text x="60" y="70" fontSize="14" fontWeight="bold" textAnchor="middle" fill="#000">%</text>
          {/* Coins */}
          <circle cx="25" cy="20" r="4" fill="#000"/>
          <circle cx="20" cy="28" r="3" fill="#000"/>
          <circle cx="30" cy="25" r="3" fill="#000"/>
        </svg>
      ),
      title: 'Shopping Discounts'
    },
    {
      icon: (
        <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Person */}
          <circle cx="45" cy="35" r="12" stroke="#000" strokeWidth="4" fill="none"/>
          <path d="M30 80 C30 65 35 55 45 55 C55 55 60 65 60 80" stroke="#000" strokeWidth="4" fill="none"/>
          {/* Star */}
          <path d="M80 45 L83 53 L92 53 L85 59 L88 68 L80 62 L72 68 L75 59 L68 53 L77 53 Z" fill="#000"/>
          {/* Money bag */}
          <path d="M85 20 L95 20 L95 32 C95 37 90 40 85 40 C80 40 75 37 75 32 L75 20 L85 20" stroke="#000" strokeWidth="3" fill="none"/>
          <text x="85" y="32" fontSize="12" fontWeight="bold" textAnchor="middle" fill="#000">£</text>
        </svg>
      ),
      title: 'Refer a Friend'
    },
    {
      icon: (
        <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Piggy bank */}
          <ellipse cx="60" cy="60" rx="35" ry="25" stroke="#000" strokeWidth="4" fill="none"/>
          <circle cx="70" cy="55" r="3" fill="#000"/>
          <path d="M95 55 L105 50" stroke="#000" strokeWidth="3"/>
          <path d="M40 75 L40 85 M50 75 L50 85 M70 75 L70 85 M80 75 L80 85" stroke="#000" strokeWidth="3"/>
          <path d="M50 45 L50 35" stroke="#000" strokeWidth="4"/>
          {/* Coins */}
          <circle cx="60" cy="25" r="8" stroke="#000" strokeWidth="3" fill="none"/>
          <text x="60" y="30" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#000">$</text>
          <circle cx="75" cy="20" r="6" stroke="#000" strokeWidth="2" fill="none"/>
          <text x="75" y="24" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#000">$</text>
        </svg>
      ),
      title: 'Pension Scheme'
    },
    {
      icon: (
        <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Shield */}
          <path d="M60 20 L90 35 L90 60 C90 75 75 90 60 100 C45 90 30 75 30 60 L30 35 Z" fill="#000"/>
          {/* Checkmark */}
          <path d="M45 60 L55 70 L75 45" stroke="#EA8B3C" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Funded DBS Check'
    },
    {
      icon: (
        <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Chat bubble 1 */}
          <ellipse cx="45" cy="45" rx="25" ry="20" stroke="#000" strokeWidth="4" fill="none"/>
          <circle cx="35" cy="42" r="3" fill="#000"/>
          <circle cx="45" cy="42" r="3" fill="#000"/>
          <circle cx="55" cy="42" r="3" fill="#000"/>
          {/* Chat bubble 2 */}
          <ellipse cx="70" cy="70" rx="25" ry="20" stroke="#000" strokeWidth="4" fill="none"/>
          <circle cx="60" cy="67" r="3" fill="#000"/>
          <circle cx="70" cy="67" r="3" fill="#000"/>
          <circle cx="80" cy="67" r="3" fill="#000"/>
        </svg>
      ),
      title: 'Employee Assistance Programme'
    },
    {
      icon: (
        <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Hand giving */}
          <path d="M30 45 L30 60 L40 70 L50 70 L50 50 L40 50 L30 45" stroke="#000" strokeWidth="4" fill="none"/>
          <rect x="35" y="35" width="25" height="15" stroke="#000" strokeWidth="3" fill="none" rx="2"/>
          {/* Hand receiving */}
          <path d="M90 65 L90 50 L80 40 L70 40 L70 60 L80 60 L90 65" stroke="#000" strokeWidth="4" fill="none"/>
          <rect x="60" y="70" width="25" height="15" stroke="#000" strokeWidth="3" fill="none" rx="2"/>
        </svg>
      ),
      title: 'Health Shield Cashback Plan'
    },
    {
      icon: (
        <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Presenter */}
          <circle cx="30" cy="30" r="8" fill="#000"/>
          <path d="M30 38 L30 55 M30 45 L20 55 M30 45 L40 55" stroke="#000" strokeWidth="3"/>
          <path d="M30 55 L25 70 M30 55 L35 70" stroke="#000" strokeWidth="3"/>
          {/* Board */}
          <rect x="45" y="25" width="50" height="35" stroke="#000" strokeWidth="4" fill="none"/>
          {/* Audience */}
          <circle cx="55" cy="75" r="6" fill="#000"/>
          <circle cx="70" cy="75" r="6" fill="#000"/>
          <circle cx="85" cy="75" r="6" fill="#000"/>
        </svg>
      ),
      title: 'In-Depth Induction'
    },
    {
      icon: (
        <svg className="w-32 h-32" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Certificate */}
          <rect x="25" y="35" width="70" height="50" stroke="#000" strokeWidth="4" fill="none"/>
          <path d="M35 45 L85 45 M35 55 L70 55 M35 65 L75 65" stroke="#000" strokeWidth="2"/>
          {/* Ribbon seal */}
          <circle cx="80" cy="70" r="12" stroke="#000" strokeWidth="3" fill="none"/>
          <path d="M75 85 L80 78 L85 85" stroke="#000" strokeWidth="3" fill="none"/>
          <circle cx="80" cy="70" r="6" fill="#000"/>
        </svg>
      ),
      title: 'Funded Role-Related Qualification'
    }
  ];

  return (
    <div className="OurBenefits">
      <Header />
      <div className="mt-[84px] lg:mt-[136px]">
        {/* Hero Section */}
        <div
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=80')",
          height: 'calc(66vh - 90px)',
          minHeight: '400px',
        }}
      >
        <div className="absolute inset-0 flex items-end justify-center pb-0">
          <div className="w-full bg-white bg-opacity-90 py-8 px-8">
            <div className="max-w-6xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-light mb-0" style={{ color: '#000' }}>
                Our Benefits
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Grid */}
      <section className="py-16 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {benefits.map((benefit, index) => (
              <BenefitCard
                key={index}
                icon={benefit.icon}
                title={benefit.title}
              />
            ))}
          </div>
        </div>
      </section>

        <Footer />
      </div>
    </div>
  );
};

export default OurBenefits;
