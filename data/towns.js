// Town / service-area pages. Each page has its own intro, local building
// considerations, neighborhoods and FAQs so no two pages are thin duplicates.
module.exports = [
  {
    slug: 'jupiter-fl',
    name: 'Jupiter',
    county: 'Palm Beach County',
    home: true,
    intro: [
      'Jupiter is home base for Due North Co. — our office is on US Highway 1, and most of our work is within a short drive of the Jupiter Inlet. We build custom homes, run full-gut renovations and develop residential projects across town, from the river neighborhoods to the gated golf communities.',
      'A lot of Jupiter\'s housing was built between the 1970s and the 2000s. Those homes sit on some of the best land in Palm Beach County, which is why so many owners here choose to gut and rebuild rather than move. Our Marlberry Residence, a complete renovation of a roughly 3,000-square-foot Jupiter home, is a good example of what that can look like.'
    ],
    considerations: [
      'Permits run through the Town of Jupiter building department, with its own zoning and setback rules',
      'Many waterfront lots along the Loxahatchee River and Intracoastal sit in flood zones that affect elevation and renovation scope',
      'Gated communities such as Admirals Cove and Jonathan\'s Landing add HOA architectural review on top of the town permit',
      'Older block homes often need roof, window and electrical upgrades to meet today\'s Florida Building Code'
    ],
    neighborhoods: ['Admirals Cove', 'Jonathan\'s Landing', 'Loxahatchee Club', 'Jupiter Harbour', 'Abacoa', 'Pennock Point', 'Jupiter River Estates', 'Jupiter Farms'],
    nearby: ['tequesta-fl', 'jupiter-inlet-colony-fl', 'juno-beach-fl', 'palm-beach-gardens-fl', 'jupiter-island-fl'],
    faqs: [
      ['Where is Due North Co. located?', 'Our office is at 201 N US Highway 1, Suite D10 #1098, Jupiter, FL 33477. Jupiter is our home market.'],
      ['Do you build in Jupiter Farms?', 'Yes. Jupiter Farms acreage lots have different site, septic and well considerations than in-town lots, and we plan for those during preconstruction.']
    ]
  },
  {
    slug: 'tequesta-fl',
    name: 'Tequesta',
    county: 'Palm Beach County',
    intro: [
      'Tequesta is a quiet village of established neighborhoods, mature landscaping and waterfront homes along the Loxahatchee River and its canals — just north of our Jupiter office. Many homes here were built decades ago and are ready for a full renovation or a careful rebuild.',
      'Our work in Tequesta is mostly whole-home renovations and new custom homes on existing lots, where respecting the scale of the street matters as much as the finish inside.'
    ],
    considerations: [
      'Permits are reviewed by the Village of Tequesta, which has its own zoning code and building department',
      'Riverfront and canal lots often carry flood-zone elevation requirements that shape renovate-versus-rebuild decisions',
      'Seawalls, docks and lifts on waterfront properties may need separate permits and marine contractors',
      'Tight, established streets make staging, deliveries and neighbor communication part of the plan'
    ],
    neighborhoods: ['Tequesta Country Club', 'Turtle Creek', 'Country Club Point', 'Loxahatchee River waterfront', 'Village canal neighborhoods'],
    nearby: ['jupiter-fl', 'jupiter-island-fl', 'hobe-sound-fl', 'jupiter-inlet-colony-fl'],
    faqs: [
      ['Do you renovate waterfront homes in Tequesta?', 'Yes. Waterfront renovations here usually involve flood-elevation review up front; we work that out before you commit to a scope.'],
      ['Is it worth renovating an older Tequesta home?', 'Often, yes — the lots and locations are hard to replace. We walk the house and give you a straight comparison of renovation versus new construction.']
    ]
  },
  {
    slug: 'jupiter-island-fl',
    name: 'Jupiter Island',
    county: 'Martin County',
    intro: [
      'Jupiter Island is one of the most private residential towns in Florida — large estate lots between the Atlantic and the Intracoastal, with a town government that takes architecture and the island\'s character seriously. Building here is about patience, precision and respect for the review process.',
      'Due North Co. brings the same disciplined planning to Jupiter Island estates that we bring to every project: realistic budgets, a defined schedule and a principal who is on site.'
    ],
    considerations: [
      'The Town of Jupiter Island has its own zoning and architectural review requirements that shape design early',
      'Oceanfront work seaward of Florida\'s Coastal Construction Control Line requires state (FDEP) permitting',
      'High wind exposure and salt air drive material choices for roofing, openings, metals and finishes',
      'Large estate sites need careful logistics, staging and protection of existing landscaping'
    ],
    neighborhoods: ['Oceanfront estates', 'Intracoastal estates', 'South Jupiter Island'],
    nearby: ['tequesta-fl', 'hobe-sound-fl', 'jupiter-fl', 'stuart-fl'],
    faqs: [
      ['Do you build oceanfront homes that need CCCL permits?', 'Yes. Oceanfront work seaward of the Coastal Construction Control Line requires a state permit in addition to the town permit, and we plan that timeline into the schedule.'],
      ['Is Jupiter Island part of Jupiter?', 'No. The Town of Jupiter Island is a separate municipality in Martin County, with its own building and zoning rules.']
    ]
  },
  {
    slug: 'jupiter-inlet-colony-fl',
    name: 'Jupiter Inlet Colony',
    county: 'Palm Beach County',
    intro: [
      'Jupiter Inlet Colony is a small, tightly knit town of a few hundred homes at the mouth of the Jupiter Inlet, right across from the lighthouse. Lots are compact, neighbors are close and nearly every property has water or beach on at least one side.',
      'That makes construction here a game of inches: staging, setbacks, elevations and coastal exposure all need to be solved before work begins.'
    ],
    considerations: [
      'The Town of Jupiter Inlet Colony reviews building and zoning, with its own setback and design rules',
      'Oceanfront lots may require state Coastal Construction Control Line permitting',
      'Compact lots and narrow streets make staging and deliveries a key part of planning',
      'Wind and salt exposure call for coastal-grade materials and hardware'
    ],
    neighborhoods: ['Oceanfront', 'Inlet-front', 'Intracoastal-side homes'],
    nearby: ['jupiter-fl', 'tequesta-fl', 'juno-beach-fl'],
    faqs: [
      ['Do you work on small lots with limited staging?', 'Yes. We plan deliveries, dumpsters and parking around the street and neighbors before demolition begins.'],
      ['Can you renovate rather than rebuild in Jupiter Inlet Colony?', 'Often. It depends on the structure and the flood elevation. We give you a clear comparison of both paths.']
    ]
  },
  {
    slug: 'juno-beach-fl',
    name: 'Juno Beach',
    county: 'Palm Beach County',
    intro: [
      'Juno Beach is a small coastal town between Jupiter and North Palm Beach, known for its quiet beaches and protected sea turtle nesting areas. Homes range from oceanfront single-family to Intracoastal-side properties west of A1A.',
      'We help Juno Beach owners rebuild and renovate homes that hold up to coastal conditions without losing the relaxed character that drew them here.'
    ],
    considerations: [
      'The Town of Juno Beach handles permitting and has its own zoning and height rules',
      'Oceanfront construction may require state Coastal Construction Control Line permits',
      'Sea turtle nesting season brings exterior lighting rules for beachfront properties',
      'Salt air and wind exposure drive choices in windows, doors, roofing and exterior finishes'
    ],
    neighborhoods: ['Oceanfront along A1A', 'West of A1A single-family streets', 'Intracoastal-side homes'],
    nearby: ['jupiter-fl', 'north-palm-beach-fl', 'palm-beach-gardens-fl', 'jupiter-inlet-colony-fl'],
    faqs: [
      ['Do sea turtle lighting rules affect my renovation?', 'For beachfront properties, yes — exterior lighting has to meet turtle-friendly requirements. We account for that in the lighting plan.'],
      ['Do you build new homes in Juno Beach?', 'Yes, along with whole-home renovations. We start with a lot and budget review to confirm what the property can support.']
    ]
  },
  {
    slug: 'palm-beach-gardens-fl',
    name: 'Palm Beach Gardens',
    county: 'Palm Beach County',
    intro: [
      'Palm Beach Gardens is a city of golf communities and private clubs, from established neighborhoods like PGA National to newer communities further west. Many homes here are 20 to 40 years old and in prime locations — strong candidates for whole-home renovation.',
      'Our work in the Gardens is mostly full renovations, kitchens and baths in club communities, and ground-up custom homes on available lots.'
    ],
    considerations: [
      'Permits run through the City of Palm Beach Gardens building department',
      'Most gated and club communities have architectural review boards with their own submittal schedules',
      'Club communities often restrict contractor hours, parking and access — we plan around them',
      'Homes from the 1980s and \'90s frequently need roof, window and system upgrades alongside finishes'
    ],
    neighborhoods: ['PGA National', 'BallenIsles', 'Old Palm', 'Mirasol', 'Frenchman\'s Creek', 'Avenir', 'Palm Beach Gardens Country Club area'],
    nearby: ['jupiter-fl', 'north-palm-beach-fl', 'juno-beach-fl', 'west-palm-beach-fl'],
    faqs: [
      ['Do you work inside gated golf communities?', 'Yes. We handle the HOA or club architectural submittal and coordinate contractor access, hours and parking with the community.'],
      ['Can you renovate a PGA National or BallenIsles home?', 'Yes. Those communities have a lot of homes ready for a full update; we start with a walkthrough and a budget range.']
    ]
  },
  {
    slug: 'north-palm-beach-fl',
    name: 'North Palm Beach',
    county: 'Palm Beach County',
    intro: [
      'North Palm Beach is a village of canals, Intracoastal frontage and mid-century neighborhoods, with ocean access minutes away. Much of its housing dates from the 1950s through the \'70s — great bones and great water, often with dated layouts and systems.',
      'That makes North Palm Beach one of the strongest markets for full-gut renovations and teardown-rebuilds on waterfront lots.'
    ],
    considerations: [
      'The Village of North Palm Beach has its own building department and zoning code',
      'Canal and Intracoastal lots usually carry flood-zone requirements that affect how much of an older home can be renovated',
      'Seawall, dock and lift work may need separate permits',
      'Mid-century homes often need full electrical, plumbing and roof replacement as part of a renovation'
    ],
    neighborhoods: ['Lost Tree Village', 'Old Port Cove', 'Juno Isles', 'Village canal neighborhoods', 'Intracoastal waterfront'],
    nearby: ['juno-beach-fl', 'palm-beach-gardens-fl', 'singer-island-fl', 'jupiter-fl'],
    faqs: [
      ['Should I renovate or rebuild my North Palm Beach canal home?', 'It depends on the existing floor elevation, structure and what you want. We compare both options with real numbers before you decide.'],
      ['Do you handle mid-century renovations?', 'Yes. Mid-century homes here often need structural, electrical and plumbing work behind the finishes, and we plan for that up front.']
    ]
  },
  {
    slug: 'singer-island-fl',
    name: 'Singer Island',
    county: 'Palm Beach County',
    intro: [
      'Singer Island sits between the Atlantic and Lake Worth Lagoon, split between the City of Riviera Beach and the Town of Palm Beach Shores. Oceanfront towers share the island with Intracoastal-side single-family homes, many of them ready for a full update.',
      'We renovate and rebuild single-family homes on the island with coastal exposure and the right municipal permit path planned from day one.'
    ],
    considerations: [
      'Permits go through Riviera Beach or Palm Beach Shores depending on the address',
      'Oceanfront work may need state Coastal Construction Control Line permits',
      'Intracoastal lots typically sit in flood zones that affect renovation scope and elevation',
      'Full coastal exposure means corrosion-resistant hardware and finishes'
    ],
    neighborhoods: ['Palm Beach Isles', 'Palm Beach Shores', 'Ocean Avenue area', 'Intracoastal-side homes'],
    nearby: ['north-palm-beach-fl', 'palm-beach-fl', 'west-palm-beach-fl', 'juno-beach-fl'],
    faqs: [
      ['Which building department covers my Singer Island home?', 'It depends on the address — parts of the island are in Riviera Beach and parts are in the Town of Palm Beach Shores. We confirm the path during preconstruction.'],
      ['Do you renovate homes in Palm Beach Isles?', 'Yes, including whole-home renovations and kitchen and bath remodels.']
    ]
  },
  {
    slug: 'palm-beach-fl',
    name: 'Palm Beach',
    county: 'Palm Beach County',
    intro: [
      'The Town of Palm Beach has some of the most carefully regulated residential construction in the country. Design review, landmark protections and strict rules on how and when construction happens make planning and communication just as important as craftsmanship.',
      'Due North Co. approaches Palm Beach projects with the same discipline we bring to our own developments: budgets built bottom-up, schedules that account for review cycles, and a principal who is accountable from start to finish.'
    ],
    considerations: [
      'Exterior changes typically go through the Town\'s Architectural Commission (ARCOM); landmarked properties go through Landmarks Preservation review',
      'The Town regulates construction hours, staging and certain work during the winter season',
      'Oceanfront properties may require state Coastal Construction Control Line permits',
      'High-end finishes and long lead times call for early procurement'
    ],
    neighborhoods: ['North End', 'Estate Section', 'In-Town', 'Mid-Town', 'South End'],
    nearby: ['west-palm-beach-fl', 'singer-island-fl', 'north-palm-beach-fl'],
    faqs: [
      ['Do you handle ARCOM submittals in Palm Beach?', 'We coordinate with your architect on Architectural Commission submittals and build review cycles into the project schedule.'],
      ['Are there seasonal construction limits in Palm Beach?', 'The Town restricts certain construction activity during the winter season. We plan schedules around the current rules for your property.']
    ]
  },
  {
    slug: 'west-palm-beach-fl',
    name: 'West Palm Beach',
    county: 'Palm Beach County',
    intro: [
      'West Palm Beach has some of the most character-rich residential streets in South Florida — historic districts with 1920s homes, waterfront estates along Flagler Drive, and neighborhoods where old houses are being thoughtfully restored and expanded.',
      'We take on whole-home renovations, additions and new construction in West Palm Beach, with careful attention to the historic review process where it applies.'
    ],
    considerations: [
      'Historic districts such as El Cid, Flamingo Park and Old Northwood require historic preservation review for exterior work',
      'The City of West Palm Beach building department handles permits and inspections',
      'Older homes may need structural, electrical and plumbing upgrades behind the finishes',
      'Waterfront lots along the Intracoastal carry flood-zone requirements'
    ],
    neighborhoods: ['El Cid', 'Flamingo Park', 'Old Northwood', 'Prospect Park', 'South of Southern (SoSo)', 'Northwood Shores'],
    nearby: ['palm-beach-fl', 'palm-beach-gardens-fl', 'singer-island-fl', 'wellington-fl'],
    faqs: [
      ['Do you renovate historic homes in West Palm Beach?', 'Yes. Historic district projects need preservation review for exterior changes; we plan that into the design and schedule.'],
      ['Can you add a second story or addition to an older home?', 'Often, yes, depending on structure and zoning. We start with a feasibility review.']
    ]
  },
  {
    slug: 'hobe-sound-fl',
    name: 'Hobe Sound',
    county: 'Martin County',
    intro: [
      'Hobe Sound keeps a small-town, low-rise feel just north of Jupiter — a mix of golf and river communities, larger lots and access to the Intracoastal and Jupiter Island. It is a natural fit for custom homes and renovations for owners who want space without the density further south.',
      'We build and renovate in Hobe Sound with Martin County\'s permitting and growth rules planned in from the start.'
    ],
    considerations: [
      'Unincorporated Hobe Sound is permitted through Martin County',
      'Martin County\'s comprehensive plan limits building height, which shapes design for larger homes',
      'Larger and wooded lots may involve tree protection, septic or well considerations',
      'Intracoastal-side lots carry flood-zone requirements'
    ],
    neighborhoods: ['Lost Lake', 'Heritage Ridge', 'Hobe Sound Golf Club area', 'Intracoastal-side homes', 'Banner Lake'],
    nearby: ['jupiter-island-fl', 'tequesta-fl', 'stuart-fl', 'palm-city-fl'],
    faqs: [
      ['Who issues permits in Hobe Sound?', 'Most of Hobe Sound is unincorporated, so permits go through Martin County. Jupiter Island, across the water, is a separate town.'],
      ['Do you build custom homes on larger Hobe Sound lots?', 'Yes. We review site, trees, septic and access during preconstruction so the budget reflects the lot.']
    ]
  },
  {
    slug: 'stuart-fl',
    name: 'Stuart',
    county: 'Martin County',
    intro: [
      'Stuart sits where the St. Lucie River meets the Indian River Lagoon, with a walkable historic downtown and waterfront neighborhoods throughout. Owners here value the slower pace — and expect homes built to handle river and coastal conditions.',
      'We take on custom homes, whole-home renovations and development projects in Stuart and nearby Sewall\'s Point.'
    ],
    considerations: [
      'The City of Stuart and Martin County each issue permits depending on the address',
      'Martin County\'s height limits and growth rules shape larger projects',
      'Riverfront and lagoon lots carry flood-zone and shoreline requirements',
      'Sewall\'s Point is a separate town with its own building rules'
    ],
    neighborhoods: ['Sewall\'s Point', 'Downtown Stuart', 'North River Shores', 'Riverland', 'Sailfish Point'],
    nearby: ['palm-city-fl', 'hobe-sound-fl', 'jupiter-island-fl'],
    faqs: [
      ['Do you build in Sewall\'s Point?', 'Yes. Sewall\'s Point is its own town with separate building rules, which we confirm during preconstruction.'],
      ['How far is Stuart from your office?', 'Stuart is a straightforward drive up US-1 or I-95 from our Jupiter office, well within our regular service area.']
    ]
  },
  {
    slug: 'palm-city-fl',
    name: 'Palm City',
    county: 'Martin County',
    intro: [
      'Palm City offers a quieter, more spread-out alternative across the St. Lucie River from Stuart — riverfront communities, golf neighborhoods and acreage in Palm City Farms. It is popular with families and full-time residents who want room for a pool, a shop or a guest house.',
      'We build custom homes and renovate existing homes in Palm City, with site and permitting realities built into the plan.'
    ],
    considerations: [
      'Palm City is unincorporated and permitted through Martin County',
      'Palm City Farms acreage brings septic, well, driveway and site-work planning',
      'Riverfront lots carry flood-zone and shoreline requirements',
      'Gated communities add their own architectural review'
    ],
    neighborhoods: ['Palm City Farms', 'Piper\'s Landing', 'Harbour Ridge', 'Evergreen', 'Riverfront homes along the St. Lucie'],
    nearby: ['stuart-fl', 'hobe-sound-fl', 'jupiter-island-fl'],
    faqs: [
      ['Do you build on Palm City Farms acreage?', 'Yes. Acreage lots need site work, septic and well planning, which we include in early budgeting.'],
      ['Can you add a guest house or detached garage?', 'Often, depending on zoning and lot size. We confirm what is allowed before design.']
    ]
  },
  {
    slug: 'wellington-fl',
    name: 'Wellington',
    county: 'Palm Beach County',
    intro: [
      'Wellington is the equestrian capital of South Florida, with estates, barns and arenas built around the winter show season. Homes here range from golf-community residences to multi-acre equestrian properties.',
      'We build and renovate residences in Wellington for owners who need projects managed tightly around a seasonal calendar.'
    ],
    considerations: [
      'The Village of Wellington handles permitting and has its own zoning code',
      'The Equestrian Preserve Area carries additional zoning and site rules',
      'Projects are often scheduled around the winter show season',
      'Larger sites need drainage, site-work and access planning'
    ],
    neighborhoods: ['Palm Beach Point', 'Grand Prix Village', 'Palm Beach Polo', 'Equestrian Club Estates', 'Olympia'],
    nearby: ['west-palm-beach-fl', 'palm-beach-gardens-fl'],
    faqs: [
      ['Can you finish a renovation before show season?', 'If we start early enough. We build the schedule backward from your move-in date and tell you up front what is realistic.'],
      ['Do you build in the Equestrian Preserve Area?', 'Yes, for residential projects. The Preserve has its own zoning rules, which we review during feasibility.']
    ]
  }
];
