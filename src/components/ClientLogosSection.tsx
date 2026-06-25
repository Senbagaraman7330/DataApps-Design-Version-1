export default function ClientLogosSection() {
  const logos = [
    { name: 'Swap', src: 'https://www.gjglobalsoft.com/imgserver/uploads/attachments/swap_1b394bfd-9f95-4860-9409-1b9fa3ca7c20_0.svg' },
    { name: 'Hydroverse', src: 'https://www.gjglobalsoft.com/imgserver/uploads/attachments/hydroverse_b9d31592-7a0e-433b-ae04-8160fbfe4383_0.svg' },
    { name: 'Concept Tyres', src: 'https://www.gjglobalsoft.com/imgserver/uploads/attachments/concepttyres_2a13245c-ae42-4b75-bd74-086155a3886f_0.svg' },
    { name: 'Henergy', src: 'https://www.gjglobalsoft.com/imgserver/uploads/attachments/henergy_096e6896-9201-4e7f-bc8c-242f89783dad_0.svg' },
    { name: 'GHSS Madappaly', src: 'https://www.gjglobalsoft.com/imgserver/uploads/attachments/ghss-madappaly_74d4f69a-39d2-4797-b5cd-f363614a5132_0.png' },
    { name: 'Fine Tech', src: 'https://www.gjglobalsoft.com/imgserver/uploads/attachments/fine-tech_64f4a0ab-3f5f-490a-9f10-51e440584247_0.jpg' },
    { name: 'Cakap', src: 'https://www.gjglobalsoft.com/imgserver/uploads/attachments/cakap_65f2441b-b2fa-4929-97ad-bf271083a78b_0.jpg' },
    { name: 'Sree Gokulam', src: 'https://www.gjglobalsoft.com/imgserver/uploads/attachments/sree-gokulam_4a781287-4ec9-4f44-a8d2-868f38c762b8_0.png' },
    { name: 'TechSlide ITS', src: 'https://www.gjglobalsoft.com/imgserver/uploads/attachments/techslide-its_677e9d9c-72f1-4ae8-afc4-97d7d2177c2f_0.jpg' },
    { name: 'EasyfyCare', src: 'https://www.gjglobalsoft.com/imgserver/uploads/attachments/easyfycare_8685f19c-8cef-4566-8979-6aa515362463_0.svg' }
  ];

  // Double the list to support seamless infinite loop transitions
  const marqueeLogos = [...logos, ...logos, ...logos];

  return (
    <section className="bg-white py-12 border-b border-gray-100 overflow-hidden relative select-none">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      <div className="flex w-[200%] items-center animate-marquee whitespace-nowrap">
        {marqueeLogos.map((logo, index) => (
          <div
            key={index}
            className="flex items-center justify-center mx-12 grayscale hover:grayscale-0 transition-all duration-300"
          >
            <img 
              src={logo.src} 
              alt={`${logo.name} Logo`} 
              className="h-10 sm:h-12 w-auto object-contain max-w-[130px] sm:max-w-[150px]" 
            />
          </div>
        ))}
      </div>
    </section>
  );
}
