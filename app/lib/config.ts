// ✏️ INGA MATTHUNGA — ellam inga edit pannina podhum!

// youtube: full YouTube link-a (illa 11-character video ID-a) paste pannunga
export type Song = { title: string; artist: string; youtube: string };

export const config = {
  name: "Anu",
  nickname: "Sandakari",
  from: "Sai",

  // Format: YYYY-MM-DDTHH:mm:ss (avanga device local time). Naalaiku Dec 18, 2026 12:00 AM
  birthday: "2026-12-18T00:00:00",

  // Avaloda photo -> public/images/her.jpg
  mainPhoto: "/img-1.jpg",

  photos: [
  "/img-1.jpg",
  "/img-2.jpg",
  "/img-3.jpg",
],

  // 4 love songs. YouTube-la song name search panni, link-a copy panni "youtube"-la paste pannunga.
  songs: [
    { title: "yen endral un piranthanal", artist: "Bombay Jayashri · Minnale", youtube: "https://youtu.be/UWpyWhgrYC8?si=DWamTM3OHVzq-5az" },
    { title: "Nenjukkul Peidhidum", artist: "Hariharan · Vaaranam Aayiram", youtube: "https://youtu.be/FzLpP8VBC6E?si=-x2iacbIKFp1UvOP" },
    { title: "Kannazhaga", artist: "Dhanush, Shruti Haasan · 3", youtube: "https://youtu.be/0tX2ck4Rmzk?si=Nm_3dB7diuL2anY7" },
  ] as Song[],

  teaser: "Innum konja neram dhaan... ennoda chellathuku oru chinna surprise waiting 💌",
  title: "Happy Birthday",

message: [
  "Un kooda pesuna konja nerathula sanda vandhudum... aana andha sanda illama ennaala irukka mudiyadhu. 😅❤️",

  "Nee oru periya sandakari dhaan... enna kovapaduthuradhulayum, enna torture panradhulayum unnai adichikka aale illa. Aana enakku romba pidicha aalum neethaan.",

  "Namma rendu perum evlo sanda potalum, konja nerathula marubadiyum pesanum nu thonum. Yenna, un mela irukkura paasam namma sanda vida romba perusu.",

  "Indha birthday-ku naan kekkuradhu ore oru vishayam... Eppovum ippadiye en kooda sanda pottu, sirichu, enna thittikitte iru. Unna evlo kalaichalum, evlo sanda potalum, unna enakku romba pidikkum di, en sandakari. Happy Birthday! ❤️🫂"
],
};