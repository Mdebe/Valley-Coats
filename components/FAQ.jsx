"use client";

import { motion, useScroll } from "framer-motion";
import { FiLayers, FiPackage, FiTool } from "react-icons/fi";
import { HiOutlineClipboardList, HiOutlineColorSwatch, HiOutlineCheckCircle, HiOutlineEye } from "react-icons/hi";
import Image from "next/image";
import Navbar from "../components/Navbar"; // make sure this is default export
import Footer from "../components/Footer"; // default export

const advantages = [
  {
    title: "Specialization",
    desc: "Expertise in premium decorative coatings and architectural finishes.",
    icon: <FiLayers size={60} className="text-[#e8d926]" />,
  },
  {
    title: "Premium Materials",
    desc: "We use high-quality materials to ensure long-lasting, luxurious finishes.",
    icon: <FiPackage size={60} className="text-[#e8d926]" />,
  },
  {
    title: "Custom Solutions",
    desc: "Bespoke wall and floor finishes tailored to your unique project.",
    icon: <FiTool size={60} className="text-[#e8d926]" />,
  },
];

const steps = [
  { title: "Consultation & Design", icon: <HiOutlineClipboardList size={60} className="text-[#5da446]" /> },
  { title: "Surface Preparation", icon: <HiOutlineColorSwatch size={60} className="text-[#5da446]" /> },
  { title: "Application & Finishing", icon: <HiOutlineCheckCircle size={60} className="text-[#5da446]" /> },
  { title: "Inspection & Delivery", icon: <HiOutlineEye size={60} className="text-[#5da446]" /> },
];

export default function ValleySections() {
  const accentColor = "#e8d926";

  // Optional: use scroll animation
  const { scrollYProgress } = useScroll();

  return (
    <div className="bg-white">
       

      {/* WHY CHOOSE US */}
      <section id="advantages" className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            Why Choose <span style={{ color: accentColor }}>Us</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Our dedication to craftsmanship, premium materials, and custom solutions makes Valley Coats the trusted choice.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {advantages.map((adv, idx) => (
            <motion.div
              key={adv.title}
              className="bg-gray-50 p-8 rounded-3xl shadow-lg flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <div className="mb-6">{adv.icon}</div>
              <h4 className="text-2xl font-bold mb-2">{adv.title}</h4>
              <p className="text-gray-600">{adv.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STEP-BY-STEP PROCESS */}
      <section id="process" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Our Process</h2>
          <p className="text-gray-600 text-lg">
            From consultation to final delivery, we ensure precision at every step.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <div className="mb-4">{step.icon}</div>
              <h4 className="text-xl font-bold">{step.title}</h4>
            </motion.div>
          ))}
        </div>
      </section>

    {/* FACEBOOK SECTION */}
<section className="py-24 px-6 bg-white">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
    
    {/* LEFT SIDE */}
    <div>
      <h2 className="text-5xl font-bold mb-6">
        Follow <span style={{ color: accentColor }}>Valley Coats</span>
      </h2>

      <p className="text-gray-600 text-lg mb-8">
        Stay updated with our latest decorative coatings, luxury finishes,
        and completed architectural projects.
      </p>

      <ul className="space-y-4 text-gray-700 text-lg">
        <li className="flex items-start gap-3">
          <span className="text-[#5da446] text-2xl">✔</span>
          Project showcases & transformations
        </li>
        <li className="flex items-start gap-3">
          <span className="text-[#5da446] text-2xl">✔</span>
          New coating techniques
        </li>
        <li className="flex items-start gap-3">
          <span className="text-[#5da446] text-2xl">✔</span>
          Premium finishes & materials
        </li>
        <li className="flex items-start gap-3">
          <span className="text-[#5da446] text-2xl">✔</span>
          Behind-the-scenes craftsmanship
        </li>
      </ul>

      <div className="mt-10">
        <a
          href="https://www.facebook.com/profile.php?id=100083385210239"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#e8d926] text-black font-semibold px-8 py-4 rounded-full shadow-lg hover:scale-105 transition"
        >
          Visit Our Facebook Page
        </a>
      </div>
    </div>

    {/* RIGHT SIDE - RESPONSIVE IFRAME */}
    <div className="w-full">
      <div className="relative w-full overflow-hidden rounded-3xl shadow-2xl">
        <iframe
          title="Valley Coats Facebook Feed"
          src="https://www.facebook.com/plugins/page.php?href=https://www.facebook.com/profile.php?id=100083385210239&tabs=timeline&adapt_container_width=true&hide_cover=false&show_facepile=true"
          className="w-full h-[600px]"
          style={{ border: "none", minHeight: "600px" }}
          scrolling="no"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        />
      </div>
    </div>

  </div>
</section>


      
    </div>
  );
}
