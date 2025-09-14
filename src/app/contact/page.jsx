import React from 'react'

const Contact = () => {
  return (
   <div className="bg-[#1e1e1e] text-gray-300 min-h-screen p-6 md:p-12 max-w-full mx-auto">
      <h2 className="text-white text-2xl font-semibold mb-8">Contact</h2>

      <div className="relative w-full h-96 mb-12">
        {/* Карта */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.601130857518!2d55.26967331501289!3d25.2048495839111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f4342f76a4fd7%3A0xc1b3a23dbfdd4f7f!2sDubai%2C%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1694642811400!5m2!1sen!2s"
          className="w-full h-full rounded-md"
          allowFullScreen=""
          loading="lazy"
          title="Dubai Location"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        {/* Контактная информация поверх карты */}
        <div className="absolute top-6 left-6 bg-[#272727] p-6 w-72 rounded-md shadow-lg text-white">
          <h3 className="text-yellow-400 font-semibold mb-3">Dubai, UAE</h3>
          <p className="text-sm mb-3">
            296 King St, 5th Floor, Almas Tower Building, Dubai, VE 2000, UAE
          </p>
          <p className="text-lg font-bold mb-3">+99 (0) 344 956 4050</p>
          <p className="text-sm mb-1">Email: <a href="mailto:info@yourhro.com" className="underline hover:text-yellow-400">info@yourhro.com</a></p>
          <p className="text-sm mb-1">Follow us:</p>
          <p className="text-sm mb-3">Week Hours: Monday - Friday - 08:00 - 17:30</p>
        </div>
      </div>

      {/* Форма обратной связи */}
      <div className="max-w-4xl">
        <h4 className="text-yellow-400 font-semibold mb-2">Be in touch</h4>
        <p className="mb-6">with us</p>
        <form className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Name"
              className="bg-[#272727] border border-gray-600 text-gray-300 rounded px-4 py-2 w-full md:w-1/2 focus:outline-none focus:border-yellow-400"
            />
            <input
              type="email"
              placeholder="Email *"
              required
              className="bg-[#272727] border border-gray-600 text-gray-300 rounded px-4 py-2 w-full md:w-1/2 focus:outline-none focus:border-yellow-400"
            />
          </div>
          <input
            type="text"
            placeholder="Subject"
            className="bg-[#272727] border border-gray-600 text-gray-300 rounded px-4 py-2 focus:outline-none focus:border-yellow-400"
          />
          <textarea
            rows="5"
            placeholder="Message *"
            required
            className="bg-[#272727] border border-gray-600 text-gray-300 rounded px-4 py-2 resize-none focus:outline-none focus:border-yellow-400"
          ></textarea>
          <button
            type="submit"
            className="bg-yellow-400 text-[#1e1e1e] font-semibold py-2 rounded w-32 hover:bg-yellow-500 transition"
          >
            SUBMIT
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact
