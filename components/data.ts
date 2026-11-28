export const WEDDING_DATE = "2026-12-02T19:00:00+05:30";

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const AGRA = "NP Palace, 56 Police Lines Road, North Idgah Colony, Agra";
const JODHPUR = "Jodhpur Resort Garden, Pal Chopansi, Bypass Road, Dali Bai Mandir, Near Vaishali Township, Jodhpur";

export const days = [
  { date: "2026-11-29", num: "29", mon: "Nov", wk: "Sunday", city: "Agra" },
  { date: "2026-12-01", num: "01", mon: "Dec", wk: "Tuesday", city: "Jodhpur" },
  { date: "2026-12-02", num: "02", mon: "Dec", wk: "Wednesday", city: "Jodhpur" },
] as const;

export const events = [
  { day: 0, t: "5:00", ap: "PM", title: "Beharana Sahab", venue: "NP Palace, Agra", note: "56, Police Lines Road, North Idgah Colony, Agra (U.P.)", start: "2026-11-29T17:00:00+05:30", hrs: 3, loc: AGRA, map: maps(AGRA) },
  { day: 0, t: "8:00", ap: "PM", title: "Dinner", venue: "NP Palace, Agra", note: "An evening of good food, family and blessings.", start: "2026-11-29T20:00:00+05:30", hrs: 3, loc: AGRA, map: maps(AGRA) },
  { day: 1, t: "7:00", ap: "PM", title: "Ring Ceremony & Sangeet", venue: "Jodhpur Resort Garden", note: "Pal Chopansi, Bypass Road, Dali Bai Mandir, Near Vaishali Township, Jodhpur", start: "2026-12-01T19:00:00+05:30", hrs: 4, loc: JODHPUR, map: maps(JODHPUR) },
  { day: 2, t: "10:00", ap: "AM", title: "Haldi Ceremony", venue: "Jodhpur Resort Garden", note: "Turmeric, laughter and a lot of yellow.", start: "2026-12-02T10:00:00+05:30", hrs: 3, loc: JODHPUR, map: maps(JODHPUR) },
  { day: 2, t: "7:00", ap: "PM", title: "Wedding Ceremony", venue: "Jodhpur Resort Garden", note: "The sacred vows of Teena & Hitesh.", start: "2026-12-02T19:00:00+05:30", hrs: 4, loc: JODHPUR, map: maps(JODHPUR) },
] as const;

const P = { w: 999, h: 1500 }, L = { w: 1800, h: 1199 };
export const photos = [
  { src: "arch2", alt: "Teena and Hitesh framed by a palace arch", ...P },
  { src: "palace", alt: "An embrace in front of the palace", ...L },
  { src: "sunset", alt: "Hand in hand at golden hour", ...P },
  { src: "bike2", alt: "Dancing beside the bike", ...P },
  { src: "lake", alt: "Hand in hand by the lake", ...L },
  { src: "close", alt: "Forehead to forehead", ...P },
  { src: "auto", alt: "Fun in the old city lanes", ...P },
  { src: "sparkler", alt: "Sparklers in the night", ...L },
  { src: "fire2", alt: "Laughing by the bonfire", ...P },
  { src: "hills", alt: "Strolling through the hills", ...P },
  { src: "terrace1", alt: "A quiet moment on the terrace", ...P },
  { src: "fire1", alt: "Warm by the fire", ...P },
  { src: "arch1", alt: "Under the carved arch", ...P },
  { src: "bike1", alt: "Together on the hilltop", ...P },
  { src: "terrace2", alt: "Nose to nose", ...P },
] as const;

export const family = [
  { title: "Bua & Fufa", names: ["Jassi & Lt. Sh. Preetam Lalwani", "Memu & Gordan Das Fudani", "Jaya & Chetan Das Bulani"] },
  { title: "Special Request", names: ["Kavita & Monu Manglani", "Lata & Lucky Harplani", "Pinky & Manoj Tirthani", "Kanchan & Rocky Thawani"] },
  { title: "With Best Compliments From", names: ["Arjundas, Vijay Kumar", "Puran Chand, Chetan Das", "Suresh, Shyam, Sunil, Prakash", "Ashok (Ashu), Rakesh (Somu)", "Rupesh, Piyush & All Babani Family"] },
] as const;

export const contact = {
  address: "14-15, Ashok Vihar, Phase-3, Kedar Nagar, Near Prithvinath Mandir, Shahganj, Agra",
  phones: [["87911 62327", "8791162327"], ["94560 49644", "9456049644"]],
} as const;
