import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  return (
    <nav className="bg-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src="/logo.png" 
              alt="Galáticos FC" 
              className="h-12 w-auto"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <span 
              className="text-white text-xl font-bold ml-2 hidden"
              style={{ display: 'none' }}
            >
              Galáticos FC
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === '/'
                  ? 'text-[#F47A20] bg-gray-700'
                  : 'text-gray-100 hover:text-[#F47A20] hover:bg-gray-700'
              }`}
            >
              Elenco
            </Link>
            <Link
              to="/links"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                location.pathname === '/links'
                  ? 'text-[#F47A20] bg-gray-700'
                  : 'text-gray-100 hover:text-[#F47A20] hover:bg-gray-700'
              }`}
            >
              Links
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;