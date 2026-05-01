import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const clients = [
  { name: "Washington Commanders", logo: "/images/clients/commanders.png", width: 160, height: 88 },
  { name: "CVS / Aetna", logo: "/images/clients/cvs.png", width: 140, height: 17 },
  { name: "UBS", logo: "/images/clients/ubs.png", width: 120, height: 44 },
  { name: "BetMGM", logo: "/images/clients/betmgm.svg", width: 140, height: 40 },
  { name: "Intuit", logo: "/images/clients/intuit.png", width: 130, height: 28 },
  { name: "Monumental Sports", logo: "/images/clients/monumental.svg", width: 150, height: 40 },
  { name: "COSM", logo: "/images/clients/cosm.svg", width: 120, height: 35 },
  { name: "Red Sands", logo: "/images/clients/redsands.svg", width: 130, height: 35 },
];

export default function Clients() {
  return (
    <section aria-label="Clients" className="py-20 bg-primary">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent text-center mb-12">
            Clients
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-14 gap-y-10">
            {clients.map((client) => (
              <div
                key={client.name}
                className="opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                title={client.name}
              >
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  width={client.width}
                  height={client.height}
                  className="brightness-0 invert max-h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
