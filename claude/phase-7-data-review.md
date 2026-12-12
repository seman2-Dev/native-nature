# NativeNature Phase 7: taxonomic and conservation review

Date: 7 December 2026. Scope: all 73 species records. Only 11 were cross-checked against a taxonomic authority this phase; the other 62 remain as Phase 6.1 left them.

## Method and limits

- Authorities were found with a web search, then each page was retrieved with a fetch tool (GBIF, Kew POWO, Reptile Database, Mammal Diversity Database, Amphibian Species of the World, Bangladesh Forest Department Red List page). "Checked" means the name or statement was found in the text the tool returned. It does not replace opening the pages in a browser.
- Each check is recorded in `src/data/taxonomy.ts` (status, accepted name, reference, date 2026-12-07, note) and shown on the species page as "Name check".
- No IUCN Red List species page was retrieved, so **no conservation category was added or changed**. Only African penguin (CR) and Komodo dragon (EN) carry one, as in Phase 6.1.
- Native, endemic, threatened, endangered, national symbol and "present" are kept as separate ideas. Nothing was promoted from one to another.

## Verified this phase

| Record | Result | Authority |
|---|---|---|
| Keora (*Sonneratia apetala*) | Accepted name. POWO lists Bangladesh in the native range, so the record is now `native: true` | Kew POWO |
| White water lily (*Nymphaea pubescens* Willd.) | Accepted name. POWO lists Bangladesh as native, so the record is now `native: true` (it was set to false in 6.1 for lack of evidence). It stays a national symbol; the two facts are separate | Kew POWO |
| Hilsa (*Tenualosa ilisha*) | Accepted name | GBIF |
| Indian bullfrog (*Hoplobatrachus tigerinus*) | Accepted name | Amphibian Species of the World |
| Sundari (*Heritiera fomes*) | Accepted name. Family is Malvaceae in the Forest Department page and Sterculiaceae in the Herbarium volume (older circumscription); both are cited | Forest Dept, Herbarium |

## Names that differ from the recorded one

| Record | Recorded | Authority prefers | Action |
|---|---|---|---|
| Hoolock gibbon | *Bunopithecus hoolock* | *Hoolock hoolock* (Harlan, 1834) | Flagged "Other name preferred" with the accepted name shown (GBIF) |
| Russell's viper | *Vipera russellii* | *Daboia russelii* | Flagged (Reptile Database) |
| Spotted deer | *Cervus axis* | *Axis axis* | Flagged (Mammal Diversity Database) |
| Green frog | as cited by Banglapedia | *Phrynoderma hexadactylum* | Flagged; ASW notes a possible cryptic Bangladeshi species, so the identity needs an expert |

The displayed scientific names were **not rewritten**: they stay as the cited source wrote them, and the accepted name sits beside them. Changing them is a decision for the owner.

## Needs manual review

| Record | Why |
|---|---|
| Rock python | Banglapedia and UNESCO use *Python molurus*; the Indian and Burmese pythons were split (*P. molurus*, *P. bivittatus*). Which one occurs in the Sundarbans was not resolved |
| Goran (*Ceriops decandra*) | The POWO page could not be retrieved; unresolved |
| Sundari, national Red List "NT" | This is the Bangladesh Forest Department's national list, **not an IUCN assessment**. It is shown as national and never as IUCN |
| *Viola kitamiana* endemic flag | Carried over from 6.1; still needs a taxonomic source |
| Rinca rat common name; Sumatran orangutan and tiger scientific names; turtle records; Komodo EN | Carried over from 6.1 (see that report) |
| The other 62 species | Names are as the cited source wrote them and have not been checked against GBIF, POWO or similar |
| Japan's cherry blossom and chrysanthemum | Remain labelled "unverified" as national symbols |

## Changes to existing data

1. Keora: native false→true, source POWO added.
2. White water lily: native false→true, source POWO added.
3. Amloki: unchanged (native false, no authority found).

Tests: the explicit list of native species in `phase6-1.spec.ts` now includes keora and white-water-lily, with a comment naming the new evidence. A separate test checks that no new IUCN categories were introduced.

## What the owner should do

Decide whether to display the accepted names in place of the cited ones; check the unresolved items in a taxonomic database or with a botanist or zoologist; read IUCN species pages before adding any category.
