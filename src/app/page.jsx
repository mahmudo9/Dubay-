import ContactUs from "@/components/contactUs";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#272727] m-0 p-0">
      {/* Hero Section */}
      <section
        className="m-0 py-[220px] bg-cover bg-bottom"
        style={{ backgroundImage: "url(/main.png)" }}
      >
        <div className="w-[90%] max-w-6xl mx-auto text-white">
          <p className="text-sm md:text-base font-normal">Lorem ipsum</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
            Welcome home <b className="text-[#FCD54C]">to</b> luxury
          </h1>
          <p className="text-lg md:text-xl font-semibold mt-4">Book a consultation</p>
        </div>
      </section>

      {/* Latest Projects */}
      <section className="w-[90%] max-w-6xl mx-auto pb-16">
        <div className="flex flex-col md:flex-row justify-between items-center py-20 text-white">
          <p className="text-3xl md:text-4xl font-bold mb-6 md:mb-0">Latest projects</p>
          <div className="flex gap-6 text-sm md:text-base">
            <p className="text-[#FCD54C] cursor-pointer">All</p>
            <p className="cursor-pointer hover:text-[#FCD54C]">Building</p>
            <p className="cursor-pointer hover:text-[#FCD54C]">Interior</p>
            <p className="cursor-pointer hover:text-[#FCD54C]">View all projects</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-6">
          {[...Array(4)].map((_, idx) => (
            <div
              key={idx}
              className="relative w-full sm:w-[48%] md:w-[23%] h-[472px] bg-center bg-cover rounded-md"
              style={{ backgroundImage: "url(/vilias.png)" }}
            >
              <p className="absolute bottom-4 left-4 text-white text-2xl font-bold">Villas</p>
            </div>
          ))}
        </div>
      </section>

      {/* Expertise Section */}
      <section className="max-w-3xl mx-auto px-4 text-white pb-16">
        <p className="text-[#FCD54C] text-lg font-semibold">Our expertise</p>
        <h3 className="text-4xl md:text-5xl font-bold my-5">
          "The best apartment in Dubai" we will find your dream
        </h3>
        <p className="text-base md:text-lg leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          nibh massa, euismod ut libero id, blandit posuere augue. Morbi porta
          volutpat diam egestas ultrices. Phasellus tempus fringilla neque, nec
          viverra orci tristique vel. In efficitur vehicula magna, varius
          pellentesque nisl vehicula vel. Aenean vel sem ac elit commodo finibus
          in nec massa. Nulla facilisi. Nulla vestibulum venenatis sollicitudin.
          Etiam auctor mollis justo eu tincidunt. Aliquam varius varius tortor.
          Cras id venenatis sem. Quisque ut risus ex. Sed et tempor massa.
          Praesent ac eros hendrerit, congue justo ac, molestie urna. Fusce nec
          neque vitae dolor dapibus elementum. Maecenas nec orci quis sem
          condimentum dapibus varius a lorem. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>
      </section>

      {/* Video Section */}
      <div className="w-full max-w-screen-xl mx-auto px-4 pb-16">
        <Image src="/video.png" alt="Video" width={1920} height={300} />
      </div>

      {/* Quote Section */}
      <section className="w-[90%] max-w-4xl mx-auto border border-[#FCD54C] p-10 text-white mb-20">
        <p className="text-xl font-normal">
          “Don’t limit yourself. Many people limit themselves to what they
          think they can do. You can go as far as your mind lets you. What you
          believe, remember, you can achieve.”{" "}
          <b className="text-[#FCD54C]">— Mary Kay Ash</b>
        </p>
      </section>

        {/* Contact Us */}
        <ContactUs />
      {/* Testimonials */}
      <section className="flex flex-wrap justify-center gap-8 w-[90%] max-w-7xl mx-auto pb-24">
        {[...Array(2)].map((_, idx) => (
          <div
            key={idx}
            className="bg-[#1e1e1e] border border-[#FCD54C] rounded-md p-6 relative max-w-md text-white flex-1"
          >
            <div className="absolute top-4 right-4 text-[#FCD54C] text-6xl font-bold leading-none">
              &rdquo;
            </div>

            <div className="absolute -top-10 left-6">
              <div className="w-20 h-20 rounded-full overflow-hidden border border-white">
                <Image src="/paul.png" alt="Paul" width={112} height={112} />
              </div>
            </div>

            <div className="mt-12">
              <p className="text-2xl font-bold">Paul</p>
              <p className="text-gray-400 text-base">
                Owner in <span className="text-[#FCD54C]">Paul.com</span>
              </p>
              <p className="text-sm text-gray-400 mt-4 leading-relaxed">
                Projects for many large domestic and foreign corporations,
                enterprises in many fields such as finance, banking, F&amp;B,
                education, communication.
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* FAQ Section */}
      <section className="text-white px-6 py-12 max-w-3xl mx-auto space-y-6">
        <h2 className="text-4xl font-bold">FAQ</h2>
        <p className="text-sm text-gray-400 border-b border-gray-600 pb-4">
          The largest and oldest Quotations Page on the Web with about 30
          categories
        </p>

        {/* FAQ Items */}
        <div className="border-b border-gray-600 pb-6">
          <h3 className="text-sm text-gray-400 leading-relaxed mt-4">
            Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis.
            Pellentesque augue elit, rutrum sit amet commodo vel, porta quis
            purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet
            purus, at amet pellentesque neque est id tortor. In egestas, erat a
            dapibus dapibus, nisi augue ornare lorem, nec pretium ligula purus
            nec tellus.
          </h3>
        </div>

        {[
          "A huge collection of inspirational quotes, thoughts of greatest minds in history",
          "Quotations from the great works of literature",
          "Read quotes and sayings from famous people in history",
          "Collected quotes from Albert Einstein",
        ].map((text, i) => (
          <div key={i} className="border-b border-gray-600 pb-4 cursor-pointer">
            <p className="text-sm text-white">{text}</p>
          </div>
        ))}
      </section>

    </div>
  );
}
