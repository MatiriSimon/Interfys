import { WhatsAppIcon } from "./SocialIcons";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/254725673734"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Interface on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-900/25 transition-all hover:scale-105 hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 sm:bottom-7 sm:right-7 sm:size-16"
    >
      <WhatsAppIcon className="size-7 sm:size-8" />
    </a>
  );
}
