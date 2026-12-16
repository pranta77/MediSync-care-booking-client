// import Link from "next/link";
// import { HeartPulse, ArrowUpRight } from "lucide-react";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaXTwitter,
// } from "react-icons/fa6";

// const footerLinks = [
//   {
//     title: "Explore",
//     links: [
//       { name: "Home", href: "/" },
//       { name: "Find Specialists", href: "/doctors" },
//       { name: "Departments", href: "/departments" },
//       { name: "How It Works", href: "/#how-it-works" },
//     ],
//   },
//   {
//     title: "Platform",
//     links: [
//       { name: "AI Health Assistant", href: "/ai-assistant" },
//       { name: "Login", href: "/login" },
//       { name: "Register", href: "/register" },
//     ],
//   },
//   {
//     title: "Support",
//     links: [
//       { name: "Contact Us", href: "/contact" },
//       { name: "About MediSync", href: "/about" },
//       { name: "Privacy Policy", href: "/privacy" },
//       { name: "Terms & Conditions", href: "/terms" },
//     ],
//   },
// ];

// export default function Footer() {
//   return (
//     <footer className="bg-navy text-white">
//       <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
//         <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-5">
//           {/* Brand */}
//           <div className="lg:col-span-2">
//             <Link href="/" className="inline-flex items-center gap-2.5">
//               <span className="flex size-11 items-center justify-center rounded-xl bg-ice text-navy">
//                 <HeartPulse size={25} strokeWidth={2.2} />
//               </span>

//               <span className="text-2xl font-bold tracking-tight">
//                 Medi<span className="text-coral">Sync</span>.
//               </span>
//             </Link>

//             <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
//               Connecting patients with trusted healthcare professionals. Making
//               quality healthcare more accessible, convenient, and connected.
//             </p>

//             <div className="mt-6 flex items-center gap-3">
//               {[
//                 { icon: FaFacebookF, href: "#", label: "Facebook" },
//                 { icon: FaInstagram, href: "#", label: "Instagram" },
//                 { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
//                 { icon: FaXTwitter, href: "#", label: "X" },
//               ].map(({ icon: Icon, href, label }) => (
//                 <a
//                   key={label}
//                   href={href}
//                   aria-label={label}
//                   className="flex size-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 transition-all hover:border-coral hover:bg-coral hover:text-white"
//                 >
//                   <Icon size={18} />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Footer Links */}
//           {footerLinks.map((group) => (
//             <div key={group.title}>
//               <h3 className="mb-5 text-sm font-semibold text-white">
//                 {group.title}
//               </h3>

//               <ul className="space-y-4">
//                 {group.links.map((link) => (
//                   <li key={link.name}>
//                     <Link
//                       href={link.href}
//                       className="text-sm text-slate-300 transition-colors hover:text-coral"
//                     >
//                       {link.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>

//         {/* Disclaimer */}
//         <div className="border-b border-white/10 py-7">
//           <p className="text-xs leading-6 text-slate-400">
//             <span className="font-semibold text-ice">Medical Disclaimer:</span>{" "}
//             MediSync provides a platform for connecting patients with healthcare
//             professionals. Information provided through the platform, including
//             AI-generated responses, is for general informational purposes only
//             and is not a substitute for professional medical advice, diagnosis,
//             or treatment. Always consult a qualified healthcare professional
//             regarding medical concerns. In an emergency, contact your local
//             emergency services.
//           </p>
//         </div>

//         {/* Copyright */}
//         <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
//           <p className="text-xs text-slate-400">
//             © {new Date().getFullYear()} MediSync. All rights reserved.
//           </p>

//           <Link
//             href="/"
//             className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-coral"
//           >
//             Healthcare, connected.
//             <ArrowUpRight size={14} />
//           </Link>
//         </div>
//       </div>
//     </footer>
//   );
// }
