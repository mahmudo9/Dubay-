// components/Footer.tsx

const Footer = () => {
  return (
    <footer className="bg-[#1e1e1e] text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-4">YourBrand</h2>
          <p className="text-sm text-gray-400">
            High-end solutions for luxury architecture, design, and real estate development.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4 text-[#FCD54C]">Navigation</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Projects</a></li>
            <li><a href="#" className="hover:text-white">Services</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4 text-[#FCD54C]">Social</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white">Instagram</a></li>
            <li><a href="#" className="hover:text-white">LinkedIn</a></li>
            <li><a href="#" className="hover:text-white">YouTube</a></li>
            <li><a href="#" className="hover:text-white">Twitter</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4 text-[#FCD54C]">Contact</h3>
          <p className="text-sm text-gray-300 mb-2">info@yourbrand.com</p>
          <p className="text-sm text-gray-300">+1 234 567 890</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} YourBrand. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
