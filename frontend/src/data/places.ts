// Only put real scores and real quotes in here. Leave out anything we don't have yet.
export interface Review {
  stars: number; // out of 5, decimals are fine
  by: string; // "Michael", or "12 members" once it's a group average
  canWork?: boolean;
  canTalk?: boolean; // easy to hear each other
  scores?: { laptops: number; vibe: number; beer: number; talking: number }; // 0 to 100
  quotes?: { text: string; by: string }[]; // only with the person's okay
  treated?: boolean; // they bought us a round, so the card says so
}

export interface Place {
  name: string;
  mark: string; // letters on the coaster until we have the brewery's own logo
  logo?: string; // their logo file, once they've sent it to us
  address: string;
  about: string;
  pick?: { beer: string; by: string }; // one member's favorite
  url?: string;
  closed?: boolean; // last checked December 24, 2026
  review?: Review;
  lat: number;
  lng: number;
}

export const places: Place[] = [
  { name: "Revolution Brewing Taproom", about: "Chicago's largest independent brewery. The taproom is inside the brewery itself.", pick: { beer: "Anti-Hero, the green one", by: "Michael" }, review: { stars: 5, by: "Michael", canWork: true, canTalk: true }, mark: "RB", address: "3340 N Kedzie Ave", url: "https://revbrew.com/visit/brewery", lat: 41.9428, lng: -87.7083 },
  { name: "Metropolitan Brewing", review: { stars: 4.6, by: "Michael", canWork: true, canTalk: true, quotes: [{ text: "The beer's really yummy. Ambiance was great. They're closed down now, so that's kind of sad.", by: "Michael" }] }, about: "Known for its German-style lagers. It closed in 2023.", mark: "MB", address: "3057 N Rockwell St", closed: true, lat: 41.9362, lng: -87.6943 },
  { name: "Navigator Taproom", review: { stars: 4.5, by: "Michael" }, about: "You poured your own beer from a wall of taps. It has closed.", mark: "NT", address: "2211 N Milwaukee Ave", closed: true, lat: 41.9214, lng: -87.6975 },
  { name: "Ravinia Brewing Company", about: "A Logan Square taproom that also did tacos. It closed in 2024.", mark: "RV", address: "2601 W Diversey Ave", closed: true, lat: 41.9319, lng: -87.6969 },
  { name: "Sleeping Village", about: "A bar and live music venue on Belmont. Michael says it was nice.", mark: "SV", address: "3734 W Belmont Ave", url: "https://sleeping-village.com/", lat: 41.9395, lng: -87.7219 },
  { name: "Pilot Project Brewing", about: "A brewery that helps new beer brands get off the ground.", mark: "PP", address: "2140 N Milwaukee Ave", url: "https://www.pilotprojectbrewing.com/", lat: 41.919956, lng: -87.6928755 },
  { name: "Off Color Brewing, The Mousetrap", about: "Off Color's taproom, with beer styles you don't see everywhere.", mark: "OC", address: "1460 N Kingsbury St", url: "https://www.offcolorbrewing.com/", lat: 41.907476, lng: -87.651148 },
  { name: "Hop Butcher For The World", about: "A small taproom from a brewery known for its hazy IPAs.", mark: "HB", address: "4257 N Lincoln Ave", url: "https://www.hopbutcher.com/", lat: 41.95937, lng: -87.682137 },
  { name: "Solemn Oath Brewery Still Life", about: "The Chicago taproom of a brewery that started in Naperville.", mark: "SO", address: "2919 W Armitage Ave", url: "https://www.solemnoathstilllife.com/", lat: 41.91742, lng: -87.70009 },
  { name: "Surge Coffee Bar & Billiards", about: "Pool tables, coffee and a bar.", mark: "SB", address: "3241 W Montrose Ave", url: "https://surgebilliards.com/", lat: 41.96085, lng: -87.70993 },
  { name: "First Ascent Avondale", about: "A climbing gym. Yes, we went climbing.", mark: "FA", address: "3516 N Spaulding Ave", url: "https://faclimbing.com/chicago", lat: 41.94513, lng: -87.7102 },
  { name: "Spiteful Brewing Tap Room", about: "A neighborhood taproom on Balmoral.", mark: "SP", address: "2024 W Balmoral Ave", url: "https://www.spitefulbrewing.com/", lat: 41.979858, lng: -87.680458 },
  { name: "Hopleaf", about: "A Clark Street bar with a long list of Belgian beer and a full kitchen.", mark: "HL", address: "5148 N Clark St", url: "https://www.hopleafbar.com/", lat: 41.9758188, lng: -87.6685536 },
  { name: "Bungalow by Middle Brow", about: "Pizza, bread and house beer, all under one roof.", mark: "BG", address: "2840 W Armitage Ave", url: "https://www.middlebrowbeer.com/", lat: 41.9177233, lng: -87.6988825 },
  { name: "ERIS Brewery and Cider House", about: "A brewpub that makes its own cider as well as beer.", mark: "ER", address: "4240 W Irving Park Rd", url: "https://www.erischicago.com/", lat: 41.9538493, lng: -87.7342629 },
  { name: "Maplewood Brewery", about: "A brewery and distillery, with food too.", mark: "MW", address: "2717 N Maplewood Ave", url: "https://maplewoodbrew.com/", lat: 41.9308446, lng: -87.6911398 },
  { name: "Burning Bush Brewery", about: "A brewery with a patio by the river.", mark: "BU", address: "4014 N Rockwell St", url: "https://www.burningbushbrewery.com/", lat: 41.9545903, lng: -87.6934383 },
  { name: "Cultivate by Forbidden Root", about: "A brewpub that brewed with herbs, flowers and spices. It has closed.", mark: "CU", address: "4710 N Ravenswood Ave", closed: true, lat: 41.9676024, lng: -87.6749325 },
  { name: "Good Times Brewery", about: "A brewpub on Broadway with a full kitchen.", mark: "GT", address: "3827 N Broadway", url: "https://gtbchicago.com/", lat: 41.952175, lng: -87.649559 },
  // Out by O'Hare, off the left edge of the map
  { name: "Short Fuse Brewing", about: "Beer and barbecue out by O'Hare. It closed in 2026.", mark: "SF", address: "5000 N River Rd, Schiller Park", closed: true, lat: 41.96989, lng: -87.86227 },
];

// The private preview adds made-up percentages and a stand-in quote, clearly labeled, so we can see the design.
// The real site never does.
export const SAMPLE = import.meta.env.VITE_SAMPLE === "1";
if (SAMPLE) {
  places[0].review = {
    ...places[0].review!, scores: { laptops: 90, vibe: 95, beer: 90, talking: 90 },
    quotes: [{ text: "A member's real words go here.", by: "Name, what they do" }],
  };
}
