import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

export function LegalPageLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}) {
  return (
    <div className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-b from-white via-[#F5EDE8] to-white">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-40 left-20 w-64 h-64 rounded-full bg-gradient-to-br from-[#7DB5B2]/30 to-transparent blur-3xl" />
        <div className="absolute bottom-40 right-20 w-80 h-80 rounded-full bg-gradient-to-br from-[#C4897A]/30 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-[#C4897A]/30 mb-4">
            <Sparkles className="w-4 h-4 text-[#C4897A]" />
            <span className="text-sm text-[#2D6B68]">HealwithDrFaryal</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-3">{title}</h1>
          <p className="text-sm text-[#1A3A38]/60">Last updated: {lastUpdated}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-3xl shadow-lg border border-[#C4897A]/10 p-8 sm:p-12 space-y-6 text-[#1A3A38]/75 leading-relaxed [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-[#2D6B68] [&_h2]:pt-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_strong]:text-[#1A3A38] [&_a]:text-[#2D6B68] [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-[#7DB5B2]"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
