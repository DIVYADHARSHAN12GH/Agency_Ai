import { Link } from "react-router-dom";
import ThemeToggleBtn from "./ThemeToggleBtn";
import assets from "../assets/assets";

const Navbar = ({ theme, setTheme }) => {
  return (
    <header className="fixed top-0 w-full bg-white dark:bg-black shadow z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link to="/">
          <img
            src={theme === "dark" ? assets.logo_dark : assets.logo}
            className="w-36"
            alt="logo"
          />
        </Link>

        <div className="hidden sm:flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/ourwork">Our Work</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <ThemeToggleBtn theme={theme} setTheme={setTheme} />
      </nav>
    </header>
  );
};

export default Navbar;
