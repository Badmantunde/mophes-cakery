"use client";

import { useState } from "react";
import { Send, Phone, MapPin, Clock, CheckCircle, Mail } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { buildWhatsAppLink, WHATSAPP_DISPLAY, CONTACT_EMAIL } from "@/lib/utils";

export default function ContactPage() {
  const [eventType, setEventType] = useState("Birthday");
  const [flavor, setFlavor] = useState("Velvet Pistachio Rose");
  const [size, setSize] = useState('8" Serves 14-16');
  const [eventDate, setEventDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const customOrderText = `Custom Order Request:
- Event: ${eventType}
- Flavor Choice: ${flavor}
- Size/Tier: ${size}
- Date: ${eventDate || "TBD"}
- Notes: ${notes || "None"}`;

  const generatedWhatsappLink = buildWhatsAppLink(
    `${eventType} Cake (${flavor})`,
    size,
    customOrderText
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Automatically redirect to WhatsApp after short delay
    setTimeout(() => {
      window.open(generatedWhatsappLink, "_blank");
    }, 600);
  };

  const faqs = [
    {
      q: "How far in advance should I place my order?",
      a: "We recommend placing custom cake orders 5–7 days in advance. For daily pastries and signature cakes, 24–48 hours notice is sufficient.",
    },
    {
      q: "Do you offer delivery or pickup only?",
      a: "We offer both! You can pick up from our Lagos studio kitchen or select doorstep delivery across Lagos.",
    },
    {
      q: "Can I request custom dietary accommodations?",
      a: "Yes! We offer gluten-friendly chocolate gateau, nut-free bakes, and low-sugar options upon request.",
    },
  ];

  return (
    <div className="pt-28 pb-20 bg-[#F5F0D8] bg-grain min-h-screen">
      {/* Page Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center border-b border-[#241712]/15">
        <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
          DIRECT ORDER & CUSTOM INQUIRIES
        </span>
        <h1 className="font-bebas text-6xl sm:text-8xl lg:text-9xl tracking-tight text-[#241712] mt-1">
          LET&apos;S BAKE TOGETHER
        </h1>
        <p className="font-jakarta text-sm sm:text-base text-[#241712]/75 max-w-xl mx-auto mt-4 leading-relaxed">
          Submit your order inquiry below or connect with Mophe directly on WhatsApp to reserve your celebration date.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT: Custom Order Inquiry Form (Cols 1-7) */}
        <div className="lg:col-span-7 bg-[#FFF9E8] rounded-xl md:rounded-3xl p-5 sm:p-12 border border-[#241712]/10 shadow-xl">
          <span className="font-jakarta text-xs uppercase tracking-widest text-[#94191D] font-semibold">
            STEP-BY-STEP BUILDER
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-[#241712] mt-1">
            CUSTOM ORDER FORM
          </h2>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {/* Event Type */}
            <div>
              <label className="block font-jakarta text-xs uppercase tracking-widest text-[#241712] font-semibold mb-2">
                EVENT TYPE
              </label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-[#F5F0D8] border border-[#241712]/15 font-jakarta text-sm text-[#241712] focus:outline-none focus:border-[#94191D]"
              >
                <option value="Birthday Celebration">Birthday Celebration</option>
                <option value="Wedding & Tiered Cake">Wedding & Tiered Cake</option>
                <option value="Bridal / Baby Shower">Bridal / Baby Shower</option>
                <option value="Corporate / Event Box">Corporate / Event Box</option>
                <option value="Just Because Treat">Just Because Treat</option>
              </select>
            </div>

            {/* Preferred Flavor */}
            <div>
              <label className="block font-jakarta text-xs uppercase tracking-widest text-[#241712] font-semibold mb-2">
                PREFERRED FLAVOR PROFILE
              </label>
              <select
                value={flavor}
                onChange={(e) => setFlavor(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-[#F5F0D8] border border-[#241712]/15 font-jakarta text-sm text-[#241712] focus:outline-none focus:border-[#94191D]"
              >
                <option value="Velvet Pistachio Rose">Velvet Pistachio Rose</option>
                <option value="70% Truffle Dark Chocolate">70% Truffle Dark Chocolate</option>
                <option value="Earl Grey & Honeyed Fig">Earl Grey & Honeyed Fig</option>
                <option value="Burnt Basque Cheesecake">Burnt Basque Cheesecake</option>
                <option value="Vanilla Chiffon Berry Crown">Vanilla Chiffon Berry Crown</option>
                <option value="Custom Flavor Request">Custom Flavor Request</option>
              </select>
            </div>

            {/* Portion / Size */}
            <div>
              <label className="block font-jakarta text-xs uppercase tracking-widest text-[#241712] font-semibold mb-2">
                SIZE / PORTION COUNT
              </label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-[#F5F0D8] border border-[#241712]/15 font-jakarta text-sm text-[#241712] focus:outline-none focus:border-[#94191D]"
              >
                <option value='6" Serves 8-10'>6&quot; Serves 8–10</option>
                <option value='8" Serves 14-16'>8&quot; Serves 14–16</option>
                <option value='10" Serves 22-26'>10&quot; Serves 22–26</option>
                <option value="2-Tier Celebration Serves 40+">2-Tier Celebration Serves 40+</option>
              </select>
            </div>

            {/* Preferred Date */}
            <div>
              <label className="block font-jakarta text-xs uppercase tracking-widest text-[#241712] font-semibold mb-2">
                EVENT / PICKUP DATE
              </label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-[#F5F0D8] border border-[#241712]/15 font-jakarta text-sm text-[#241712] focus:outline-none focus:border-[#94191D]"
              />
            </div>

            {/* Custom Notes */}
            <div>
              <label className="block font-jakarta text-xs uppercase tracking-widest text-[#241712] font-semibold mb-2">
                SPECIAL INSTRUCTIONS & DESIGN IDEAS
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention any custom inscription, allergy needs, or color palette ideas..."
                className="w-full px-4 py-3.5 rounded-xl bg-[#F5F0D8] border border-[#241712]/15 font-jakarta text-sm text-[#241712] focus:outline-none focus:border-[#94191D]"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#94191D] text-[#FFF9E8] py-4 rounded-full font-bebas text-2xl tracking-wider hover:bg-[#241712] transition-colors shadow-md"
            >
              <Send className="w-5 h-5" />
              <span>LAUNCH ORDER IN WHATSAPP</span>
            </button>

            {submitted && (
              <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center gap-2 font-jakarta text-xs">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Redirecting to WhatsApp with your pre-filled inquiry...</span>
              </div>
            )}
          </form>
        </div>

        {/* RIGHT: Contact Cards, Hours & FAQs (Cols 8-12) */}
        <div className="lg:col-span-5 space-y-8">
          {/* Quick Contact Box */}
          <div className="bg-[#241712] text-[#FFF9E8] rounded-xl md:rounded-3xl p-6 sm:p-8 border border-[#FFF9E8]/10 shadow-xl space-y-6">
            <span className="block font-jakarta text-xs uppercase tracking-widest text-[#C9652C] font-semibold">
              DIRECT CHANNELS
            </span>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-[#94191D] text-[#FFF9E8]">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bebas text-xl">WHATSAPP / PHONE</span>
                <p className="font-jakarta text-xs text-[#DCCDB3]">{WHATSAPP_DISPLAY}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-[#94191D] text-[#FFF9E8]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bebas text-xl">EMAIL</span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-jakarta text-xs text-[#DCCDB3] hover:text-[#FFF9E8] transition-colors block"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-[#94191D] text-[#FFF9E8]">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bebas text-xl">INSTAGRAM DM</span>
                <p className="font-jakarta text-xs text-[#DCCDB3]">@MOPHESCAKERY</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-[#94191D] text-[#FFF9E8]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bebas text-xl">STUDIO KITCHEN</span>
                <p className="font-jakarta text-xs text-[#DCCDB3]">Lagos</p>
              </div>
            </div>
          </div>

          {/* Pickup Hours */}
          <div className="bg-[#FFF9E8] rounded-xl md:rounded-3xl p-6 sm:p-8 border border-[#241712]/10 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-[#94191D]" />
              <h3 className="font-bebas text-3xl text-[#241712]">PICKUP HOURS</h3>
            </div>
            <div className="space-y-2 font-jakarta text-xs text-[#241712]/80">
              <div className="flex justify-between pb-2 border-b border-[#241712]/10">
                <span>Tuesday – Saturday</span>
                <span className="font-semibold text-[#94191D]">8:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-[#241712]/10">
                <span>Sunday</span>
                <span className="font-semibold text-[#94191D]">10:00 AM – 4:00 PM</span>
              </div>
              <div className="flex justify-between pt-1">
                <span>Monday</span>
                <span className="font-semibold text-[#241712]/40">CLOSED FOR BAKE PREP</span>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-[#F5F0D8] rounded-xl md:rounded-3xl p-6 sm:p-8 border border-[#241712]/15 shadow-sm space-y-4">
            <h3 className="font-bebas text-3xl text-[#241712]">FREQUENT QUESTIONS</h3>
            {faqs.map((f, i) => (
              <div key={i} className="pt-3 border-t border-[#241712]/10">
                <h4 className="font-bebas text-lg text-[#94191D]">{f.q}</h4>
                <p className="font-jakarta text-xs text-[#241712]/75 mt-1 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
