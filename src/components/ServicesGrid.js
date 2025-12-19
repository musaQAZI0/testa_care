import React from 'react';

const ServicesGrid = () => {
  const logo = (
    <img
      src="/assets/images/testa-care-logo.png"
      alt="Testa Care logo"
      className="w-20 h-20 mx-auto mb-4 object-contain drop-shadow"
      loading="lazy"
    />
  );

  const services = [
    {
      title: 'Our Homes',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
      link: '/our-homes'
    },
    {
      title: 'Therapy Services',
      image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&q=80',
      link: '/therapy-services'
    }
  ];

  return (
    <div className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {services.map((service, index) => (
          <a
            key={index}
            href={service.link}
            className="cta group relative h-96 overflow-hidden block"
          >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${service.image}')` }}
              ></div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-white p-8">
                {logo}
                <h3 className="text-3xl font-light text-center">
                  {service.title}
                </h3>
              </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ServicesGrid;
