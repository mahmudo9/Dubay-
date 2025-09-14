// components/ContactUs.tsx

const ContactUs = () => {
  return (
    <section
      className="w-[90%] mx-auto bg-cover bg-center text-center py-24 px-4 my-[100px]"
      style={{
        backgroundImage: "url('/contactUs.png')", // Заменить на актуальный путь
        backgroundColor: '#FCD54C',
        backgroundBlendMode: 'multiply',
      }}
    >
      <p className="text-sm font-semibold mb-2 text-black">Do you have any questions?</p>
      <h2 className="text-[64px] md:text-[80px] font-bold text-black mb-8">Contact us</h2>

      <form className="flex justify-center max-w-xl mx-auto">
        <input
          type="email"
          placeholder="Enter your mail"
          className="w-full px-6 py-4 rounded-l-md focus:outline-none text-black placeholder-gray-500 bg-white"
        />
        <button
          type="submit"
          className="bg-[#1e1e1e] text-white px-8 py-4 rounded-r-md hover:bg-black transition"
        >
          Send
        </button>
      </form>
    </section>
  );
};

export default ContactUs;
