import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export function FloatingActions() {
  const waUrl = `https://wa.me/91${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href={SITE.phoneTel}
        className="flex items-center justify-center w-12 h-12 bg-midnight text-saffron-light shadow-xl border border-saffron/30 hover:bg-midnight-light transition-all hover:scale-105"
        aria-label="Call hotel"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 bg-[#25D366] text-white shadow-xl hover:scale-105 transition-all"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}
