"use client";

import React, { useState } from "react";
import InquiryModal from "@/components/InquiryModal";
import { CheckIcon, AwardIcon, UsersIcon, GlobeIcon } from "lucide-react";

const About = () => {
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  const milestones = [
    {
      year: "1985",
      title: "Company Founded",
      description: "Havit Technologies was established in New Jersey, USA",
    },
    {
      year: "1996",
      title: "Global Expansion",
      description: "Expanded operations to international markets",
    },
    {
      year: "2004",
      title: "NVIDIA Partnership",
      description: "Became an authorized NVIDIA partner",
    },
    {
      year: "2023",
      title: "Innovation Leader",
      description:
        "Leading provider of PC components and professional solutions",
    },
  ];
  const stats = [
    {
      value: "35+",
      label: "Years of Excellence",
      icon: AwardIcon,
    },
    {
      value: "50+",
      label: "Countries Served",
      icon: GlobeIcon,
    },
    {
      value: "1000+",
      label: "Team Members",
      icon: UsersIcon,
    },
    {
      value: "10M+",
      label: "Products Sold",
      icon: CheckIcon,
    },
  ];
  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Breadcrumb /> */}
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-6">
                About Havit Technologies
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                For over 35 years, Havit has been rigorously dedicated to
                developing innovative memory, graphics cards, and professional
                solutions. We remain committed to manufacturing high-quality
                products while maintaining competitive prices.
              </p>
            </div>
          </div>
        </section>
        {/* Stats Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-sm text-center"
                >
                  <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-gray-800 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Timeline Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Our Journey
            </h2>
            <div className="max-w-4xl mx-auto">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="relative pl-8 pb-8 border-l-2 border-blue-600 last:border-0"
                >
                  <div className="absolute left-[-9px] top-0 w-4 h-4 bg-blue-600 rounded-full" />
                  <div className="mb-1 text-blue-600 font-bold">
                    {milestone.year}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-600">{milestone.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Mission Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                To provide innovative, high-quality technology solutions that
                enhance the computing and gaming experience for consumers and
                professionals worldwide, while maintaining our commitment to
                excellence, reliability, and customer satisfaction.
              </p>
              <button
                className="bg-blue-600 text-white px-8 py-3 rounded-sm hover:bg-blue-700 transition-colors"
                onClick={() => setShowQuoteModal(true)}
              >
                Join Our Team
              </button>
            </div>
          </div>
        </section>
      </main>
      <InquiryModal
        isOpen={showQuoteModal}
        onClose={() => setShowQuoteModal(false)}
        title="Join Our Team"
        product={{
          name: "Join Our Team",
          brand: "HAVIT",
          category: "",
          imageUrl: "", // optional
          supports: "", // optional
        }}
      />
    </div>
  );
};
export default About;
