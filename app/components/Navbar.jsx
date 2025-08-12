"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed w-full z-10">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center py-3">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          MyPortfolio
        </Link>
        <div className="space-x-6">
          <Link href="#about" className="hover:text-blue-600">About</Link>
          <Link href="#projects" className="hover:text-blue-600">Projects</Link>
          <Link href="#contact" className="hover:text-blue-600">Contact</Link>
        </div>
      </div>
    </nav>
  );
}




// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { Menu, X } from "lucide-react";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   const links = [
//     { name: "Home", path: "/" },
//     { name: "About", path: "/about" },
//     { name: "Projects", path: "/projects" },
//     { name: "Contact", path: "/contact" },
//   ];

//   return (
//     <nav className="bg-white shadow-md fixed w-full top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
//         {/* Logo */}
//         <Link href="/" className="text-2xl font-bold text-blue-600">
//           MyPortfolio
//         </Link>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex space-x-6">
//           {links.map((link) => (
//             <Link
//               key={link.name}
//               href={link.path}
//               className="text-gray-700 hover:text-blue-600 transition"
//             >
//               {link.name}
//             </Link>
//           ))}
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           {isOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </div>

//       {/* Mobile Menu Dropdown */}
//       {isOpen && (
//         <div className="md:hidden bg-white shadow-md px-4 py-3 space-y-2">
//           {links.map((link) => (
//             <Link
//               key={link.name}
//               href={link.path}
//               className="block text-gray-700 hover:text-blue-600 transition"
//               onClick={() => setIsOpen(false)}
//             >
//               {link.name}
//             </Link>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// }
