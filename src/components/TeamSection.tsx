import { motion } from "framer-motion";
import { teamMembers } from "@/data/teamData";

const TeamSection = () => {
  return (
    <section id="team" className="pt-5 pb-6 md:py-9 bg-muted relative overflow-hidden">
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

        <div className="flex flex-col gap-4 md:gap-5 max-w-2xl mx-auto">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="flex flex-row items-center gap-5 md:gap-8 text-left bg-background rounded-2xl p-5 md:p-6 shadow-card border border-border w-full"
            >
              <img
                src={member.image}
                alt={`${member.name} — ${member.role}, Amarea Cosmetics`}
                className="w-20 h-20 md:w-28 md:h-28 rounded-full object-cover shrink-0"
                loading="lazy"
              />
              <div className="min-w-0 flex-1">
              <h3 className="font-display text-base md:text-lg font-semibold text-foreground">{member.name}</h3>
              <p className="font-body text-xs md:text-sm text-primary font-medium tracking-wide mt-1">{member.role}</p>
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="font-body text-xs text-primary font-semibold break-all mt-2 inline-block"
                >
                  {member.email}
                </a>
              )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
