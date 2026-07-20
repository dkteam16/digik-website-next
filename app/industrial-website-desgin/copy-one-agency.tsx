"use client";
import React, { useState } from 'react';
// import Image from "next/image";

// ✅ Ab 'id' likhne ki zaroorat nahi — jitna chaho copy-paste karo,
// error kabhi nahi aayega kyunki key automatically index se banegi.
const missionVisionData = [
  {
    subtitle: "The Problem",
    title: "Custom Industrial Design",
    description: "India has some of the world's finest manufacturing capability — in casting, machining, textiles, engineering, chemicals, and more. But outstanding factories are being overlooked by international buyers every day because their digital presence fails to communicate what they are actually capable of. Our mission is to close that gap. We build websites and SEO strategies that put Indian manufacturers on the screens of the buyers who need them, and make those buyers confident enough to send the RFQ."
  },
  {
    subtitle: "The Digital Kangaroos Difference",
    title: "Structured RFQ System",
    description: "We envision a future where every serious manufacturing and export company in India — from a 10-person precision machining shop in Ludhiana to a multi-plant engineering group in Pune — has a digital presence that genuinely reflects their capability and actively generates business. We want to be the agency they call when they are ready to stop depending on platforms they don't own and start building digital assets that compound in value over time."
  },
  {
    subtitle: "The Digital Kangaroos Difference",
    title: "Product / Capability Pages",
    description: "We envision a future where every serious manufacturing and export company in India — from a 10-person precision machining shop in Ludhiana to a multi-plant engineering group in Pune — has a digital presence that genuinely reflects their capability and actively generates business. We want to be the agency they call when they are ready to stop depending on platforms they don't own and start building digital assets that compound in value over time."
  },
  {
    subtitle: "The Digital Kangaroos Difference",
    title: "Certifications & Quality Display  ",
    description: "We envision a future where every serious manufacturing and export company in India — from a 10-person precision machining shop in Ludhiana to a multi-plant engineering group in Pune — has a digital presence that genuinely reflects their capability and actively generates business. We want to be the agency they call when they are ready to stop depending on platforms they don't own and start building digital assets that compound in value over time."
  },
  {
    subtitle: "The Digital Kangaroos Difference",
    title: "Core Web Vitals Optimised",
    description: "We envision a future where every serious manufacturing and export company in India — from a 10-person precision machining shop in Ludhiana to a multi-plant engineering group in Pune — has a digital presence that genuinely reflects their capability and actively generates business. We want to be the agency they call when they are ready to stop depending on platforms they don't own and start building digital assets that compound in value over time."
  },
  {
    subtitle: "The Digital Kangaroos Difference",
    title: "On-Page SEO From Day One",
    description: "We envision a future where every serious manufacturing and export company in India — from a 10-person precision machining shop in Ludhiana to a multi-plant engineering group in Pune — has a digital presence that genuinely reflects their capability and actively generates business. We want to be the agency they call when they are ready to stop depending on platforms they don't own and start building digital assets that compound in value over time."
  },
  {
    subtitle: "The Digital Kangaroos Difference",
    title: "Mobile-First Responsive Design",
    description: "We envision a future where every serious manufacturing and export company in India — from a 10-person precision machining shop in Ludhiana to a multi-plant engineering group in Pune — has a digital presence that genuinely reflects their capability and actively generates business. We want to be the agency they call when they are ready to stop depending on platforms they don't own and start building digital assets that compound in value over time."
  },
  {
    subtitle: "The Digital Kangaroos Difference",
    title: "WhatsApp & Enquiry Integration",
    description: "We envision a future where every serious manufacturing and export company in India — from a 10-person precision machining shop in Ludhiana to a multi-plant engineering group in Pune — has a digital presence that genuinely reflects their capability and actively generates business. We want to be the agency they call when they are ready to stop depending on platforms they don't own and start building digital assets that compound in value over time."
  }
];

export default function beleive() {
  // ✅ Ab activeCardId number-id ke bajaye index track karega
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  const toggleCard = (index: number) => {
    setActiveCardIndex(activeCardIndex === index ? null : index);
  };

  return (
    <section className="mv-section bg-[#F5F5F5]  copy-one-agency">
       <div className='mv-section-iner'>
          <div className='beleive-top'>
               <div className='beleive-top-iner'>  <p className='text-[#F4A31D]'>What You Get</p>
                  <h2>What's Included in Every<span className='text-[#F4A31D]'> Industrial Website</span></h2>
                  <p className='text-[#333333]'>Not a template. Not a page builder. A custom-built, fully optimised website designed around your specific manufacturing capability and your ideal buyer.</p>
               </div>
                
          </div>


          <div className="mv-container">
            
            {missionVisionData.map((item, index) => {
              const isActive = activeCardIndex === index;

              return (
                <div 
                  key={index}
                  className={`mv-card ${isActive ? 'mv-card-active' : ''}`}
                  onClick={() => toggleCard(index)}
                >
                  <div className="mv-card-header">
                    {/* <span className="mv-subtitle">{item.subtitle}</span> */}
                    <span className="mv-plus-icon">{isActive ? '−' : '+'}</span>
                  </div>

                  <h3 className="mv-main-title">
                    {item.title}
                  </h3>

                  {/* 🔄 Accordion Drawer Box Logic */}
                  <div className="mv-card-drawer">
                    <div className="mv-drawer-inner">
                      <p className="mv-description-text">
                        {item.description}
                      </p>
                    </div>
                  </div>

                </div>
              );
            })}

          </div>
      </div>
    </section>
  );
}