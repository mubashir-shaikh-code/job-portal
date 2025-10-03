import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  //   Initialize user directly from localStorage
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Jobs", path: "/jobs" },
    { label: "Companies", path: "/companies" },
    { label: "Post Job", path: "/post-job" },
    { label: "Contact", path: "/contact" },
  ];

  const underlineVariants = {
    initial: { width: 0 },
    hover: { width: "100%" },
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  useEffect(() => {
    //   Listen to storage + custom "userChange" event
    const handleUserChange = () => {
      const updatedUser = localStorage.getItem("user");
      setUser(updatedUser ? JSON.parse(updatedUser) : null);
    };

    window.addEventListener("storage", handleUserChange);
    window.addEventListener("userChange", handleUserChange);

    return () => {
      window.removeEventListener("storage", handleUserChange);
      window.removeEventListener("userChange", handleUserChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/"); // Redirect to homepage after logout
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 w-full z-50 backdrop-blur-md bg-gradient-to-r from-blue-900/90 to-blue-500/90 text-white shadow-md"
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-wide">
            JobPortal
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 items-center">
            {navItems.map(({ label, path }) => (
              <motion.div
                key={label}
                className="relative flex flex-col items-center"
                initial="initial"
                whileHover="hover"
              >
                <Link
                  to={path}
                  className={`text-lg ${
                    location.pathname === path
                      ? "font-semibold text-yellow-300"
                      : "text-white"
                  }`}
                >
                  {label}
                </Link>
                <motion.div
                  className="h-[2px] bg-white mt-1"
                  variants={underlineVariants}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}

            {/*   Auth Section */}
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-yellow-300 font-semibold">
                  Hello {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-500 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <motion.div whileHover={{ scale: 1.05 }}>
                <Link
                  to="/Login"
                  className={`px-4 py-2 rounded-lg transition ${
                    location.pathname === "/Login"
                      ? "bg-yellow-300 text-indigo-900 font-semibold"
                      : "bg-white text-indigo-800 hover:bg-gray-100"
                  }`}
                >
                  Signin/Register
                </Link>
              </motion.div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={toggleMobileMenu} className="text-white text-2xl">
              {isMobileMenuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-blue-900/95 px-4 py-4 space-y-4"
          >
            {navItems.map(({ label, path }) => (
              <Link
                key={label}
                to={path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block text-lg ${
                  location.pathname === path
                    ? "font-semibold text-yellow-300"
                    : "text-white"
                }`}
              >
                {label}
              </Link>
            ))}

            {/*   Mobile Auth Section */}
            {user ? (
              <>
                <span className="block text-yellow-300 font-semibold text-center">
                  Hello {user.name}
                </span>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full bg-red-600 text-white px-4 py-2 rounded-lg text-center hover:bg-red-500 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/Login"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-2 rounded-lg text-center transition ${
                  location.pathname === "/Login"
                    ? "bg-yellow-300 text-indigo-900 font-semibold"
                    : "bg-white text-indigo-800 hover:bg-gray-100"
                }`}
              >
                Signin/Register
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
