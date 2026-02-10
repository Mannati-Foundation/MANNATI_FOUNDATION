import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [activePage, setActivePage] = useState('home');

  // Set active page based on current URL
  useEffect(() => {
    const currentPath = window.location.pathname;
    // Extract page identifier from path
    const pathSegments = currentPath.split('/').filter(segment => segment);
    const currentPage = pathSegments[0] || 'home';
    setActivePage(currentPage);
  }, []);

  // Check if current path matches navigation item
  const isActiveRoute = (itemPath, dropdownItems = null) => {
    const currentPath = window.location.pathname;
    
    if (dropdownItems) {
      return dropdownItems.some(item => {
        return currentPath === item.href || currentPath.startsWith(item.href + '/');
      });
    }
    
    if (itemPath === '/') {
      return currentPath === '/';
    }
    
    return currentPath === itemPath || currentPath.startsWith(itemPath + '/');
  };

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setScrolled(scrollTop > 50);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle window resize - close mobile menu on desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }
    
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
    };
  }, [isMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveDropdown(null);
  };

  const handleNavClick = (href) => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
    // Navigate to the href
    if (href) {
      window.location.href = href;
    }
  };

  const handleDropdownToggle = (dropdownName, e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      e.stopPropagation();
      setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
    }
  };

  const handleDropdownItemClick = (href, e) => {
    e.stopPropagation();
    setIsMenuOpen(false);
    setActiveDropdown(null);
    window.location.href = href;
  };

  const navigationItems = [
    {
      name: 'HOME',
      href: '/',
      path: '/'
    },
    {
      name: 'ABOUT US',
      href: '/about',
      path: '/about',
      dropdown: [
        { name: 'Our Vision', href: '/about/vision' },
        { name: 'Mission', href: '/about/mission' },
        { name: 'People Behind', href: '/about/people' },
        { name: 'History', href: '/about/history' },
        { name: 'Legal Registration', href: '/about/legal' }
      ]
    },
    {
      name: 'OUR WORKS',
      href: '/ourwork',
      path: '/ourwork',
      dropdown: [
        { name: 'Civic Issues', href: '/ourwork/civic-issues' },
        { name: 'Education & Literacy', href: '/ourwork/education' },
        { name: 'Environment & Forests', href: '/ourwork/environment' },
        { name: 'Health & Family Welfare', href: '/ourwork/health-family' },
        { name: 'Animal Welfare', href: '/ourwork/animal-welfare' }
      ]
    },
    {
      name: 'CAMPAIGNS',
      href: '/campaigns',
      path: '/campaigns',
      dropdown: [
        { name: 'Save Environment', href: '/campaigns/save-environment' }
      ]
    },
    {
      name: 'GET INVOLVED',
      href: '/getinvolved',
      path: '/getinvolved',
      dropdown: [
        { name: 'Donate', href: '/getinvolved/donate' },
        { name: 'Volunteer', href: '/getinvolved/volunteer' },
        { name: 'Partnership', href: '/getinvolved/partnership' },
        { name: 'Fundraising Campaign', href: '/getinvolved/fundraising' }
      ]
    },
    {
      name: 'CONTACT',
      href: '/contact',
      path: '/contact'
    }
    
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Navbar */}
      <nav className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white backdrop-blur-xl border-b-[3px] border-green-600 shadow-2xl' 
          : 'bg-white backdrop-blur-xl border-b-2 border-green-600 shadow-lg'
      }`}>
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center h-12 xs:h-14 sm:h-16 md:h-18 lg:h-20">
            
            {/* Logo */}
            <a 
              href="/" 
              className="flex items-center text-green-600 hover:text-green-700 transition-all duration-300 hover:scale-105 z-50 py-2"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/');
              }}
            >
              <img 
                src="/Image/Mannati_foundation_logog.png" 
                alt="Mannati Foundation Logo" 
                className="h-10 xs:h-12 sm:h-14 md:h-16 lg:h-20 w-auto mr-2 xs:mr-3 sm:mr-4 object-contain"
              />
              <span className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-wider">Mannati Foundation</span>
            </a>

            {/* Desktop Navigation + Login Button Wrapper */}
            <div className="hidden md:flex items-center gap-2 lg:gap-4">
                {/* Desktop Navigation Links */}
                <ul className="flex items-center space-x-0.5 lg:space-x-1 xl:space-x-2">
                {navigationItems.map((item) => (
                    <li key={item.path} className="relative group">
                    <a
                        href={item.href}
                        className={`relative px-2 lg:px-3 xl:px-4 py-1.5 lg:py-2 xl:py-2.5 rounded-full text-xs lg:text-sm xl:text-sm font-semibold uppercase tracking-wide transition-all duration-300 overflow-hidden whitespace-nowrap block ${
                        isActiveRoute(item.href, item.dropdown)
                            ? 'bg-green-600 text-white transform -translate-y-1 shadow-lg scale-105'
                            : 'text-gray-700 hover:text-green-700 hover:-translate-y-1 hover:shadow-md hover:bg-green-50'
                        }`}
                        onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                        }}
                    >
                        <span className="relative z-10 flex items-center">
                        {item.name}
                        {item.dropdown && (
                            <span className="ml-1 text-xs transform group-hover:rotate-180 transition-transform duration-300">
                            ▼
                            </span>
                        )}
                        </span>
                        
                        {/* Hover gradient effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-100 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 opacity-50" />
                    </a>

                    {/* Desktop Dropdown - FIXED BACKGROUND */}
                    {item.dropdown && (
                        <ul className="absolute top-full left-0 mt-2 w-56 lg:w-64 xl:w-72 bg-white rounded-xl shadow-2xl border border-green-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-40 max-h-80 overflow-y-auto">
                        {item.dropdown.map((dropdownItem, index) => (
                            <li key={index}>
                            <a
                                href={dropdownItem.href}
                                className={`block px-3 lg:px-4 xl:px-6 py-2.5 lg:py-3 text-xs lg:text-sm font-medium transition-all duration-200 hover:translate-x-2 first:rounded-t-xl last:rounded-b-xl ${
                                window.location.pathname === dropdownItem.href
                                    ? 'bg-green-100 text-green-700 font-semibold'
                                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                                }`}
                                onClick={(e) => {
                                e.preventDefault();
                                handleNavClick(dropdownItem.href);
                                }}
                            >
                                {dropdownItem.name}
                            </a>
                            </li>
                        ))}
                        </ul>
                    )}
                    </li>
                ))}
                </ul>

                {/* Desktop Login Button */}
                <a
                    href="/login"
                    onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('/login');
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-1.5 lg:py-2 px-4 lg:px-6 rounded-full text-xs lg:text-sm uppercase tracking-wide transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                    Login
                </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden relative w-8 h-8 xs:w-10 xs:h-10 sm:w-11 sm:h-11 flex flex-col justify-center items-center bg-transparent hover:bg-green-50 rounded-lg transition-all duration-300 z-50 touch-manipulation"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
              aria-expanded={isMenuOpen}
            >
              <span className={`w-4 xs:w-5 sm:w-6 h-0.5 bg-green-600 transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`} />
              <span className={`w-4 xs:w-5 sm:w-6 h-0.5 bg-green-600 transition-all duration-300 mt-1 ${
                isMenuOpen ? 'opacity-0 scale-x-0' : ''
              }`} />
              <span className={`w-4 xs:w-5 sm:w-6 h-0.5 bg-green-600 transition-all duration-300 mt-1 ${
                isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation - FIXED BACKGROUND */}
        <div className={`md:hidden fixed top-12 xs:top-14 sm:top-16 left-0 w-full bg-white border-t-2 border-green-600 shadow-2xl transition-all duration-500 z-40 ${
          isMenuOpen 
            ? 'opacity-100 visible transform translate-y-0' 
            : 'opacity-0 invisible transform -translate-y-4'
        }`}>
          <div className="max-h-[calc(100vh-3rem)] xs:max-h-[calc(100vh-3.5rem)] sm:max-h-[calc(100vh-4rem)] overflow-y-auto py-3 xs:py-4 sm:py-6 px-2 xs:px-3 sm:px-4">
            <ul className="space-y-1.5 xs:space-y-2">
              {navigationItems.map((item) => (
                <li key={item.path} className="w-full max-w-sm mx-auto">
                  <div
                    className={`block w-full px-3 xs:px-4 sm:px-6 py-2.5 xs:py-3 sm:py-4 rounded-xl text-center font-semibold text-xs xs:text-sm uppercase tracking-wide transition-all duration-300 touch-manipulation cursor-pointer ${
                      isActiveRoute(item.href, item.dropdown)
                        ? 'bg-green-600 text-white shadow-lg transform scale-105'
                        : 'text-gray-700 hover:text-green-600 hover:bg-green-50 hover:scale-105 active:scale-95'
                    }`}
                    onClick={(e) => {
                      if (item.dropdown) {
                        if (activeDropdown === item.path) {
                          // If dropdown is already open, navigate to main page
                          handleNavClick(item.href);
                        } else {
                          // Otherwise, toggle dropdown
                          handleDropdownToggle(item.path, e);
                        }
                      } else {
                        handleNavClick(item.href);
                      }
                    }}
                  >
                    <span className="flex items-center justify-center">
                      {item.name}
                      {item.dropdown && (
                        <span className={`ml-1.5 xs:ml-2 text-xs transition-transform duration-300 ${
                          activeDropdown === item.path ? 'rotate-180' : ''
                        }`}>
                          ▼
                        </span>
                      )}
                    </span>
                  </div>

                  {/* Mobile Dropdown - FIXED BACKGROUND */}
                  {item.dropdown && (
                    <ul className={`mt-1.5 xs:mt-2 mx-1 xs:mx-2 sm:mx-4 space-y-0.5 xs:space-y-1 bg-white rounded-lg border border-green-200 shadow-lg overflow-hidden transition-all duration-500 ${
                      activeDropdown === item.path 
                        ? 'max-h-80 opacity-100 py-2 xs:py-3' 
                        : 'max-h-0 opacity-0 py-0'
                    }`}>
                      {item.dropdown.map((dropdownItem, index) => (
                        <li key={index}>
                          <div
                            className={`block px-3 xs:px-4 sm:px-6 py-2 xs:py-2.5 sm:py-3 text-xs xs:text-sm font-medium rounded-lg mx-1 xs:mx-2 transition-all duration-200 hover:translate-x-1 touch-manipulation active:scale-95 cursor-pointer ${
                              window.location.pathname === dropdownItem.href
                                ? 'bg-green-100 text-green-800 font-semibold'
                                : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                            }`}
                            onClick={(e) => handleDropdownItemClick(dropdownItem.href, e)}
                          >
                            {dropdownItem.name}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}

              {/* Mobile Login Button */}
              <li className="w-full max-w-sm mx-auto pt-4 border-t border-gray-200 mt-2">
                <div
                  className="block w-full px-3 xs:px-4 sm:px-6 py-3 xs:py-3.5 sm:py-4 rounded-xl text-center font-bold text-xs xs:text-sm uppercase tracking-wide transition-all duration-300 touch-manipulation cursor-pointer bg-green-600 text-white shadow-md hover:bg-green-700 hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
                  onClick={() => handleNavClick('/login')}
                >
                  Login
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;