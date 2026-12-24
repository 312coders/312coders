export interface Place {
  name: string;
  lat: number;
  lng: number;
}

export const places: Place[] = [
  { name: "Revolution Brewing Taproom", lat: 41.9428, lng: -87.7083 },
  { name: "Metropolitan Brewing", lat: 41.9362, lng: -87.6943 },
  { name: "Navigator Taproom", lat: 41.9214, lng: -87.6975 },
  { name: "Ravinia Brewing Company", lat: 41.9319, lng: -87.6969 },
  { name: "Sleeping Village", lat: 41.9395, lng: -87.7219 },
  { name: "Pilot Project Brewing", lat: 41.919956, lng: -87.6928755 },
  { name: "Off Color Brewing, The Mousetrap", lat: 41.907476, lng: -87.651148 },
  { name: "Hop Butcher For The World", lat: 41.95937, lng: -87.682137 },
  { name: "Solemn Oath Brewery Still Life", lat: 41.91742, lng: -87.70009 },
  { name: "Surge Coffee Bar & Billiards", lat: 41.96085, lng: -87.70993 },
  { name: "First Ascent Avondale", lat: 41.94513, lng: -87.7102 },
  { name: "Spiteful Brewing Tap Room", lat: 41.979858, lng: -87.680458 },
  { name: "Hopleaf", lat: 41.9758188, lng: -87.6685536 },
  { name: "Bungalow by Middle Brow", lat: 41.9177233, lng: -87.6988825 },
  { name: "ERIS Brewery and Cider House", lat: 41.9538493, lng: -87.7342629 },
  { name: "Maplewood Brewery", lat: 41.9308446, lng: -87.6911398 },
  { name: "Burning Bush Brewery", lat: 41.9545903, lng: -87.6934383 },
  { name: "Cultivate by Forbidden Root", lat: 41.9676024, lng: -87.6749325 },
  { name: "Good Times Brewery", lat: 41.952175, lng: -87.649559 },
  // Out by O'Hare, off the left edge of the map
  { name: "Short Fuse Brewing", lat: 41.96989, lng: -87.86227 },
];
