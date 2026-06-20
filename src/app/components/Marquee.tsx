const items = [
  'Hypnotherapy',
  'Reiki Healing',
  'Face Reading',
  'Spiritual Healing',
  'Guided Meditation',
  'Breath Work',
  'Energy Healing',
  'Emotional Healing',
];

export function Marquee() {
  // Content rendered twice for a seamless -50% translate loop
  const strip = (ariaHidden: boolean) => (
    <div aria-hidden={ariaHidden} className="flex items-center shrink-0">
      {items.map((item) => (
        <span key={item} className="flex items-center shrink-0">
          <span className="font-serif text-lg sm:text-xl text-[#F5EDE8]/90 tracking-wide whitespace-nowrap px-6 sm:px-10">
            {item}
          </span>
          <span className="text-[#C4897A] text-base select-none">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#1A3A38] via-[#2D6B68] to-[#1A3A38] py-5 marquee-group">
      <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#1A3A38] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#1A3A38] to-transparent z-10 pointer-events-none" />
      <div className="flex w-max animate-marquee">
        {strip(false)}
        {strip(true)}
      </div>
    </section>
  );
}
