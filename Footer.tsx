{/* footer */}
import Link from "next/link";

const Footer = () => {
  return (
      <footer className="bg-cyan-500 dark:bg-cyan-800 text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Tagline / Mission */}
          <div>
            <h3 className="text-xl font-semibold mb-2">අArt Events</h3>
            <p className="text-sm">
              Adventure in Art
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              <li><Link href="/" className="hover:underline">HOME</Link></li>
              <li><Link href="/about" className="hover:underline">ABOUT US</Link></li>
              <li><Link href="/gallery" className="hover:underline">GALLERY</Link></li>
              <li><Link href="/contact" className="hover:underline">CONTACT</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Contact Us</h4>
            <p className="text-sm">Email: artevent@gmail.com</p>
            <p className="text-sm">Phone: +94 71 182 9882</p>
            <p className="text-sm">No 100, Galusiriuyanna ,Kithulampitiya, Galle, Sri Lanka</p>
          </div>

          {/* Social Media */}
            <div>
              <h4 className="text-lg font-semibold mb-2">Follow Us</h4>
              <div className="flex space-x-4 mt-2 text-2xl">
                <a href="https://www.facebook.com/profile.php?id=100063563927716" aria-label="Facebook" className="hover:text-blue-600">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://www.instagram.com/asanga_prasad?igsh=dmx6MnAya2NjbmRk" aria-label="Instagram" className="hover:text-pink-500">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>


        </div>

        {/* Copyright */}
        <div className="text-center text-sm py-4 border-t border-gray-200 dark:border-gray-700">
          © {new Date().getFullYear()} @අArt Events. All rights reserved.
        </div>
      
    </footer>
  );
};

export default Footer; 