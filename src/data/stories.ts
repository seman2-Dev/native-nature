import type { Story } from "@/types/content";

export const stories: Story[] = [
  { id: "wollemi-discovery", topic: "Botanical discovery", title: "A grove found in 1994", excerpt: "A tree thought long gone turned up in a remote canyon.", countryIds: ["australia"], speciesIds: ["wollemi-pine"], coverPhotoId: "blue-mountains", photoIds: [], paragraphs: [
    { text: "The Wollemi pine was thought to have died out about 2 million years ago, until a chance discovery in 1994 revealed a small grove.", referenceId: "nsw-wollemi" },
    { text: "The park service reports 46 adult trees and 43 juveniles remaining in the wild.", referenceId: "nsw-wollemi" },
  ] },
  { id: "penguin-decline", topic: "Conservation", title: "The African penguin's steep decline", excerpt: "In 2024 the species moved to Critically Endangered.", countryIds: ["south-africa"], speciesIds: ["african-penguin"], coverPhotoId: "penguins", photoIds: [], paragraphs: [
    { text: "IUCN's 2024 table records a genuine change for the African penguin, from Endangered to Critically Endangered.", referenceId: "iucn-table7-2024" },
    { text: "Mongabay reports that breeding pairs fell from about 141,000 in the mid-1950s to about 9,900 in 2023.", referenceId: "mongabay-penguin" },
  ] },
  { id: "three-flowers", topic: "Country heritage", title: "Indonesia's three national flowers", excerpt: "Jasmine, the moon orchid and a giant Rafflesia share the honour.", countryIds: ["indonesia"], speciesIds: [], coverPhotoId: "rafflesia", photoIds: [], paragraphs: [
    { text: "Presidential Decree No. 4 of 1993 declares three national flowers: jasmine as the flower of the nation, the moon orchid as the flower of charm and Rafflesia as the rare flower.", referenceId: "id-keppres-4" },
  ] },
  { id: "sundari-forest", topic: "Forest ecosystems", title: "Sundari and the Sundarbans", excerpt: "One tree dominates a great mangrove forest.", countryIds: ["bangladesh"], speciesIds: ["sundari"], coverPhotoId: "sundari-trees", photoIds: ["sundarbans"], paragraphs: [
    { text: "Banglapedia describes sundari (Heritiera fomes) as the dominant plant of the Sundarbans, covering roughly 70 percent of the forest.", referenceId: "bp-sundari" },
  ] },
  { id: "hilsa-journey", topic: "Country heritage", title: "Hilsa swims upriver", excerpt: "Bangladesh's national fish lives between sea and river.", countryIds: ["bangladesh"], speciesIds: ["hilsa"], coverPhotoId: "", photoIds: [], paragraphs: [
    { referenceId: "bp-hilsa", text: "Hilsa lives in marine, estuarine and river waters, and has been designated the national fish of Bangladesh." },
    { referenceId: "bp-hilsa", text: "It swims upstream to breed in fresh water. The main spawning season is September and October, with a minor one in February and March." },
    { referenceId: "bp-hilsa", text: "Reduced Ganges flow and siltation, overfishing of young fish, pollution and blocked routes are among the pressures on it." },
  ] },
  { id: "haor-wetlands", topic: "Wetlands", title: "Where the land becomes a lake", excerpt: "Haors fill in the monsoon and mostly dry afterwards.", countryIds: ["bangladesh"], speciesIds: ["hijal", "koroch", "pallas-fish-eagle"], coverPhotoId: "", photoIds: [], paragraphs: [
    { referenceId: "bp-haor", text: "A haor is a bowl-shaped depression that fills with runoff in the monsoon. They lie mainly in the greater Sylhet and Mymensingh regions." },
    { referenceId: "bp-haor", text: "Hijal and koroch swamp forests that grew there are now reduced to a few small patches." },
    { referenceId: "ramsar-1031", text: "At Tanguar Haor, roughly 30,000 to 40,000 migratory waterfowl arrive in the northern winter." },
  ] },
  { id: "ghats-endemics", topic: "Biodiversity", title: "The Western Ghats' own species", excerpt: "Many of its trees and amphibians live nowhere else.", countryIds: ["india"], speciesIds: ["lion-tailed-macaque", "nilgiri-tahr", "nilgiri-langur"], coverPhotoId: "western-ghats", photoIds: [], paragraphs: [
    { referenceId: "unesco-1342", text: "Of nearly 650 tree species in the Western Ghats, 352 are endemic." },
    { referenceId: "unesco-1342", text: "The lion-tailed macaque, Nilgiri tahr and Nilgiri langur are unique to the area." },
  ] },
  { id: "pantanal-pressure", topic: "Conservation", title: "Fire and dams in the Pantanal", excerpt: "A great wetland faces several pressures at once.", countryIds: ["brazil"], speciesIds: ["jaguar", "giant-otter"], coverPhotoId: "", photoIds: [], paragraphs: [
    { referenceId: "iucn-pantanal", text: "The IUCN World Heritage Outlook reports a growing number of proposed dams on headwater tributaries of the Paraguay River." },
    { referenceId: "iucn-pantanal", text: "It also reports research finding that fires in the Pantanal are now 40 percent more intense than they would have been without climate change." },
  ] },
];
