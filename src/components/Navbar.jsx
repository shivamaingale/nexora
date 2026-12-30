import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { NexoraLogo } from './NexoraLogo';
import { ServiceIcon } from './ServiceIcon';
import { SERVICES } from '../data/services';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { type: 'dropdown', label: 'Services', to: '/services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/insights', label: 'Insights' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const location = useLocation();

  const isServicesActive = location.pathname.startsWith('/services');

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  // Sticky elevation transition
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Outside click and Escape key handling for desktop dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (servicesOpen) {
          setServicesOpen(false);
          triggerRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [servicesOpen, mobileOpen]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleMouseEnter = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 160);
  };

  const handleDropdownBlur = (event) => {
    if (!dropdownRef.current?.contains(event.relatedTarget)) {
      setServicesOpen(false);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-surface-border bg-white/95 shadow-sm backdrop-blur-md'
          : 'border-surface-border/70 bg-white'
      }`}
    >
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* LEFT: NEXORA Logo */}
        <Link
          to="/"
          className="inline-flex shrink-0 items-center rounded-md py-1"
          aria-label="NEXORA Technologies — Home"
        >
          <NexoraLogo variant="light" className="h-8 sm:h-9" />
        </Link>

        {/* CENTER: Desktop Primary Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex lg:items-center">
          <ul className="flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((item) => {
              if (item.type === 'dropdown') {
                return (
                  <li
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onBlur={handleDropdownBlur}
                  >
                    <button
                      ref={triggerRef}
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="desktop-services-menu"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        isServicesActive
                          ? 'nav-link-active text-navy'
                          : 'text-ink hover:text-navy'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180 text-accent-text' : 'text-muted'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {servicesOpen && (
                      <div
                        id="desktop-services-menu"
                        className="absolute left-1/2 top-full z-50 mt-2 w-[560px] -translate-x-1/2 rounded-xl border border-surface-border bg-white p-4 shadow-xl shadow-navy/10"
                      >
                        <div className="mb-3 flex items-center justify-between border-b border-surface-border pb-2.5">
                          <span className="text-xs font-semibold tracking-wider text-muted uppercase">
                            Core Capabilities
                          </span>
                          <Link
                            to="/services"
                            onClick={() => setServicesOpen(false)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:text-navy"
                          >
                            View all services
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                        <ul className="grid grid-cols-2 gap-1.5">
                          {SERVICES.map((service) => (
                            <li key={service.id}>
                              <NavLink
                                to={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className={({ isActive }) =>
                                  `group flex items-start gap-3 rounded-lg p-2.5 transition-colors ${
                                    isActive
                                      ? 'bg-surface text-navy'
                                      : 'hover:bg-surface/80'
                                  }`
                                }
                              >
                                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-navy transition-colors group-hover:bg-accent group-hover:text-navy">
                                  <ServiceIcon name={service.icon} className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block font-heading text-sm font-semibold text-navy">
                                    {service.title}
                                  </span>
                                  <span className="mt-0.5 block line-clamp-1 text-xs text-muted">
                                    {service.summary}
                                  </span>
                                </span>
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `inline-flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'nav-link-active text-navy'
                          : 'text-ink hover:text-navy'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* RIGHT: Get a Quote CTA + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/get-a-quote"
            className="hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-accent-hover"
          >
            Get a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-surface-border bg-white text-navy transition-colors hover:bg-surface lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-x-0 top-[76px] bottom-0 z-50 overflow-y-auto border-t border-surface-border bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-lg px-4 py-6 sm:px-6">
            <ul className="space-y-1">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center rounded-lg px-4 text-base font-medium transition-colors ${
                      isActive ? 'bg-surface font-semibold text-navy border-l-4 border-accent' : 'text-ink hover:bg-surface/60'
                    }`
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center rounded-lg px-4 text-base font-medium transition-colors ${
                      isActive ? 'bg-surface font-semibold text-navy border-l-4 border-accent' : 'text-ink hover:bg-surface/60'
                    }`
                  }
                >
                  About
                </NavLink>
              </li>

              {/* Mobile Services Disclosure */}
              <li>
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services-submenu"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className={`flex min-h-[48px] w-full items-center justify-between rounded-lg px-4 text-base font-medium transition-colors cursor-pointer ${
                    isServicesActive ? 'bg-surface font-semibold text-navy' : 'text-ink hover:bg-surface/60'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-5 w-5 text-muted transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-180 text-accent-text' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileServicesOpen && (
                  <ul
                    id="mobile-services-submenu"
                    className="mt-1 space-y-1 border-l-2 border-surface-border pl-4 ml-4"
                  >
                    <li>
                      <NavLink
                        to="/services"
                        end
                        className={({ isActive }) =>
                          `flex min-h-[44px] items-center rounded-md px-3 text-sm font-semibold ${
                            isActive ? 'text-accent-text' : 'text-navy hover:bg-surface/60'
                          }`
                        }
                      >
                        All Services Overview
                      </NavLink>
                    </li>
                    {SERVICES.map((service) => (
                      <li key={service.id}>
                        <NavLink
                          to={`/services/${service.slug}`}
                          className={({ isActive }) =>
                            `flex min-h-[44px] items-center gap-2.5 rounded-md px-3 text-sm ${
                              isActive
                                ? 'bg-surface font-semibold text-navy'
                                : 'text-ink hover:bg-surface/60'
                            }`
                          }
                        >
                          <ServiceIcon name={service.icon} className="h-4 w-4 text-accent-text" />
                          <span>{service.title}</span>
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <NavLink
                  to="/portfolio"
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center rounded-lg px-4 text-base font-medium transition-colors ${
                      isActive ? 'bg-surface font-semibold text-navy border-l-4 border-accent' : 'text-ink hover:bg-surface/60'
                    }`
                  }
                >
                  Portfolio
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/insights"
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center rounded-lg px-4 text-base font-medium transition-colors ${
                      isActive ? 'bg-surface font-semibold text-navy border-l-4 border-accent' : 'text-ink hover:bg-surface/60'
                    }`
                  }
                >
                  Insights
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/careers"
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center rounded-lg px-4 text-base font-medium transition-colors ${
                      isActive ? 'bg-surface font-semibold text-navy border-l-4 border-accent' : 'text-ink hover:bg-surface/60'
                    }`
                  }
                >
                  Careers
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center rounded-lg px-4 text-base font-medium transition-colors ${
                      isActive ? 'bg-surface font-semibold text-navy border-l-4 border-accent' : 'text-ink hover:bg-surface/60'
                    }`
                  }
                >
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/faq"
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center rounded-lg px-4 text-base font-medium transition-colors ${
                      isActive ? 'bg-surface font-semibold text-navy border-l-4 border-accent' : 'text-ink hover:bg-surface/60'
                    }`
                  }
                >
                  FAQ
                </NavLink>
              </li>
            </ul>

            <div className="mt-6 border-t border-surface-border pt-6">
              <Link
                to="/get-a-quote"
                className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-accent px-5 py-3 text-base font-semibold text-navy transition-colors hover:bg-accent-hover"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
