import logo from "../assets/images/logo.svg";
import facebookIcon from "../assets/images/icon-facebook.svg";
import twitterIcon from "../assets/images/icon-twitter.svg";
import pinterestIcon from "../assets/images/icon-pinterest.svg";
import instagramIcon from "../assets/images/icon-instagram.svg";

function Footer() {
  return (
    <footer className="bg-black text-white">

      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row items-center md:items-start justify-between text-center md:text-left gap-6">

          <img
            src={logo}
            alt="Loopstudios Logo"
          />

          <ul className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm text-gray-300">

            <li>
              <a href="#">About</a>
            </li>

            <li>
              <a href="#">Careers</a>
            </li>

            <li>
              <a href="#">Events</a>
            </li>

            <li>
              <a href="#">Products</a>
            </li>

            <li>
              <a href="#">Support</a>
            </li>

          </ul>

        </div>


        <div className="flex flex-col md:flex-row items-center justify-between mt-10 gap-6">

          <p className="text-gray-400 text-sm order-2 md:order-1">
            © 2026 Loopstudios. All rights reserved.
          </p>

          <div className="flex gap-6 order-1 md:order-2">

            <a href="#">
              <img src={facebookIcon} alt="Facebook" className="w-5 h-5" />
            </a>

            <a href="#">
              <img src={twitterIcon} alt="Twitter" className="w-5 h-5" />
            </a>

            <a href="#">
              <img src={pinterestIcon} alt="Pinterest" className="w-5 h-5" />
            </a>

            <a href="#">
              <img src={instagramIcon} alt="Instagram" className="w-5 h-5" />
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;