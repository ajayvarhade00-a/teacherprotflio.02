import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { facultyProfile } from '../data/facultyData';

const primaryLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/research', label: 'Research' },
  { to: '/publications', label: 'Publications' },
  { to: '/teaching', label: 'Teaching' },
  { to: '/achievements', label: 'Achievements' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-[#E3E6EC]'
          : 'bg-white border-[#E3E6EC]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          to="/"
          className="font-serif text-[22px] font-semibold tracking-[-0.01em] text-[#172B4D] whitespace-nowrap shrink-0 hover:text-[#10203B] transition-colors"
        >
          {facultyProfile.shortName}
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {primaryLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#172B4D] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#C6A15B]'
                    : 'text-[#525C6D] hover:text-[#172B4D]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/contact"
            className="px-4 py-2 text-[13px] font-medium text-white bg-[#172B4D] rounded-md hover:bg-[#10203B] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#172B4D] rounded-md hover:bg-[#F7F8FA] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 bg-white border-t border-[#E3E6EC] overflow-y-auto">
          <nav
            aria-label="Mobile navigation"
            className="max-w-6xl mx-auto px-6 py-8 flex flex-col divide-y divide-[#E3E6EC]"
          >
            {primaryLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `py-4 text-[17px] font-medium transition-colors flex items-center justify-between ${
                    isActive ? 'text-[#172B4D]' : 'text-[#525C6D]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-6 h-[1.5px] bg-[#C6A15B]" aria-hidden="true" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <div className="pt-6">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center px-5 py-3 text-[15px] font-medium text-white bg-[#172B4D] rounded-md hover:bg-[#10203B] transition-colors"
              >
                Contact Office
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
