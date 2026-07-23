"use client";
import { Mail, Phone, MessageCircle, ExternalLink, Clock } from "lucide-react";
import { useTheme } from "../ThemeProvider/ThemeProvider";
import TiltCard from "../TiltCard/TiltCard";

const contactData = [
  {
    id: 1,
    title: "Email",
    value: "ishakibul98@gmail.com",
    link: "mailto:ishakibul98@gmail.com?subject=Contact%20Query&body=Hello%20Shakil,",
    icon: <Mail className="w-6 h-6 text-blue-500" />,
    bg: "bg-blue-500/10",
    glow: "59,130,246",
  },
  {
    id: 2,
    title: "Phone",
    value: "+880 1889138530",
    link: "tel:+8801889138530",
    icon: <Phone className="w-6 h-6 text-green-500" />,
    bg: "bg-green-500/10",
    glow: "34,197,94",
  },
  {
    id: 3,
    title: "WhatsApp",
    value: "Message me on WhatsApp",
    link: "https://wa.me/8801617897307",
    icon: <MessageCircle className="w-6 h-6 text-emerald-500" />,
    bg: "bg-emerald-500/10",
    glow: "16,185,129",
  },
];

const ContactInfo = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`py-16 md:py-24 px-4 md:px-6 transition-colors duration-300 ${
        isDark ? "bg-black" : "bg-white"
      }`}
      id="contact"
    >
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/20 bg-green-500/5 text-green-500 text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for new projects
        </div>

        <h2 className={`text-3xl md:text-4xl font-bold mb-4 bg-linear-to-r bg-clip-text text-transparent ${
          isDark ? "from-white to-zinc-500" : "from-zinc-900 to-zinc-500"
        }`}>
          Let&apos;s Work Together
        </h2>
        <p className={`mb-6 max-w-lg mx-auto text-sm md:text-base ${
          isDark ? "text-zinc-400" : "text-zinc-500"
        }`}>
          Have a project in mind or looking for a dedicated developer? I&apos;d
          love to hear from you. Let&apos;s build something amazing.
        </p>

        <div className={`flex items-center justify-center gap-2 text-xs mb-12 ${
          isDark ? "text-zinc-500" : "text-zinc-400"
        }`}>
          <Clock className="w-3.5 h-3.5" />
          Typically responds within 24 hours
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {contactData.map((item) => (
            <TiltCard key={item.id} glowColor={item.glow}>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-2 flex flex-col items-center shadow-2xl block ${
                  isDark
                    ? "border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900/50"
                    : "border-zinc-200 bg-zinc-50 hover:bg-white hover:shadow-xl"
                }`}
              >
                <div
                  className={`p-4 rounded-2xl ${item.bg} mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  {item.icon}
                </div>

                <h3 className={`text-lg font-bold mb-2 ${
                  isDark ? "text-white" : "text-zinc-900"
                }`}>
                  {item.title}
                </h3>

                <p className={`text-sm mb-6 text-center break-all ${
                  isDark ? "text-zinc-400" : "text-zinc-500"
                }`}>
                  {item.value}
                </p>

                <span className="flex items-center gap-2 text-xs font-bold text-blue-500 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  Connect Now <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
