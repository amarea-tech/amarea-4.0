import { motion } from "framer-motion";
import { teamMembers } from "@/data/teamData";
import petalSaffronLilac from "@/assets/petal-saffron-lilac.png";
import flowerSaffronLilac from "@/assets/flower-saffron-lilac.png";
import leafSage from "@/assets/leaf-sage.png";

const botanicals = [
  { src: petalSaffronLilac, side: "left", top: "8%", size: 64, rotation: -18, delay: 0, duration: 22, opacity: 0.35 },
  { src: petalSaffronLilac, side: "right", top: "18%", size: 54, rotation: 22, delay: 1.2, duration: 26, opacity: 0.3 },
  { src: petalSaffronLilac, side: "left", top: "76%", size: 58, rotation: 14, delay: 0.6, duration: 24, opacity: 0.32 },
  { src: flowerSaffronLilac, side: "right", top: "48%", size: 82, rotation: 10, delay: 0.4, duration: 28, opacity: 0.28 },
  { src: flowerSaffronLilac, side: "left", top: "40%", size: 62, rotation: -8, delay: 1.6, duration: 30, opacity: 0.26 },
  { src: flowerSaffronLilac, side: "right", top: "86%", size: 70, rotation: 6, delay: 2, duration: 26, opacity: 0.28 },
  { src: leafSage, side: "left", top: "22%", size: 56, rotation: -12, delay: 1.1, duration: 26, opacity: 0.4 },
  { src: leafSage, side: "right", top: "66%", size: 50, rotation: -22, delay: 0.9, duration: 28, opacity: 0.36 },
];

const TeamSection = () => {
  return (
    <section id="team" className="py-24 md:py-32 bg-muted relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0">
        {botanicals.map((p, i) => (
          <motion.img
            key={i}
            src={p.src}
            alt=""
            aria-hidden="true"
            draggable={false}
            loading="lazy"
            decoding="async"
            className="absolute select-none"
            style={{
              [p.side]: "1.5rem",
              top: p.top,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
            }}
            initial={{ y: 0, rotate: p.rotation }}
            animate={{ y: [0, -10, 0, 8, 0], rotate: [p.rotation, p.rotation + 4, p.rotation - 2, p.rotation] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-6">
              Il nostro team
            </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-card-foreground">
             Esperti al servizio dell'<span className="heading-emphasis">innovazione</span>
          </h2>
           <p className="font-body text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
             Un team di ricercatori impegnati nello sviluppo di formulazioni cosmetiche naturali ed ecosostenibili
           </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="flex flex-col items-center text-center bg-background rounded-3xl p-5 md:p-6 shadow-card border border-border h-full"
            >
              <div className="relative">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}, Amarea Cosmetics`}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover mb-4"
                  loading="lazy"
                />
                <img
                  src={flowerSaffronLilac}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="absolute -bottom-1 -right-1 w-7 h-7 md:w-9 md:h-9 select-none pointer-events-none"
                />
              </div>
              <h3 className="font-display text-base md:text-lg font-semibold text-foreground">{member.name}</h3>
              <p className="font-body text-xs md:text-sm text-primary font-medium tracking-wide mt-1">{member.role}</p>
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="font-body text-xs text-primary hover:underline font-semibold break-all mt-2"
                >
                  {member.email}
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
