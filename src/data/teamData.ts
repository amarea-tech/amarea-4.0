import annaManzella from "@/assets/team/anna-manzella.png";
import alessiaLuccarini from "@/assets/team/alessia-luccarini.png";
import francescoMengarelli from "@/assets/team/francesco-mengarelli.png";
import loredanaRao from "@/assets/team/loredana-rao.png";
import alidaLikey from "@/assets/team/alida-likey.jpeg";
import camillaMorresi from "@/assets/team/camilla-morresi.jpeg";
import elisabettaDamiani from "@/assets/team/elisabetta-damiani.png";
import tizianaBacchetti from "@/assets/team/tiziana-bacchetti.png";
import alessandraMarmore from "@/assets/team/alessandra-marmore.png";

export interface TeamMember {
  name: string;
  slug: string;
  role: string;
  image: string;
  email?: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Dott.ssa Anna Manzella",
    slug: "anna-manzella",
    role: "CEO & Cosmetic Formulation Lead",
    image: annaManzella,
    email: "anna.manzella@amareacosmetics.it",
  },
  {
    name: "Dott.ssa Alessia Luccarini",
    slug: "alessia-luccarini",
    role: "Head of Research & Development",
    image: alessiaLuccarini,
    email: "alessia.luccarini@amareacosmetics.it",
  },
  {
    name: "Dott. Francesco Mengarelli",
    slug: "francesco-mengarelli",
    role: "Finance & Funding Manager",
    image: francescoMengarelli,
    email: "francesco.mengarelli@amareacosmetics.it",
  },
  {
    name: "Dott.ssa Loredana Rao",
    slug: "loredana-rao",
    role: "Marketing & Social Media Manager",
    image: loredanaRao,
    email: "loredana.rao@amareacosmetics.it",
  },
  {
    name: "Dott.ssa Alida Likey",
    slug: "alida-likey",
    role: "Cosmetic Prototyping Specialist",
    image: alidaLikey,
    email: "alida.likey@amareacosmetics.it",
  },
  {
    name: "Avv. Alessandra Marmorè",
    slug: "alessandra-marmore",
    role: "Legal & Partnership Advisor",
    image: alessandraMarmore,
    email: "alessandramarmore@outlook.it",
  },
  {
    name: "Prof.ssa Camilla Morresi",
    slug: "camilla-morresi",
    role: "Supplier Relations Coordinator",
    image: camillaMorresi,
    email: "c.morresi@unilink.it",
  },
  {
    name: "Prof.ssa Elisabetta Damiani",
    slug: "elisabetta-damiani",
    role: "Scientific Advisor",
    image: elisabettaDamiani,
    email: "e.damiani@univpm.it",
  },
  {
    name: "Prof.ssa Tiziana Bacchetti",
    slug: "tiziana-bacchetti",
    role: "Scientific Advisor",
    image: tizianaBacchetti,
    email: "t.bacchetti@staff.univpm.it",
  },
];
