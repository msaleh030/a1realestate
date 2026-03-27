import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/255742694998?text=Hello%20A1%20Real%20Estate%2C%20I%20am%20interested%20in%20a%20property."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-4 py-3 rounded-full shadow-2xl transition-all duration-200 hover:scale-105 hover:shadow-green-400/30 group"
    >
      <MessageCircle size={22} />
      <span className="hidden sm:inline text-sm">WhatsApp Us</span>
    </a>
  );
}
