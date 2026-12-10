/* Edit this file to change events and photos. All details here are SAMPLE data. */
const FEST_DATE = "2027-02-19T10:00:00+05:30";

const EVENTS = [
  { id: "singing", name: "Sur Sangam (Solo Singing)", category: "Music", icon: "🎤", day: "19 Feb", time: "11:00 AM", venue: "Main Auditorium", team: "Solo", fee: 100, prize: "₹5,000",
    about: "Show your voice in classical, Bollywood or western style.", rules: ["Time limit: 4 minutes", "Karaoke track must be submitted a day before", "Judged on pitch, rhythm and expression"] },
  { id: "bands", name: "Battle of Bands", category: "Music", icon: "🎸", day: "20 Feb", time: "5:00 PM", venue: "Open Air Stage", team: "4 to 8 members", fee: 500, prize: "₹20,000",
    about: "College bands face off live on the big stage.", rules: ["Time limit: 12 minutes including setup", "Drum kit is provided", "At least one live instrument is required"] },
  { id: "groupdance", name: "Thirkan (Group Dance)", category: "Dance", icon: "💃", day: "19 Feb", time: "3:00 PM", venue: "Open Air Stage", team: "6 to 15 members", fee: 400, prize: "₹15,000",
    about: "Folk, hip-hop or fusion: bring your best crew.", rules: ["Time limit: 7 minutes", "Props allowed, fire and water are not", "Judged on sync, choreography and costume"] },
  { id: "solodance", name: "Solo Dance", category: "Dance", icon: "🕺", day: "20 Feb", time: "11:00 AM", venue: "Main Auditorium", team: "Solo", fee: 100, prize: "₹5,000",
    about: "One performer, one spotlight, any dance form.", rules: ["Time limit: 4 minutes", "Submit your track in MP3 format", "Decent costume is mandatory"] },
  { id: "natak", name: "Nukkad Natak", category: "Drama", icon: "🎭", day: "19 Feb", time: "12:30 PM", venue: "Central Lawn", team: "8 to 20 members", fee: 300, prize: "₹10,000",
    about: "Street plays that speak about real social issues.", rules: ["Time limit: 15 minutes", "No microphones", "Script must not target any community or person"] },
  { id: "fashion", name: "Fashion Show", category: "Fashion", icon: "👗", day: "20 Feb", time: "7:00 PM", venue: "Open Air Stage", team: "8 to 16 members", fee: 600, prize: "₹18,000",
    about: "Theme-based ramp walk with your own designs.", rules: ["Time limit: 10 minutes", "Theme must be told at registration", "Judged on theme, styling and confidence"] },
  { id: "rangoli", name: "Rangoli Making", category: "Art", icon: "🎨", day: "19 Feb", time: "10:30 AM", venue: "Academic Block Foyer", team: "2 members", fee: 100, prize: "₹3,000",
    about: "Fill the floor with colour and creativity.", rules: ["Time limit: 2 hours", "Bring your own colours", "Stencils are not allowed"] },
  { id: "poetry", name: "Open Mic Poetry", category: "Literary", icon: "✍️", day: "20 Feb", time: "2:00 PM", venue: "Seminar Hall", team: "Solo", fee: 50, prize: "₹3,000",
    about: "Recite your own poetry in Hindi or English.", rules: ["Time limit: 3 minutes", "Original work only", "No offensive language"] }
];

/* To use real photos: put them in this folder with these file names (photo1.jpg ...). */
const PHOTOS = [
  { file: "photo1.jpg", title: "Opening ceremony", icon: "🪔" },
  { file: "photo2.jpg", title: "Live band night", icon: "🎸" },
  { file: "photo3.jpg", title: "Group dance", icon: "💃" },
  { file: "photo4.jpg", title: "Street play", icon: "🎭" },
  { file: "photo5.jpg", title: "Rangoli corner", icon: "🎨" },
  { file: "photo6.jpg", title: "Fashion ramp", icon: "✨" },
  { file: "photo7.jpg", title: "Food stalls", icon: "🍜" },
  { file: "photo8.jpg", title: "Prize distribution", icon: "🏆" }
];

const COLORS = [
  "linear-gradient(135deg,#ff3d81,#7b2ff7)",
  "linear-gradient(135deg,#ff9f1c,#ff3d81)",
  "linear-gradient(135deg,#2ee6c5,#2563eb)",
  "linear-gradient(135deg,#7b2ff7,#2ee6c5)"
];
