import ContactUs from "@/components/contactUs";
import GallerySection from "@/components/galerySection";
import ServiceTable from "@/components/Table";
import Image from "next/image";
import React from "react";

const Services = () => {
  return (
    <div className="bg-[#272727] text-white pb-[50px]">
      {/* Hero Section */}
      <div className="relative w-[95%] max-w-[1200px] mx-auto h-screen sm:h-[60vh] xs:h-[50vh]">
        <div
          className="absolute inset-0 bg-cover bg-bottom"
          style={{ backgroundImage: "url(/servisbg.png)" }}
        ></div>

        <div className="relative z-10 h-full flex flex-col justify-end items-start px-10 pb-20 sm:px-6 xs:px-4">
          <p className="text-[20px] font-[400] sm:text-[16px] xs:text-[14px]">Rent</p>
          <h2 className="text-[60px] font-[700] leading-tight sm:text-[40px] xs:text-[28px]">
            Furnished Apartments <br />
            <span className="text-[#FCD54C]">in Dubai</span>
          </h2>
        </div>
      </div>

      {/* Breadcrumb and Text */}
      <div className="text-[#929292] py-[50px] px-6 max-w-[900px] mx-auto sm:px-4 xs:px-3">
        <p className="text-white text-[14px] font-[400] mb-6">
          Main{" > "}Services{" > "}Rent{" > "}
          <b className="text-[#929292]">Furnished Apartments in Dubai</b>
        </p>
        <p className="mx-auto mb-6 text-[16px] leading-relaxed sm:text-[14px] xs:text-[13px] max-w-[650px]">
          This response is important for our ability to learn from mistakes, but
          it also gives rise to self-criticism, because it is part of the
          threat-protection system. In other words, what keeps us safe can go
          too far, and keep us too safe. In fact it can trigger self-censoring.{" "}
          <br />
          One touch of a red-hot stove is usually all we need to avoid that kind
          of discomfort in the future. The same is true as we experience the
          emotional sensation of stress from our first instances of social
          rejection or ridicule. We quickly learn to fear and thus automatically
          avoid potentially stressful situations of all kinds, including the
          most common of all:{" "}
        </p>
        <p className="mx-auto mb-6 text-[16px] leading-relaxed sm:text-[14px] xs:text-[13px] max-w-[650px]">
          threat-protection system. In other words, what keeps us safe can go
          too far, and keep us too safe. In fact it can trigger self-censoring.
          One touch of a red-hot stove is usually all we need to avoid that kind
          of discomfort in the future. The same is true as we experience the
          emotional sensation of stress from our first instances of social
          rejection or ridicule. We quickly learn to fear and thus automatically
          avoid potentially stressful situations of all kinds, including the
          most common of all:
        </p>
      </div>

      {/* Image Section */}
      <div className="w-full max-w-[1110px] mx-auto px-4 sm:px-6 xs:px-3">
        <Image src="/foto.png" width={1110} height={702} alt="Furnished Apartments" className="rounded-md" />
      </div>

      {/* Methods Section */}
      <div className="w-full max-w-[700px] mx-auto py-[50px] px-6 sm:px-4 xs:px-3">
        <h3 className="text-[25px] font-[700] text-white mb-[20px] sm:text-[20px] xs:text-[18px]">
          Methods for Everyone
        </h3>
        <p className="text-[#929292] text-[16px] leading-relaxed sm:text-[14px] xs:text-[13px]">
          Everything along the way, to and from, fascinated her: every pebble,
          ant, stick, leaf, blade of grass, and crack in the sidewalk was
          something to be picked up, looked at, tasted, smelled, and shaken.
          Everything was interesting to her. She knew nothing. I knew
          everything…been there, done that. She was in the moment, I was in the
          past. She was mindful. <br />
          <br /> I was mindless. One touch of a red-hot stove is
          usually all we need to avoid that kind of discomfort in the future.
          The same is true as we experience the emotional sensation of stress
          from our first instances of social rejection or ridicule. We quickly
          learn to fear and thus automatically avoid potentially stressful
          situations of all kinds, including the most common of all: making
          mistakes.
        </p>
      </div>

      <GallerySection/>
      {/* Contact Us */}
      <ContactUs />
<ServiceTable/>
    </div>
  );
};

export default Services;
