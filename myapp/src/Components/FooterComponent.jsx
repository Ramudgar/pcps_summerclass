

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Top */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Brand */}
          <h2 className="text-xl font-semibold text-white">
            YourBrand
          </h2>

          {/* Links */}
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition">Home</a>
            <a href="#" className="hover:text-white transition">About</a>
            <a href="#" className="hover:text-white transition">Services</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 text-lg">
            <a href="#" className="hover:text-white transition">
              <i className="ri-facebook-fill"></i>
            </a>
            <a href="#" className="hover:text-white transition">
              <i className="ri-instagram-line"></i>
            </a>
            <a href="#" className="hover:text-white transition">
              <i className="ri-linkedin-fill"></i>
            </a>
            <a href="#" className="hover:text-white transition">
              <i className="ri-twitter-x-fill"></i>
            </a>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-gray-800 pt-4 text-center text-sm">
          © {new Date().getFullYear()} YourBrand. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;