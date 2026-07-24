import { FaFacebook, FaTelegram, FaInstagram, FaGithub } from "react-icons/fa";
import { socialLinks } from "../data";

const iconMap = {
  facebook: FaFacebook,
  telegram: FaTelegram,
  instagram: FaInstagram,
  github: FaGithub,
};

export default function Footer() {
  return (
    <footer className="mt-16 bg-black/70 py-6 text-center text-white">
      <div className="mx-auto w-[90%] max-w-6xl">
        <p>&copy; {new Date().getFullYear()} Habtamu Teamr, All rights reserved.</p>
        <div className="mt-3 flex justify-center gap-4">
          {socialLinks.map((social) => {
            const Icon = iconMap[social.icon];
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-xl transition-colors duration-300 hover:text-accent"
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
