import { personalInfo } from "@/data/personal";

export function Footer() {
  return (
    <footer className="w-full bg-[#0d0d0d] text-gray-400 py-8 px-6 md:px-16 lg:px-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <a
          href="#hero"
          className="text-lg font-black tracking-tighter italic uppercase text-white flex items-center"
        >
          <span className="text-[#dc2626]">A</span>
          <span>DITYA.</span>
        </a>

        <p className="text-center text-gray-500">
          © {new Date().getFullYear()} {personalInfo.name}. Full-Stack Developer •{" "}
          {personalInfo.location}
        </p>

        <div className="flex items-center gap-5 uppercase font-bold tracking-wider text-[11px]">
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
