import type { SpeciesProfile } from "@/types/content";

const c = (referenceId: string, text: string) => ({ referenceId, text });
const t = (referenceId: string, rank: string, text: string) => ({ referenceId, rank, text });

export const speciesProfiles: Record<string, SpeciesProfile> = {
  "white-water-lily": {
    localNames: [c("bp-waterlily", "Shapla (Bengali)")],
    taxonomy: [t("bp-waterlily", "Genus", "Nymphaea")],
    habitat: [c("bp-waterlily", "Shallow natural waterbodies, in abundance during the monsoon.")],
    uses: [c("bp-waterlily", "The flower stalk is eaten as a vegetable, the rhizomes are eaten, and in places the seeds are fried.")],
  },
  jackfruit: {
    habitat: [c("bp-jackfruit", "Thrives in tropical lowlands below 1,000 metres.")],
    distribution: [c("bp-jackfruit", "Originally native to the Indian subcontinent and now widely grown in the tropics.")],
    uses: [c("bp-jackfruit", "Ripe fruit is eaten fresh, unripe fruit as a vegetable, seeds boiled or roasted. The heartwood is used as timber.")],
    threats: [c("bp-jackfruit", "Shoot borers, bark borers, bud weevils, mealybugs and several diseases. Many trees were damaged or killed in the 1988 flood.")],
  },
  sundari: {
    localNames: [c("bnh-sterculiaceae", "Sundri, Sunder (Bengali)")],
    taxonomy: [t("bnh-sterculiaceae", "Family", "Sterculiaceae, as treated in Flora of Bangladesh")],
    habitat: [c("bnh-sterculiaceae", "Moderately saline, well-drained ground flooded by the tide.")],
    importance: [c("bnh-sterculiaceae", "Checks soil erosion in tidal forests and holds loose silted soil.")],
  },
  "ganges-river-dolphin": {
    distribution: [c("pib-milestones", "India reports holding 90 percent of the global population.")],
    habitat: [c("unesco-337", "Found in some of the closed oxbow lakes of Kaziranga.")],
  },
  "african-penguin": {
    threats: [c("mongabay-penguin", "Fewer sardines and anchovies, linked to commercial fishing and climate warming, and the past removal of guano used for nest burrows.")],
    conservation: [c("mongabay-penguin", "IUCN calls for immediate action. Conservation groups have gone to court over fishing closures around breeding colonies.")],
  },
  "komodo-dragon": {
    facts: [c("unesco-609", "The largest living lizard, found nowhere else in the world.")],
    distribution: [c("unesco-609", "Komodo, Rinca, Gili Motong and some coastal regions of western and northern Flores.")],
    habitat: [c("nhm-komodo", "Mainly low-lying savannah.")],
    threats: [c("nhm-komodo", "Rising sea levels, farmland expansion, competition with hunters for prey and illegal trade.")],
    conservation: [c("nhm-komodo", "Breeding programmes in the national park and in zoos, and conservation groups seeking ways for people and dragons to coexist.")],
  },
  "amami-rabbit": {
    distribution: [c("moej-amami", "Only on Amami-Oshima and Tokunoshima.")],
    habitat: [c("moej-amami", "Digs burrows on slopes in virgin forest and feeds near streams and secondary forest.")],
    importance: [c("moej-amami", "The only species in its genus, and found only in Japan.")],
    threats: [c("moej-amami", "Deforestation, invasive species, predation by the mongoose, and feral dogs and cats.")],
    conservation: [c("moej-amami", "The government programme covers captive breeding research, habitat monitoring and connection, and control of pets.")],
  },
  "wollemi-pine": {
    distribution: [c("nsw-wollemi", "In the wild, a remote canyon of the Greater Blue Mountains.")],
    habitat: [c("nsw-wollemi", "A sheltered rainforest canyon, where trees can grow up to 40 metres.")],
    importance: [c("nsw-wollemi", "Part of a plant family about 200 million years old.")],
    threats: [c("nsw-wollemi", "Catastrophic fire, human disturbance and the root-rot pathogen Phytophthora cinnamomi.")],
    conservation: [c("nsw-wollemi", "The wild site is closed to the public and legally protected, and botanic gardens grow the species.")],
  },
  "golden-lion-tamarin": {
    distribution: [c("unesco-t6897", "Now largely confined to the São João River basin, inland.")],
    threats: [c("unesco-t6897", "Fragmentation of the Atlantic Forest and continuing human pressure.")],
    conservation: [c("unesco-t6897", "Work since the 1960s, when fewer than 200 remained in the wild, across public and private protected areas.")],
  },
  "bengal-tiger": {
    habitat: [c("unesco-798", "Includes the Sundarbans mangroves."), c("unesco-284", "Chitwan provides prime habitat in the Terai.")],
    distribution: [c("unesco-337", "Also recorded in Kaziranga, Assam.")],
    threats: [c("unesco-284", "In Chitwan, illegal trade in tiger parts.")],
    conservation: [c("unesco-337", "Kaziranga has been a Tiger Reserve since 2007.")],
    facts: [c("unesco-798", "UNESCO reports census estimates of 400 to 450 tigers in the Sundarbans.")],
  },
  "oriental-magpie-robin": {
    localNames: [c("bp-magpie", "Doel (দোয়েল)")],
    taxonomy: [t("bp-magpie", "Order", "Passeriformes"), t("bp-magpie", "Family", "Muscicapidae")],
    habitat: [c("bp-magpie", "Often lives near people and feeds largely on the ground.")],
  },
  "indian-rhinoceros": {
    habitat: [c("unesco-337", "Wet alluvial grassland of the Brahmaputra floodplain.")],
    threats: [c("unesco-284", "Poaching for horn.")],
    conservation: [c("unesco-284", "The Nepalese Army has guarded Chitwan since 1975."), c("unesco-337", "Kaziranga has the highest legal protection under Indian wildlife and forest law.")],
  },
  "japanese-cedar": {
    localNames: [c("unesco-662", "Sugi; very old Yakushima trees are called Yakusugi")],
    facts: [c("unesco-662", "UNESCO describes Yakushima's virgin Japanese cedar forests as a survivor from the Tertiary Period.")],
    habitat: [c("unesco-662", "Primeval forest on Yakushima.")],
  },
  "keora": {
    physical: [{ referenceId: "bp-keora", text: "Grows to about 20 m with a girth of about 2.5 m. Leaves are simple, opposite and leathery; the fruit is nearly round." }],
    habitat: [{ referenceId: "bp-keora", text: "Newly accreted soil in moderately to strongly saline areas." }],
    distribution: [{ referenceId: "bp-keora", text: "Occurs in India, Bangladesh and Myanmar." }],
    importance: [{ referenceId: "bp-keora", text: "A pioneer species in ecological succession, planted as a shelter belt along the coast and on offshore islands." }],
    uses: [{ referenceId: "bp-keora", text: "Timber for panelling, packing boxes, furniture and fuelwood." }],
    cultivation: [{ referenceId: "bp-keora", text: "The principal species in Bangladesh's mangrove plantations, about 95 percent of planting on new coastal accretions." }],
  },
  "golpata": {
    habitat: [{ referenceId: "bp-sundarbans", text: "A thick mat along the sides of almost all the canals." }],
    localNames: [{ referenceId: "bp-sundarbans", text: "Golpata" }],
  },
  "tiger-fern": {
    habitat: [{ referenceId: "bp-sundarbans", text: "Ground floor of the mangrove forest." }],
    facts: [{ referenceId: "bp-sundarbans", text: "Banglapedia spells the genus Achrostichum; the usual spelling is shown here." }],
  },
  "hijal": {
    localNames: [{ referenceId: "bp-hijal", text: "Hijal (হিজল)" }],
    taxonomy: [{ referenceId: "bp-hijal", rank: "Family", text: "Lecythidaceae" }],
    habitat: [{ referenceId: "bp-hijal", text: "Mainly low-lying areas, recorded throughout Bangladesh." }, { referenceId: "bp-haor", text: "Swamp forest in the haor basins." }],
    medicinal: [{ referenceId: "bp-hijal", text: "The bark and fruits are astringent and are used medicinally for diarrhoea and nasal infections." }],
    threats: [{ referenceId: "bp-haor", text: "Swamp forest has been reduced to a few small patches, and large areas of haor have been drained for rice farming." }],
  },
  "koroch": {
    threats: [{ referenceId: "bp-haor", text: "Swamp forest has been reduced to a few small patches." }],
  },
  "neem": {
    taxonomy: [{ referenceId: "bp-neem", rank: "Family", text: "Meliaceae" }],
    physical: [{ referenceId: "bp-neem", text: "A medium-sized tree of about 15 to 20 m with a dense rounded crown, compound leaves and small fragrant flowers." }],
    habitat: [{ referenceId: "bp-neem", text: "Dry forest areas across its native range." }],
    distribution: [{ referenceId: "bp-neem", text: "Most abundant in the Barind Tracts of Bangladesh." }],
    uses: [{ referenceId: "bp-neem", text: "Durable wood for house building, furniture, carts and farm tools." }],
    medicinal: [{ referenceId: "bp-neem", text: "Bark, gum, leaves and flowers are used in herbal medicine." }],
    cultivation: [{ referenceId: "bp-neem", text: "Planted all over the country, especially in the drier parts." }],
  },
  "amloki": {
    localNames: [{ referenceId: "cu-amloki", text: "Amloki, Amla; Aila (Sylhet); Amloti (Chakma)" }],
    taxonomy: [{ referenceId: "cu-amloki", rank: "Family", text: "Euphorbiaceae, as treated by the source" }],
    distribution: [{ referenceId: "cu-amloki", text: "Dry forests of Chittagong, the Chittagong Hill Tracts, Cox's Bazar, Sylhet, the Dhaka-Tangail sal forest and Dinajpur." }],
    facts: [{ referenceId: "cu-amloki", text: "The fruit is a rich natural source of vitamin C." }],
    medicinal: [{ referenceId: "cu-amloki", text: "The fruit is listed as a tonic, laxative and antacid, and is reported in use for coughs, colds and digestive complaints." }],
    cultivation: [{ referenceId: "cu-amloki", text: "Also cultivated elsewhere in Bangladesh." }],
  },
  "arjun": {
    localNames: [{ referenceId: "cu-arjun", text: "Arjun (Bangla)" }],
    taxonomy: [{ referenceId: "cu-arjun", rank: "Family", text: "Combretaceae" }],
    physical: [{ referenceId: "cu-arjun", text: "A large deciduous or semi-deciduous tree with a buttressed, fluted trunk." }],
    medicinal: [{ referenceId: "cu-arjun", text: "The bark is described as a cardiac tonic and astringent and is listed for heart conditions among other uses." }],
    cultivation: [{ referenceId: "cu-arjun", text: "Planted all over Bangladesh." }],
  },
  "hoolock-gibbon": {
    taxonomy: [{ referenceId: "bp-gibbon", rank: "Order", text: "Primates" }, { referenceId: "bp-gibbon", rank: "Family", text: "Hylobatidae" }],
    physical: [{ referenceId: "bp-gibbon", text: "45 to 63 cm long and 6 to 7 kg, tailless, with arms longer than the legs. Adult males are black; females are buff or greyish brown." }],
    habitat: [{ referenceId: "bp-gibbon", text: "Natural and semi-natural forests; sleeps on high branches." }],
    distribution: [{ referenceId: "bp-gibbon", text: "Chittagong, Cox's Bazar, the Chittagong Hill Tracts, Sylhet and Mymensingh." }],
    diet: [{ referenceId: "bp-gibbon", text: "Mostly ripe fruit." }],
    reproduction: [{ referenceId: "bp-gibbon", text: "Young are born between mid-September and January, at intervals of at least three years." }],
    facts: [{ referenceId: "bp-gibbon", text: "Banglapedia uses the scientific name Bunopithecus hoolock." }],
  },
  "estuarine-crocodile": {
    habitat: [{ referenceId: "unesco-798", text: "The Sundarbans mangroves." }],
    facts: [{ referenceId: "bp-sundarbans", text: "Once abundant in this forest, its total number is estimated at around 250." }],
    threats: [{ referenceId: "unesco-798", text: "UNESCO lists it among the Sundarbans' threatened species." }],
  },
  "river-terrapin": {
    conservation: [{ referenceId: "unesco-798", text: "UNESCO names it among the globally endangered species of the World Heritage property." }],
  },
  "green-frog": {
    distribution: [{ referenceId: "bp-sundarbans", text: "Mostly observed in the Chandpai area of the mangrove forest." }],
  },
  "indian-bullfrog": {
    localNames: [{ referenceId: "bp-bullfrog", text: "Kolabab" }],
    taxonomy: [{ referenceId: "bp-bullfrog", rank: "Family", text: "Ranidae, as treated by Banglapedia" }],
    physical: [{ referenceId: "bp-bullfrog", text: "Brown to greenish brown; in the breeding season males show bright yellow." }],
    diet: [{ referenceId: "bp-bullfrog", text: "Omnivorous, though mainly insects." }],
    reproduction: [{ referenceId: "bp-bullfrog", text: "Breeds in the monsoon, when males call loudly." }],
    facts: [{ referenceId: "bp-bullfrog", text: "Frog legs were once exported in large quantities; that export is now banned." }],
  },
  "hilsa": {
    localNames: [{ referenceId: "bp-hilsa", text: "Ilish; the young are jatka" }],
    taxonomy: [{ referenceId: "bp-hilsa", rank: "Order", text: "Clupeiformes" }, { referenceId: "bp-hilsa", rank: "Family", text: "Clupeidae" }],
    physical: [{ referenceId: "bp-hilsa", text: "A deep, strongly compressed body; adults often measure 35 to 40 cm." }],
    habitat: [{ referenceId: "bp-hilsa", text: "Marine, estuarine and river waters." }],
    distribution: [{ referenceId: "bp-hilsa", text: "Found in the Persian Gulf, Red Sea, Arabian Sea, Bay of Bengal, Vietnam Sea and China Sea, and in the Padma, Jamuna, Meghna, Karnafully and other coastal rivers of Bangladesh." }],
    diet: [{ referenceId: "bp-hilsa", text: "Mainly plankton, varying with season and age." }],
    reproduction: [{ referenceId: "bp-hilsa", text: "Swims upstream to breed in fresh water; the main spawning season is September and October, with a minor one in February and March." }],
    threats: [{ referenceId: "bp-hilsa", text: "Reduced Ganges flow and siltation after the Farakka Barrage, overfishing of juveniles, pollution and blocked migration routes." }],
  },
  "wild-water-buffalo": {
    threats: [{ referenceId: "unesco-337", text: "Rinderpest and domestic buffalo introduced into the area have harmed the wild population." }],
  },
  "jaguar": {
    threats: [{ referenceId: "iucn-pantanal", text: "Upstream gold mining releases mercury that builds up in fish and in predators such as jaguars." }],
  },
  "sumatran-orangutan": {
    threats: [{ referenceId: "iucn-sumatra", text: "Encroachment, roads, poaching and illegal logging threaten the World Heritage property where it lives." }],
  },
  "sumatran-tiger": {
    threats: [{ referenceId: "iucn-sumatra", text: "Encroachment, roads, poaching and illegal logging threaten the World Heritage property where it lives." }],
  },
  "leatherback-turtle": {
    reproduction: [{ referenceId: "saho-isimangaliso", text: "Breeds in iSimangaliso Wetland Park." }],
  },
  "loggerhead-turtle": {
    reproduction: [{ referenceId: "saho-isimangaliso", text: "Breeds in iSimangaliso Wetland Park." }],
  },
};
