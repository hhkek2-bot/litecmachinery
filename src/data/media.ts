export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export const mediaAssets = {
  heroGrinder: {
    id: "heroGrinder",
    src: "/images/litec/hero-floor-grinder.webp",
    alt: "CFS N-70 4-head concrete floor grinder preparing an industrial basement concrete floor in Malaysia",
  },
  floorGrinder: {
    id: "floorGrinder",
    src: "/images/litec/cat-floor-grinder.webp",
    alt: "Planetary concrete floor grinder and polisher in operation on commercial slab",
  },
  edgeGrinder: {
    id: "edgeGrinder",
    src: "/images/litec/cat-edge-grinder.webp",
    alt: "GD250 concrete edge grinder grinding flush against perimeter wall edge",
  },
  floorPolisher: {
    id: "floorPolisher",
    src: "/images/litec/cat-floor-polisher.webp",
    alt: "Karva KVG-17E low-speed rotary floor polisher removing epoxy coating",
  },
  floorScarifier: {
    id: "floorScarifier",
    src: "/images/litec/cat-floor-scarifier.webp",
    alt: "Linax F-22E floor scarifier milling green epoxy coating on concrete floor",
  },
  scarifierZfs200p: {
    id: "scarifierZfs200p",
    src: "/images/litec/cat-scarifier-zfs200p.webp",
    alt: "Litec ZFS-200P petrol-engine light-duty concrete floor scarifier",
  },
  scarifierZfs200ev: {
    id: "scarifierZfs200ev",
    src: "/images/litec/cat-scarifier-zfs200ev.webp",
    alt: "Litec ZFS-200EV single-phase electric concrete scarifier with integrated dust vacuum system",
  },
  floorScraper: {
    id: "floorScraper",
    src: "/images/litec/cat-floor-scraper.webp",
    alt: "XTS-VSHD heavy-duty floor scraper stripping thick bonded flooring coating",
  },
  jackhammerScraper: {
    id: "jackhammerScraper",
    src: "/images/litec/machine-mkx-jhs.webp",
    alt: "Makinex MKX-JHS stand-up jackhammer floor scraper for tile and adhesive removal",
  },
  concreteCutter: {
    id: "concreteCutter",
    src: "/images/litec/cat-concrete-cutter.webp",
    alt: "Walk-behind diesel concrete floor cutter sawing expansion joints on concrete slab",
  },
  laserScreed: {
    id: "laserScreed",
    src: "/images/litec/cat-laser-screed.webp",
    alt: "Vanse DZ25-2 walk-behind electric laser screed machine for flat concrete slab leveling",
  },
  powerTrowel: {
    id: "powerTrowel",
    src: "/images/litec/cat-power-trowel.webp",
    alt: "CTE-836 twin-rotor ride-on power trowel for warehouse concrete slab finishing",
  },
  walkBehindTrowel: {
    id: "walkBehindTrowel",
    src: "/images/litec/prod-walk-behind-trowel.webp",
    alt: "CTE-436 walk-behind Honda-engine power trowel for edges and floor slabs",
  },
  vibratingRod: {
    id: "vibratingRod",
    src: "/images/litec/prod-vibrating-rod.webp",
    alt: "50mm concrete vibrating rod poker hose in 8m and 12m lengths for slab compaction",
  },
  dustCollector: {
    id: "dustCollector",
    src: "/images/litec/cat-dust-collector.webp",
    alt: "Litec LTC-D41 four-motor industrial HEPA dust collector for grinders and scarifiers",
  },
  dustCollectorH26: {
    id: "dustCollectorH26",
    src: "/images/litec/prod-dust-h26.webp",
    alt: "Dashclean H-26 two-motor industrial dust collector connected to concrete floor preparation machines",
  },
  rotaryPolishers: {
    id: "rotaryPolishers",
    src: "/images/litec/prod-rotary-polishers.webp",
    alt: "Rotary floor scrubbers and polishers compatible with sanding and polishing pads",
  },
  sandingPrep: {
    id: "sandingPrep",
    src: "/images/litec/tooling-sanding-prep.webp",
    alt: "Low-speed rotary machine equipped with double-sided sanding pad on cement surface",
  },
  applicationTools: {
    id: "applicationTools",
    src: "/images/litec/cat-application-tools.webp",
    alt: "Hand-crafted notched tooth, round-end, square-end and pointed flooring trowels",
  },
  spikeRoller: {
    id: "spikeRoller",
    src: "/images/litec/prod-spike-roller.webp",
    alt: "Stainless-steel needle spike roller for bubble removal on epoxy and self-leveling floors",
  },
  concreteChemicals: {
    id: "concreteChemicals",
    src: "/images/litec/cat-concrete-chemicals.webp",
    alt: "Acid-stained and densified polished concrete commercial floor finish",
  },
  stoneCare: {
    id: "stoneCare",
    src: "/images/litec/cat-stone-care.webp",
    alt: "High-gloss restorative floor finishing and surface sealing work on concrete and stone",
  },
  workshopRepairTechs: {
    id: "workshopRepairTechs",
    src: "/images/litec/workshop-repair-techs.webp",
    alt: "Litec Machinery workshop technicians diagnosing a 600E planetary floor grinder",
  },
  workshopFleetBay: {
    id: "workshopFleetBay",
    src: "/images/litec/workshop-fleet-bay.webp",
    alt: "Litec Machinery service bay with grinders undergoing gearbox overhaul and testing",
  },
  workshopCustomLathe: {
    id: "workshopCustomLathe",
    src: "/images/litec/workshop-custom-lathe.webp",
    alt: "Technician performing custom lathe machining and shaft modification at Litec workshop",
  },
  workshopSpareCouplers: {
    id: "workshopSpareCouplers",
    src: "/images/litec/workshop-spare-couplers.webp",
    alt: "Ready-stock floor grinder flexible rubber couplers and drive plates at Litec warehouse",
  },
  actionK30: {
    id: "actionK30",
    src: "/images/litec/action-k30-grinder.webp",
    alt: "Linax K-30 single-head floor grinder preparing residential and commercial slab edges",
  },
  actionHandheld: {
    id: "actionHandheld",
    src: "/images/litec/action-handheld-edge.webp",
    alt: "Compact Linax perimeter floor grinder working adjacent to concrete kerb",
  },
  projCfsN63: {
    id: "projCfsN63",
    src: "/images/litec/proj-cfs-n63.webp",
    alt: "CFS N-63 planetary concrete floor grinder stripping epoxy paint with LED work light",
  },
  projKarvaEpoxy: {
    id: "projKarvaEpoxy",
    src: "/images/litec/proj-karva-epoxy.webp",
    alt: "Karva KVG-17E floor polisher stripping existing epoxy coating on job site",
  },
  projKarvaMetal: {
    id: "projKarvaMetal",
    src: "/images/litec/proj-karva-metal.webp",
    alt: "Karva KVG-17E low-speed polisher used for metal surface preparation and polishing",
  },
  projKyq688: {
    id: "projKyq688",
    src: "/images/litec/proj-kyq-688.webp",
    alt: "KYQ-688 heavy-duty 3-phase floor grinder leveling industrial concrete floor",
  },
  projGd250: {
    id: "projGd250",
    src: "/images/litec/proj-gd250.webp",
    alt: "GD250 10-inch concrete edge grinder removing blue floor coating next to wall",
  },
  projXtsVshd: {
    id: "projXtsVshd",
    src: "/images/litec/proj-xts-vshd.webp",
    alt: "XTS-VSHD floor scraper lifting thick resilient coating in clean continuous strips",
  },
  projF22: {
    id: "projF22",
    src: "/images/litec/proj-f22.webp",
    alt: "Linax F-22 petrol floor scarifier milling pebblewash surface",
  },
  projMkxJhs: {
    id: "projMkxJhs",
    src: "/images/litec/proj-mkx-jhs.webp",
    alt: "MKX-JHS stand-up jackhammer scraper removing floor tiles and mortar",
  },
  projCfsN70: {
    id: "projCfsN70",
    src: "/images/litec/proj-cfs-n70.webp",
    alt: "CFS N-70 15kW concrete floor grinder and polisher grinding commercial floor",
  },
} satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof mediaAssets;
