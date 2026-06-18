import React from 'react';
import heroBg from "../../assets/hero-bg.jpg";
import aboutUs from "../../assets/aboutus.jpg";
import service01 from "../../assets/service01.jpg";
import service02 from "../../assets/service02.jpg";
import service03 from "../../assets/service03.jpg";
import project01 from "../../assets/project01.jpg";
import project02 from "../../assets/project02.jpg";
import project03 from "../../assets/project03.jpg";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

const Home = () => {
  return (
    <main className="">
      {/* Hero */}
      <section id="home" className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center" style={{ backgroundImage: `url(${heroBg})` }} >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white py-20">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Iron & Steel Shop
            </h1>

            <p className="mt-4 text-base sm:text-lg lg:text-xl text-gray-200">
              High-quality iron and steel products for construction,
              fabrication, and industry — delivered on time.
            </p>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-gray-300">
              We supply beams, plates, rods, and custom fabrication
              services. Contact us today to discuss your project.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg bg-red-600 px-6 py-3 font-medium text-white transition hover:bg-red-700"
              >
                Contact Us
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-lg border border-white px-6 py-3 font-medium text-white transition hover:bg-white hover:text-black"
              >
                Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 lg:py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-sart">
            
            {/* Left Side - Image */}
            <div>
              <img
                src={aboutUs}
                alt="About Shop"
                className="w-full h-auto max-h-110 rounded-xl shadow-lg object-cover"
              />
            </div>

            {/* Right Side - Content */}
            <div>
              <span className="inline-block text-red-600 font-semibold uppercase tracking-wider mb-3">
                About Shop
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Trusted Iron & Steel Solutions for Every Project
              </h2>

              <p className="text-gray-600 leading-7 mb-4">
                We provide premium-quality iron and steel products for residential,
                commercial, and industrial construction projects. Our commitment to
                quality and reliability has made us a trusted partner for customers.
              </p>

              <p className="text-gray-600 leading-7">
                From structural steel and fabrication materials to timely delivery and
                expert support, our shop focuses on meeting your project requirements
                with durable products and excellent customer service.
              </p>
            </div>

          </div>
        </div>
      </section>    

      {/* Services */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Section Heading */}
          <div className="text-center mb-12">
            <span className="text-red-600 font-semibold uppercase tracking-wide">
              Our Services
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">
              Quality Iron & Steel Solutions
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              We provide reliable fabrication, welding, and custom steel
              construction services for residential, commercial, and industrial
              projects with a focus on quality and durability.
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
              <img
                src={service01}
                alt="Steel Fabrication"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900">
                  Steel Fabrication
                </h3>
                <p className="mt-3 text-gray-600 flex-grow">
                  Custom fabrication of gates, grills, frames, sheds, and structural
                  steel components with precision workmanship and durable finishes.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
              <img
                src={service02}
                alt="Welding Services"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900">
                  Professional Welding
                </h3>
                <p className="mt-3 text-gray-600 flex-grow">
                  High-quality arc and MIG welding services for iron and steel
                  structures, ensuring strong joints and long-lasting performance.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
              <img
                src={service03}
                alt="Custom Iron Works"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900">
                  Custom Iron Works
                </h3>
                <p className="mt-3 text-gray-600 flex-grow">
                  We design and manufacture stair railings, security doors, windows,
                  fencing, and bespoke metal solutions tailored to your requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Section Heading */}
          <div className="text-center mb-12">
            <span className="text-red-600 font-semibold uppercase tracking-wide">
              Our Projects
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">
              Recent Iron & Steel Works
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Explore some of our completed fabrication and construction projects,
              showcasing quality craftsmanship, precision engineering, and durable
              iron and steel solutions.
            </p>
          </div>

          {/* Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
              <img
                src={project01}
                alt="Industrial Steel Structure"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900">
                  Industrial Steel Structure
                </h3>
                <p className="mt-3 text-gray-600 flex-grow">
                  Fabrication and installation of heavy-duty steel structures for
                  warehouses, factories, and commercial buildings.
                </p>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
              <img
                src={project02}
                alt="Custom Gates & Railings"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900">
                  Custom Gates & Railings
                </h3>
                <p className="mt-3 text-gray-600 flex-grow">
                  Elegant and durable iron gates, stair railings, and security
                  installations designed to match client requirements.
                </p>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
              <img
                src={project03}
                alt="Steel Shed Construction"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900">
                  Steel Shed Construction
                </h3>
                <p className="mt-3 text-gray-600 flex-grow">
                  Complete steel shed fabrication and welding for residential,
                  agricultural, and industrial applications with long-lasting
                  performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
     <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Heading */}
          <div className="text-center mb-14">
            <span className="text-red-600 font-semibold uppercase tracking-[3px]">
              Contact Us
            </span>

            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">
              Get in Touch
            </h2>

            <p className="mt-4 max-w-2xl mx-auto text-gray-600">
              Looking for reliable iron and steel fabrication services? Contact us for
              gates, grills, sheds, railings, structural work, and custom metal
              solutions.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Card */}
            <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8">
              <h3 className="text-2xl font-bold mb-8 text-gray-900">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center">
                    <FaMapMarkerAlt className="text-red-600 text-xl" />
                  </div>

                  <div>
                    <h4 className="font-semibold">Address</h4>
                    <p className="text-gray-600">
                      Mansrover, Jaipur Rajasthan
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center">
                    <FaPhoneAlt className="text-red-600 text-lg" />
                  </div>

                  <div>
                    <h4 className="font-semibold">Phone</h4>
                    <a
                      href="tel:+919876543210"
                      className="text-gray-600 hover:text-red-600"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                    <FaWhatsapp className="text-green-600 text-xl" />
                  </div>

                  <div>
                    <h4 className="font-semibold">WhatsApp</h4>
                    <a
                      href="https://wa.me/919876543210"
                      className="text-gray-600 hover:text-green-600"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center">
                    <FaEnvelope className="text-red-600 text-lg" />
                  </div>

                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <a
                      href="mailto:info@classicironworks.com"
                      className="text-gray-600 hover:text-red-600"
                    >
                      info@classicironworks.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8">
              <div>
                <h3 className="text-2xl font-bold">
                  Need Iron & Steel Solutions?
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  Whether it's fabrication, welding, custom gates, railings, or steel
                  structures, our experienced team is ready to help bring your project
                  to life.
                </p>
              </div>

              <div className="mt-6">
               

                <div className="flex gap-4 mt-8">
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-white shadow-2xl shadow-black flex items-center justify-center hover:bg-red-500 hover:text-white transition"
                  >
                    <FaFacebookF />
                  </a>

                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-white shadow-2xl shadow-black flex items-center justify-center hover:bg-red-500 hover:text-white transition"
                  >
                    <FaInstagram />
                  </a>

                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-white shadow-2xl shadow-black flex items-center justify-center hover:bg-red-500 hover:text-white transition"
                  >
                    <FaTwitter />
                  </a>
                </div>

                <p className="mt-8 text-base text-gray-600">
                  Monday – Saturday • 9:00 AM – 7:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
     </section>
    </main>
  )
}

export default Home