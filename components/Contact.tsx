"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Instagram, MapPin } from "lucide-react";

const contacts = [
  {
    icon: <Mail className="h-5 w-5 text-purple-400" />,
    title: "Email",
    value: "mithra@example.com",
  },
  {
    icon: <Linkedin className="h-5 w-5 text-blue-400" />,
    title: "LinkedIn",
    value: "Connect with me",
  },
  {
    icon: <Instagram className="h-5 w-5 text-pink-400" />,
    title: "Instagram",
    value: "Follow me",
  },
  {
    icon: <MapPin className="h-5 w-5 text-green-400" />,
    title: "Location",
    value: "Erode, Tamil Nadu, India",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute right-1/4 top-1/4 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm tracking-widest text-purple-400 mb-2">
            GET IN TOUCH
          </p>

          <h2 className="text-5xl font-bold mb-10 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Contact Me
          </h2>

          <div className="space-y-5">
            {contacts.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="group relative p-[1px] rounded-xl"
              >
                {/* Hover gradient border */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-purple-500 to-blue-500 transition" />

                <div className="relative flex items-center gap-4 rounded-xl p-5 bg-white/5 backdrop-blur-xl border border-white/10 hover:shadow-[0_0_35px_rgba(168,85,247,0.5)] transition">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-black/40">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">{item.title}</p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT SIDE FORM — FIXED */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Gradient BORDER only */}
          <div className="rounded-2xl p-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500">
            
            {/* Inner glass MUST fully cover border */}
            <div className="rounded-2xl bg-black/75 backdrop-blur-xl p-8">
              <h3 className="text-xl mb-6 text-blue-400">
                Send me a message
              </h3>

              <input
                placeholder="Your Name"
                className="w-full mb-4 p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:ring-1 focus:ring-purple-500/40"
              />
              <input
                placeholder="Your Email"
                className="w-full mb-4 p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:ring-1 focus:ring-purple-500/40"
              />
              <textarea
                rows={4}
                placeholder="Your Message"
                className="w-full mb-6 p-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:ring-1 focus:ring-purple-500/40"
              />

              <button className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.8)] transition">
                Send Message
              </button>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
