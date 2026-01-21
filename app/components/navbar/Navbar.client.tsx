"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  GraduationCap,
  Stethoscope,
  Globe,
  BookOpen,
  Info,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useModal } from "../../context/ModalContext";

/* ---------------- TYPES ---------------- */

export type NavbarData = {
  exams: { name: string; slug: string }[];
  universities: { name: string; slug: string }[];
  countries: {
    STUDY_ABROAD: string[];
    MBBS: string[];
  };
};

type Props = {
  nav: NavbarData;
};

type DropdownItem = {
  name: string;
  href?: string;
  icon?: React.ReactNode;
  detail?: string;
};

type MegaMenu = {
  categories: ("MBBS Abroad" | "Study Abroad")[];
  countries: {
    "MBBS Abroad": string[];
    "Study Abroad": string[];
  };
};

type NavItem = {
  title: string;
  dropdown?: DropdownItem[];
  megaMenu?: MegaMenu;
};

/* ---------------- COMPONENT ---------------- */

const Navbar = ({ nav }: Props) => {
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCountryCategory, setActiveCountryCategory] =
    useState<"MBBS Abroad" | "Study Abroad">("Study Abroad");

  const { openModal } = useModal();

  const getCountrySlug = (country: string) =>
    country.toLowerCase().replace(/\s+/g, "-");

  /* ---------------- DYNAMIC NAV ITEMS ---------------- */

  const navItems: NavItem[] = [
    {
      title: "Scopes & Avenues",
      dropdown: [
        {
          name: "Study Abroad",
          icon: <Globe size={18} />,
          href: "/study-abroad",
        },
        {
          name: "MBBS Abroad",
          icon: <Stethoscope size={18} />,
          href: "/mbbs-abroad",
        },
      ],
    },

    {
      title: "Exams",
      dropdown: nav.exams.map((exam) => ({
        name: exam.name,
        href: `/exam/${exam.slug}`,
      })),
    },

    {
      title: "Country",
      megaMenu: {
        categories: ["MBBS Abroad", "Study Abroad"],
        countries: {
          "Study Abroad": nav.countries.STUDY_ABROAD,
          "MBBS Abroad": nav.countries.MBBS,
        },
      },
    },

    {
      title: "University",
      dropdown: nav.universities.map((uni) => ({
        name: uni.name,
        href: `/college/${uni.slug}`,
      })),
    },

    {
      title: "Resources",
      dropdown: [
        { name: "Blogs", icon: <BookOpen size={18} />, href: "/blog" },
        { name: "About Us", icon: <Info size={18} />, href: "/about" },
      ],
    },
  ];

  /* ---------------- JSX ---------------- */

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b z-50 px-7 py-4 shadow-sm">
      <div className="flex items-center justify-between h-16">
        {/* LOGO */}
        <Link href="/">
          <Image src="/logo.png" alt="Logo" width={120} height={40} />
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex gap-6">
          {navItems.map((item, idx) => (
            <div
              key={idx}
              className="relative"
              onMouseEnter={() => setActiveDropdown(idx)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-blue-600">
                {item.title}
                <ChevronDown size={14} />
              </button>

              {activeDropdown === idx && (
                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white shadow-xl rounded-xl border
                    ${item.megaMenu ? "w-[800px]" : "w-72"}`}
                >
                  {/* NORMAL DROPDOWN */}
                  {!item.megaMenu &&
                    item.dropdown?.map((sub, i) => (
                      <Link
                        key={i}
                        href={sub.href || "#"}
                        className="block px-5 py-3 hover:bg-blue-50"
                      >
                        <div className="flex flex-col">
                          <span className="font-semibold text-gray-800">
                            {sub.name}
                          </span>
                          {sub.detail && (
                            <span className="text-sm font-bold text-blue-600">
                              {sub.detail}
                            </span>
                          )}
                        </div>
                      </Link>
                    ))}

                  {/* COUNTRY MEGA MENU */}
                  {item.megaMenu && (
                    <div className="flex">
                      <div className="w-1/4 bg-blue-50 border-r">
                        {item.megaMenu.categories.map((cat) => (
                          <div
                            key={cat}
                            onMouseEnter={() =>
                              setActiveCountryCategory(cat)
                            }
                            className={`px-6 py-4 cursor-pointer font-semibold flex items-center gap-3
                              ${
                                activeCountryCategory === cat
                                  ? "bg-blue-100 text-blue-600 border-r-4 border-blue-600"
                                  : "hover:bg-blue-100"
                              }`}
                          >
                            {cat === "MBBS Abroad" ? (
                              <Stethoscope size={18} />
                            ) : (
                              <GraduationCap size={18} />
                            )}
                            {cat}
                          </div>
                        ))}
                      </div>

                      <div className="w-3/4 p-8">
                        <h3 className="text-center font-bold mb-6 text-blue-900">
                          {activeCountryCategory} Countries
                        </h3>

                        <div className="grid grid-cols-3 gap-4">
                          {item.megaMenu.countries[
                            activeCountryCategory
                          ].map((country) => (
                            <Link
                              key={country}
                              href={`/countries/${getCountrySlug(country)}`}
                              className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50"
                            >
                              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center font-bold">
                                {country[0]}
                              </div>
                              <span>{country}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={openModal}
          className="hidden lg:block bg-[#000080] text-white px-6 py-2 rounded-lg font-semibold"
        >
          Enquire Now
        </button>

        {/* MOBILE ICON */}
        <button
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
