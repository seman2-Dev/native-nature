import type { Reference } from "@/types/content";

const accessedAt = "2026-12-04";
type Level = Reference["level"];
const ref = (id: string, level: Level, publisher: string, title: string, url: string, read = accessedAt): Reference => ({ id, level, publisher, title, url, accessedAt: read });
const p6 = "2026-12-05";

const p7 = "2026-12-07";
const taxonomyReferences: Reference[] = [
  ref("gbif-hoolock", "institution", "GBIF (Global Biodiversity Information Facility)", "Bunopithecus hoolock (Harlan, 1834), listed as a synonym of Hoolock hoolock", "https://gbif.org/fr/species/4267262", p7),
  ref("reptile-db-russelii", "institution", "The Reptile Database", "Daboia russelii", "https://reptile-database.reptarium.cz/Daboia/russelii", p7),
  ref("mdd-axis", "institution", "Mammal Diversity Database", "Axis axis (Erxleben, 1777)", "https://www.mammaldiversity.org/taxon/1006307", p7),
  ref("gbif-hilsa-accepted", "institution", "GBIF, from the Catalogue of Life", "Tenualosa ilisha (Hamilton, 1822)", "https://gbif.org/species/2413382", p7),
  ref("gbif-hilsa-synonym", "institution", "GBIF", "Hilsa ilisha (Hamilton, 1822), listed as a synonym of Tenualosa ilisha", "https://www.gbif.org/species/2413388", p7),
  ref("powo-sonneratia", "institution", "Plants of the World Online, Royal Botanic Gardens, Kew", "Sonneratia apetala Banks", "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:554266-1", p7),
  ref("powo-nymphaea", "institution", "Plants of the World Online, Royal Botanic Gardens, Kew", "Nymphaea pubescens Willd.", "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:605673-1", p7),
  ref("asw-phrynoderma", "institution", "Amphibian Species of the World, American Museum of Natural History", "Phrynoderma hexadactylum (Lesson, 1834)", "https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Dicroglossidae/Dicroglossinae/Euphlyctis/Euphlyctis-hexadactyla", p7),
  ref("asw-hoplobatrachus", "institution", "Amphibian Species of the World, American Museum of Natural History", "Hoplobatrachus tigerinus (Daudin, 1802)", "https://amphibiansoftheworld.amnh.org/Amphibia/Anura/Dicroglossidae/Dicroglossinae/Hoplobatrachus/Hoplobatrachus-tigerinus", p7),
  ref("bfd-redlist-heritiera", "primary", "Bangladesh Forest Department, national Red List", "Heritiera fomes", "https://sufal.bforest.gov.bd/redlist/?p=11502", p7),
];

const baseReferences: Reference[] = [
  ref("iucn-table7-2024", "primary", "IUCN Red List", "Version 2024-2, Table 7: species changing status", "https://nc.iucnredlist.org/redlist/content/attachment_files/2024-2_RL_Table_7.pdf"),
  ref("unesco-798", "primary", "UNESCO World Heritage Centre", "The Sundarbans", "https://whc.unesco.org/en/list/798/"),
  ref("unesco-609", "primary", "UNESCO World Heritage Centre", "Komodo National Park", "https://whc.unesco.org/en/list/609/"),
  ref("unesco-892", "primary", "UNESCO World Heritage Centre", "Discovery Coast Atlantic Forest Reserves", "https://whc.unesco.org/en/list/892/"),
  ref("unesco-t6897", "primary", "UNESCO World Heritage Centre", "Golden Lion Tamarin Protected Areas (Tentative List)", "https://whc.unesco.org/en/tentativelists/6897/"),
  ref("bfd-wildlife", "primary", "Bangladesh Forest Department", "Important wildlife", "https://bforest.gov.bd/pages/static-pages/6922dc0c933eb65569e0e27d"),
  ref("pib-tiger", "primary", "Press Information Bureau, India", "Lion as a National Animal", "https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=80833&reg=3&lang=2"),
  ref("pib-dolphin", "primary", "Press Information Bureau, India", "Press release 1946399", "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1946399"),
  ref("pib-milestones", "primary", "Press Information Bureau, India", "India’s Wildlife Conservation Milestones", "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2107821&reg=48&lang=2"),
  ref("pib-peafowl", "primary", "Press Information Bureau, India", "Exhibition on Peacock Conservation (Press release 2223396)", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2223396&reg=3&lang=1"),
  ref("pib-neelakurinji", "primary", "Press Information Bureau, India", "Neelakurinji", "https://www.pib.gov.in/newsite/erelcontent.aspx?relid=21614&reg=48&lang=2"),
  ref("bnh-sterculiaceae", "primary", "Bangladesh National Herbarium", "Flora of Bangladesh No. 81: Sterculiaceae (2022)", "https://bnh.portal.gov.bd/sites/default/files/files/bnh.portal.gov.bd/page/ddd2f4de_f272_40f3_a563_22d98e568373/2023-07-20-14-44-4c34e577f6438be3d1104736e2d7a693.pdf"),
  ref("unesco-662", "primary", "UNESCO World Heritage Centre", "Yakushima", "https://whc.unesco.org/en/list/662/"),
  ref("unesco-337", "primary", "UNESCO World Heritage Centre", "Kaziranga National Park", "https://whc.unesco.org/en/list/337/"),
  ref("unesco-284", "primary", "UNESCO World Heritage Centre", "Chitwan National Park", "https://whc.unesco.org/en/list/284/"),
  ref("unesco-917", "primary", "UNESCO World Heritage Centre", "Greater Blue Mountains Area", "https://whc.unesco.org/en/list/917/"),
  ref("unesco-1007", "primary", "UNESCO World Heritage Centre", "Cape Floral Region Protected Areas (extension)", "https://whc.unesco.org/document/151517"),
  ref("br-law-6607", "primary", "Presidency of Brazil", "Law No. 6.607 of 1978", "http://www.planalto.gov.br/ccivil_03/leis/l6607.htm"),
  ref("id-keppres-4", "primary", "Audit Board of Indonesia legal database", "Presidential Decree No. 4 of 1993", "https://peraturan.bpk.go.id/Download/51924/Keputusan_Presiden_no_04%20TH%201993.pdf"),
  ref("np-figures", "primary", "Government of Nepal", "Nepal in Figures 2026", "https://giwmscdnone.gov.np/media/pdf_upload/Nepal%20In%20%20Figure%202026_English_fawgcbx.pdf"),
  ref("np-rhodo", "primary", "Government of Nepal", "Plant Fact Sheet 2025", "https://giwmscdnone.gov.np/media/pdf_upload/Plant%20Fact%20Sheet%20%202025_kupfs7p.pdf"),
  ref("pmc-wattle", "primary", "Department of the Prime Minister and Cabinet, Australia", "Australian floral emblem", "https://www.pmc.gov.au/honours-and-symbols/australian-national-symbols/australian-floral-emblem"),
  ref("nsw-wollemi", "primary", "NSW National Parks and Wildlife Service", "Wollemi pine", "https://www.nationalparks.nsw.gov.au/plants-and-animals/wollemi-pine"),
  ref("za-symbols", "primary", "The Presidency, South Africa", "National Symbols", "https://www.thepresidency.gov.za/national-symbols-0"),
  ref("moej-amami", "primary", "Ministry of the Environment, Japan", "Protection and Recovery Program for the Amami Rabbit", "https://kyushu.env.go.jp/okinawa/amami-okinawa/en/plans/species/pdf/z-1-e.pdf"),
  ref("bp-bangladesh", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Bangladesh", "https://en.banglapedia.org/index.php/Bangladesh"),
  ref("bp-waterlily", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Water Lily", "https://en.banglapedia.org/index.php/Water_Lily"),
  ref("bp-jackfruit", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Jackfruit", "https://en.banglapedia.org/index.php/Jackfruit"),
  ref("bp-magpie", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Magpie-robin", "https://en.banglapedia.org/index.php/Magpie-robin"),
  ref("bp-sundari", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Sundari", "https://en.banglapedia.org/index.php?title=Sundari"),
  ref("nhm-komodo", "institution", "Natural History Museum, London", "Komodo dragon is now listed as Endangered (2021)", "https://www.nhm.ac.uk/discover/news/2021/september/komodo-dragon-is-now-listed-as-endangered-from-rising-sea-levels.html"),
  ref("mongabay-penguin", "secondary", "Mongabay", "Population crash means African penguins are now critically endangered", "https://news.mongabay.com/short-article/2024/11/population-crash-means-african-penguins-are-now-critically-endangered/"),
  ref("wp-japan-symbols", "secondary", "Wikipedia", "National symbols of Japan", "https://en.wikipedia.org/wiki/National_symbols_of_Japan"),
  ref("bp-sundarbans", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Sundarbans, The", "https://en.banglapedia.org/index.php/Sundarbans,_The", p6),
  ref("bp-keora", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Keora", "https://en.banglapedia.org/index.php/Keora", p6),
  ref("bp-gibbon", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Hoolock Gibbon", "https://en.banglapedia.org/index.php/Hoolock_Gibbon", p6),
  ref("bp-hilsa", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Hilsa", "https://en.banglapedia.org/index.php/Hilsa", p6),
  ref("bp-haor", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Haor", "https://en.banglapedia.org/index.php/Haor", p6),
  ref("bp-hijal", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Indian Oak", "https://en.banglapedia.org/index.php/Indian_Oak", p6),
  ref("bp-bullfrog", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Bullfrog", "https://en.banglapedia.org/index.php/Bullfrog", p6),
  ref("bp-neem", "institution", "Banglapedia, Asiatic Society of Bangladesh", "Neem", "https://en.banglapedia.org/index.php?title=Neem", p6),
  ref("cu-amloki", "institution", "Medicinal Plants of Bangladesh, University of Chittagong", "Phyllanthus emblica", "https://mpbd.cu.ac.bd/details.php?id=322", p6),
  ref("cu-arjun", "institution", "Medicinal Plants of Bangladesh, University of Chittagong", "Terminalia arjuna", "https://www.mpbd.cu.ac.bd/details.php?id=201", p6),
  ref("ramsar-1031", "primary", "Ramsar Sites Information Service", "Tanguar Haor", "https://rsis.ramsar.org/ris/1031", p6),
  ref("unesco-1342", "primary", "UNESCO World Heritage Centre", "Western Ghats", "https://whc.unesco.org/en/list/1342/.", p6),
  ref("unesco-1193", "primary", "UNESCO World Heritage Centre", "Shiretoko", "https://whc.unesco.org/es/list/1193", p6),
  ref("unesco-120", "primary", "UNESCO World Heritage Centre", "Sagarmatha National Park", "https://whc.unesco.org/en/list/120/", p6),
  ref("iucn-pantanal", "primary", "IUCN World Heritage Outlook", "Pantanal Conservation Area", "https://worldheritageoutlook.iucn.org/node/1107", p6),
  ref("iucn-sumatra", "primary", "IUCN World Heritage Outlook", "Tropical Rainforest Heritage of Sumatra", "https://worldheritageoutlook.iucn.org/node/1129", p6),
  ref("qld-reef", "primary", "Queensland Government", "Great Barrier Reef World Heritage listing", "https://www.qld.gov.au/environment/coasts-waterways/reef/great-barrier-reef-world-heritage-listing", p6),
  ref("saho-isimangaliso", "secondary", "South African History Online", "iSimangaliso Wetland Park", "https://sahistory.org.za/place/isimangaliso-wetland-park-former-greater-st-lucia-wetlands-park", p6),
];

/** Sources for the name checks in taxonomy.ts are listed with the rest. */
export const references: Reference[] = [...baseReferences, ...taxonomyReferences];

export function getReference(id: string): Reference {
  const found = references.find((r) => r.id === id);
  if (!found) throw new Error(`Unknown reference: ${id}`);
  return found;
}
