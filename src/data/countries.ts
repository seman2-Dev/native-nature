import type { Country } from "@/types/content";

/** National symbols are recorded separately from native status (see species.ts). */
export const countries: Country[] = [
  { id: "bangladesh", name: "Bangladesh", isoNumeric: "050", heroPhotoId: "sundarbans", intro: { referenceId: "unesco-798", text: "Bangladesh holds 60 percent of the Sundarbans, a mangrove forest of about 10,000 square kilometres that it shares with India." }, symbolNote: "A national tree is not listed: no authoritative page confirming one was read.", symbols: [
    { kind: "flower", name: "White water lily (shapla)", speciesId: "white-water-lily", scientificName: "Nymphaea pubescens", basis: "reference", referenceId: "bp-waterlily" },
    { kind: "fruit", name: "Jackfruit", speciesId: "jackfruit", scientificName: "Artocarpus heterophyllus", basis: "reference", referenceId: "bp-bangladesh" },
    { kind: "animal", name: "Tiger", speciesId: "bengal-tiger", basis: "official", referenceId: "bfd-wildlife" },
    { kind: "bird", name: "Oriental magpie-robin", speciesId: "oriental-magpie-robin", scientificName: "Copsychus saularis", basis: "reference", referenceId: "bp-magpie" },
    { kind: "fish", name: "Hilsa", speciesId: "hilsa", scientificName: "Tenualosa ilisha", basis: "reference", referenceId: "bp-hilsa" },
  ] },
  { id: "japan", name: "Japan", isoNumeric: "392", heroPhotoId: "mount-fuji", intro: { referenceId: "unesco-662", text: "Japan includes Yakushima, an island 60 km off the southern tip of Kyushu that holds a remnant of warm-temperate primeval forest." }, symbolNote: "No official source for a national flower was found. These are unverified.", symbols: [
    { kind: "flower", name: "Cherry blossom", basis: "unverified", referenceId: "wp-japan-symbols" },
    { kind: "flower", name: "Chrysanthemum", basis: "unverified", referenceId: "wp-japan-symbols" },
  ] },
  { id: "india", name: "India", isoNumeric: "356", heroPhotoId: "western-ghats", intro: { referenceId: "unesco-337", text: "India's Kaziranga National Park, in the Brahmaputra Valley of Assam, is largely wet alluvial grassland and holds the world's largest population of the one-horned rhinoceros." }, symbolNote: "National flower and tree are not listed: no government page confirming them could be read.", symbols: [
    { kind: "bird", name: "Indian peafowl", speciesId: "indian-peafowl", basis: "official", referenceId: "pib-peafowl" },
    { kind: "animal", name: "Bengal tiger", speciesId: "bengal-tiger", basis: "official", referenceId: "pib-tiger" },
    { kind: "aquatic animal", name: "Ganges river dolphin", speciesId: "ganges-river-dolphin", basis: "official", referenceId: "pib-dolphin" },
  ] },
  { id: "brazil", name: "Brazil", isoNumeric: "076", heroPhotoId: "atlantic-forest", intro: { referenceId: "unesco-892", text: "Brazil's Discovery Coast reserves protect representative remnants of the Atlantic Forest, with a high rate of endemism." }, symbolNote: "The law names the tree Caesalpinia echinata.", symbols: [
    { kind: "tree", name: "Pau-brasil", scientificName: "Caesalpinia echinata", basis: "official", referenceId: "br-law-6607" },
  ] },
  { id: "australia", name: "Australia", isoNumeric: "036", heroPhotoId: "blue-mountains", intro: { referenceId: "unesco-917", text: "Australia's Greater Blue Mountains Area covers about 1.03 million hectares of sandstone tableland and eucalypt forest inland from Sydney." }, symbols: [
    { kind: "flower", name: "Golden wattle", scientificName: "Acacia pycnantha", basis: "official", referenceId: "pmc-wattle" },
  ] },
  { id: "indonesia", name: "Indonesia", isoNumeric: "360", heroPhotoId: "komodo-island", intro: { referenceId: "unesco-609", text: "Indonesia's Komodo National Park lies between Sumbawa and Flores, with savanna, monsoon forest and coral reefs." }, symbolNote: "The decree spells the orchid Palaenopsis and the Rafflesia arnoldi; usual spellings are shown.", symbols: [
    { kind: "flower", name: "Melati (jasmine)", scientificName: "Jasminum sambac", basis: "official", referenceId: "id-keppres-4" },
    { kind: "flower", name: "Moon orchid", scientificName: "Phalaenopsis amabilis", basis: "official", referenceId: "id-keppres-4" },
    { kind: "flower", name: "Padma raksasa", scientificName: "Rafflesia arnoldii", basis: "official", referenceId: "id-keppres-4" },
  ] },
  { id: "nepal", name: "Nepal", isoNumeric: "524", heroPhotoId: "himalaya-gandaki", intro: { referenceId: "unesco-284", text: "Nepal's Chitwan National Park, at the foot of the Himalayas in the southern central Terai, protects sal forest, river forest and grassland." }, symbols: [
    { kind: "flower", name: "Rhododendron (lali gurans)", scientificName: "Rhododendron arboreum", basis: "official", referenceId: "np-rhodo" },
    { kind: "bird", name: "Lophophorus (genus)", basis: "official", referenceId: "np-figures" },
    { kind: "animal", name: "Cow", basis: "official", referenceId: "np-figures" },
  ] },
  { id: "south-africa", name: "South Africa", isoNumeric: "710", heroPhotoId: "table-mountain", intro: { referenceId: "unesco-1007", text: "South Africa's Cape Floral Region holds an estimated 9,000 plant species, about 69 percent of them found only there." }, symbols: [
    { kind: "flower", name: "King protea", scientificName: "Protea cynaroides", basis: "official", referenceId: "za-symbols" },
    { kind: "bird", name: "Blue crane", basis: "official", referenceId: "za-symbols" },
  ] },
];

export const countryCodes: Record<string, string> = {
  bangladesh: "bd", japan: "jp", india: "in", brazil: "br", australia: "au", indonesia: "id", nepal: "np", "south-africa": "za",
};
