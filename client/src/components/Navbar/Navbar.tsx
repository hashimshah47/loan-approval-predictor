import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { useUserStore } from "../../store/store";


const Navbar = () => {

    const setUser = useUserStore((state)=>state.setUser);
  const username = useUserStore((state) => state.username)
  const setAuthenticated = useUserStore((state) => state.setAuthenticated)
  
  const [ currentUser, setCurrentUser ] = useState<null | string>("he")
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    setUser("");
    navigate("/");
    setAuthenticated(false);
  };

  return (
    <nav className="bg-[#5757c2] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-wide">
            Aplap
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/dashboard" className="hover:underline">
              Dashboard
            </Link>
            {/* <Link to="/loan" className="hover:underline">
              Apply Loan
            </Link>
            <Link to="/status" className="hover:underline">
              Loan Status
            </Link> */}
            {username ? (
              <div className="relative">
                <button
                  className="flex items-center justify-center bg-blue-950 rounded-full"
                  onClick={() => setProfileOpen((prev) => !prev)}
                >
                  {username.split(" ").map((n)=>n[0]).join(" ")}
                  {/* <img
                    src={
                      currentUser ||
                      `https://ui-avatars.com/api/?name=${currentUser}`
                    }
                    alt="profile"
                    className="w-8 h-8 rounded-full object-cover border-2 border-white"
                  /> */}
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg z-50">
                    {/* <Link
                      to="/profile"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Profile
                    </Link> */}
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/"
                className="px-4 py-1 rounded bg-white text-blue-700 hover:bg-gray-200 transition"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden space-y-4 pb-4">
            <Link to="/dashboard" className="block hover:underline">
              Dashboard
            </Link>
            <Link to="/loan" className="block hover:underline">
              Apply Loan
            </Link>
            <Link to="/status" className="block hover:underline">
              Loan Status
            </Link>

            {currentUser ? (
              <div className="space-y-2">
                <Link to="/profile" className="block hover:underline">
                  Profile
                </Link>
                <button
                  onClick={logout}
                  className="w-full text-left hover:underline"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/"
                className="inline-block px-4 py-1 rounded bg-white text-blue-700 hover:bg-gray-200 transition"
              >
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
