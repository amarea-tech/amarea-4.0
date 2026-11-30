import { motion } from "framer-motion";
import { teamMembers } from "@/data/teamData";

const TeamSection = () => {
  return (
    <section id="team" className="py-24 md:py-32 bg-muted relative overflow-hidden">


      <div className="container mx-auto px-6 relative">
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
              <img
                src={member.image}
                alt={`${member.name} — ${member.role}, Amarea Cosmetics`}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover mb-4"
                loading="lazy"
              />
              <h3 className="font-display text-base md:text-lg font-semibold text-foreground">{member.name}</h3>
              <p className="font-body text-xs md:text-sm text-primary font-medium tracking-wide mt-1">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
