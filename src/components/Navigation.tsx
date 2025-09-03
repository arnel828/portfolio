import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ["About", "Services", "Projects", "Technology", "Process", "Pricing", "Blog", "Contact"];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-foreground">

              <a
              href={`#hero`}>
                <svg
  version="1.0"
  xmlns="http://www.w3.org/2000/svg"
  width="120pt"
  height="35pt"
  viewBox="0 0 300.000000 87.000000"
  preserveAspectRatio="xMidYMid meet"
  style={{ display: "block" }}
>
  <g
    transform="translate(0.000000,87.000000) scale(0.100000,-0.100000)"
    fill="white"
    stroke="none"
  >
    <path d="M716 764 c-44 -33 -58 -54 -36 -54 13 0 100 62 100 71 0 21 -22 15
-64 -17z"/>
    <path d="M150 781 c0 -12 80 -71 97 -71 24 0 13 16 -31 48 -45 32 -66 40 -66
23z"/>
    <path d="M392 767 c-86 -32 -143 -112 -143 -202 0 -55 13 -89 62 -161 15 -22
31 -53 35 -68 3 -15 11 -25 18 -23 19 7 6 50 -39 120 -23 37 -46 83 -49 102
-9 46 8 107 41 145 107 128 315 66 331 -99 4 -50 -8 -82 -68 -178 -30 -48 -40
-98 -18 -91 7 3 15 15 18 29 4 13 23 49 42 79 81 126 74 217 -21 303 -59 53
-137 70 -209 44z"/>
    <path d="M387 688 c-54 -32 -102 -138 -62 -138 8 0 15 9 15 20 0 52 42 97 103
109 15 3 28 11 28 16 -1 19 -46 15 -84 -7z"/>
    <path d="M80 565 c0 -13 11 -15 63 -13 34 2 62 8 62 13 0 6 -28 11 -62 13 -52
2 -63 0 -63 -13z"/>
    <path d="M720 565 c0 -12 13 -15 66 -15 48 0 65 3 62 13 -3 7 -28 13 -66 15
-51 2 -62 0 -62 -13z"/>
    <path d="M1099 488 c-23 -40 -55 -94 -70 -121 -16 -26 -29 -49 -29 -51 0 -2
21 -3 46 -2 l47 2 43 75 c24 41 45 74 48 74 5 0 76 -113 76 -121 0 -2 -6 -4
-14 -4 -8 0 -25 19 -39 43 -20 33 -27 38 -32 25 -4 -9 3 -32 17 -54 22 -34 29
-38 71 -39 40 -2 45 0 38 14 -5 9 -33 57 -63 108 l-54 91 -54 -94 c-30 -52
-60 -94 -67 -94 -7 0 -13 3 -13 6 0 3 26 49 58 102 70 118 67 112 48 112 -8 0
-34 -32 -57 -72z"/>
    <path d="M1359 556 c0 -3 -1 -22 -1 -42 l-1 -36 99 0 c62 0 100 4 102 11 2 7
-26 11 -87 11 -75 0 -91 3 -91 15 0 24 188 17 204 -8 8 -12 8 -22 0 -35 -9
-14 -29 -17 -120 -20 l-109 -3 1 -67 2 -67 38 0 c35 0 39 3 42 28 5 38 50 38
74 0 13 -22 24 -27 62 -29 25 -1 46 0 46 2 0 17 -54 84 -66 84 -15 0 -15 -2 0
-25 20 -30 20 -35 1 -35 -8 0 -21 14 -30 30 -14 27 -20 30 -65 30 -49 0 -50
-1 -50 -30 0 -20 -5 -30 -15 -30 -11 0 -15 11 -15 40 l0 40 94 0 c79 0 97 3
120 21 31 24 34 57 7 90 -18 22 -28 24 -130 27 -61 2 -111 1 -112 -2z"/>
    <path d="M1670 437 l0 -122 40 -1 40 -1 0 42 c0 26 -6 48 -15 55 -13 11 -15 7
-15 -29 0 -30 -4 -41 -15 -41 -12 0 -15 17 -15 95 0 92 1 95 23 95 16 0 43
-24 92 -82 l70 -81 3 81 c4 115 22 104 22 -13 0 -87 -2 -95 -19 -95 -12 0 -46
32 -87 80 -37 44 -69 80 -71 80 -1 0 -3 -8 -3 -17 0 -10 29 -52 64 -93 60 -70
67 -75 105 -76 l41 0 0 123 0 123 -40 0 -39 0 -3 -60 -3 -60 -49 60 c-45 54
-53 60 -88 60 l-38 0 0 -123z"/>
    <path d="M1980 438 l0 -123 130 0 130 0 0 43 0 42 -105 0 c-87 0 -105 -3 -105
-15 0 -12 17 -15 90 -15 73 0 90 -3 90 -15 0 -12 -18 -15 -105 -15 l-105 0 0
95 0 95 105 0 c87 0 105 -3 105 -15 0 -12 -17 -15 -90 -15 l-90 0 0 -40 0 -40
80 0 c64 0 80 3 80 15 0 12 -14 15 -65 15 -54 0 -65 3 -65 16 0 15 11 16 90
12 l90 -5 0 43 0 44 -130 0 -130 0 0 -122z"/>
    <path d="M2290 465 l0 -95 121 0 c92 0 120 -3 117 -12 -3 -9 -39 -14 -121 -16
-84 -2 -117 -6 -117 -15 0 -9 34 -12 130 -12 l130 0 0 43 0 43 -117 -2 -118
-1 -3 66 c-2 54 0 66 13 66 12 0 15 -12 15 -55 0 -42 3 -55 15 -55 12 0 15 14
15 70 l0 70 -40 0 -40 0 0 -95z"/>
    <path d="M2600 438 l0 -123 40 -1 c45 -2 50 12 25 56 l-14 25 -1 -28 c0 -16
-5 -27 -11 -25 -6 2 -10 7 -10 11 1 4 1 45 1 92 0 77 2 85 19 85 13 0 32 -23
62 -75 23 -41 45 -75 49 -75 4 0 26 34 49 75 35 60 48 75 67 75 24 0 24 -2 24
-95 0 -78 -3 -95 -15 -95 -12 0 -15 16 -15 83 l0 82 -48 -82 c-26 -46 -54 -83
-62 -83 -8 0 -36 37 -62 83 -34 59 -48 75 -48 58 0 -13 18 -57 41 -97 36 -66
44 -74 70 -74 24 0 32 7 53 48 l25 47 1 -45 0 -45 40 0 40 0 0 123 0 123 -42
-3 c-40 -3 -43 -5 -79 -71 l-36 -69 -40 69 c-37 66 -40 68 -81 71 l-42 3 0
-123z"/>
    <path d="M193 387 c-39 -29 -55 -57 -34 -57 16 0 101 71 96 81 -9 14 -16 11
-62 -24z"/>
    <path d="M666 411 c-9 -14 93 -86 105 -74 7 7 -6 22 -39 47 -54 39 -58 41 -66
27z"/>
    <path d="M352 258 c3 -8 25 -11 66 -9 34 1 62 0 62 -3 0 -3 -27 -13 -60 -22
-57 -16 -79 -29 -67 -40 8 -9 221 63 225 75 3 8 -34 11 -113 11 -85 0 -116 -3
-113 -12z"/>
    <path d="M458 171 c-66 -21 -108 -41 -108 -49 0 -19 63 -42 117 -42 56 0 123
34 105 52 -8 8 -15 8 -26 -1 -23 -19 -78 -31 -113 -25 -18 3 -33 9 -33 13 0 3
41 19 90 34 82 25 104 38 83 50 -5 2 -56 -12 -115 -32z"/>
  </g>
</svg>
              </a>

            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-muted-foreground hover:text-foreground smooth-transition text-sm font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <a
              href="#get-template" 
              className="text-muted-foreground hover:text-foreground smooth-transition text-sm font-medium">
              Get Template
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-foreground"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 card-gradient rounded-lg mt-2">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block px-3 py-2 text-muted-foreground hover:text-foreground smooth-transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="px-3 pt-2">
                <Button variant="outline" className="w-full bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground smooth-transition">
                  Get Template
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;