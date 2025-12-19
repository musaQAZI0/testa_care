import React from 'react';

const Hero = ({
  image = '/assets/images/EE_Hero_Home.jpg',
  position = 'center',
  heightClass = 'min-h-[60vh] lg:min-h-[75vh]',
  fit = 'cover',
  backgroundColor = 'transparent',
  overlay = true,
  children
}) => {
  return (
    <section
      className={`hero relative ${heightClass} bg-cover bg-center bg-no-repeat`}
      style={{
        backgroundImage: `url('${image}')`,
        backgroundPosition: position,
        backgroundSize: fit === 'contain' ? 'contain' : 'cover',
        backgroundColor
      }}
    >
      {overlay && <div className="absolute inset-0 bg-black bg-opacity-25" aria-hidden="true"></div>}
      {children && (
        <div className="relative z-10 h-full flex items-center justify-center px-6">
          {children}
        </div>
      )}
    </section>
  );
};

export default Hero;
