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
}

export const teamMembers: TeamMember[] = [
  { name: "Anna Manzella", slug: "anna-manzella", role: "CEO & Cosmetic Formulation Lead", image: annaManzella },
  { name: "Alessia Luccarini", slug: "alessia-luccarini", role: "Head of Research & Development", image: alessiaLuccarini },
  { name: "Francesco Mengarelli", slug: "francesco-mengarelli", role: "Finance & Funding Manager", image: francescoMengarelli },
  { name: "Loredana Rao", slug: "loredana-rao", role: "Marketing & Social Media Manager", image: loredanaRao },
  { name: "Alida Likey", slug: "alida-likey", role: "Cosmetic Prototyping Specialist", image: alidaLikey },
  { name: "Alessandra Marmorè", slug: "alessandra-marmore", role: "Legal & Partnership Advisor", image: alessandraMarmore },
  { name: "Camilla Morresi", slug: "camilla-morresi", role: "Supplier Relations Coordinator", image: camillaMorresi },
  { name: "Elisabetta Damiani", slug: "elisabetta-damiani", role: "Scientific Advisor", image: elisabettaDamiani },
  { name: "Tiziana Bacchetti", slug: "tiziana-bacchetti", role: "Scientific Advisor", image: tizianaBacchetti },
];
