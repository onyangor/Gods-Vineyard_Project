// ============ BIBLE VERSES ============
// The home page shows one "Verse of the week". It changes by itself every week, going down this list.
// To ADD a verse: copy a line and change the text and reference. Add as many as you like.
// To SHOW ONE VERSE until you change it: set pinnedVerse below to its number (0 is the first verse).
// These verses are from the King James Version (public domain). Check the wording if you replace them
// with another translation, because most modern translations are copyrighted.
export const verses = [
  { text: "I am the vine, ye are the branches: He that abideth in me, and I in him, the same bringeth forth much fruit: for without me ye can do nothing.", ref: "John 15:5" },
  { text: "The LORD is my shepherd; I shall not want.", ref: "Psalm 23:1" },
  { text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.", ref: "Proverbs 3:5" },
  { text: "I can do all things through Christ which strengtheneth me.", ref: "Philippians 4:13" },
  { text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.", ref: "Matthew 11:28" },
  { text: "God is our refuge and strength, a very present help in trouble.", ref: "Psalm 46:1" },
  { text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee.", ref: "Isaiah 41:10" },
  { text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.", ref: "John 3:16" },
  { text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.", ref: "Matthew 6:33" },
  { text: "Now faith is the substance of things hoped for, the evidence of things not seen.", ref: "Hebrews 11:1" },
  { text: "Let all your things be done with charity.", ref: "1 Corinthians 16:14" },
  { text: "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.", ref: "Psalm 46:10" },
  { text: "Rejoice evermore. Pray without ceasing. In every thing give thanks: for this is the will of God in Christ Jesus concerning you.", ref: "1 Thessalonians 5:16-18" },
  { text: "And above all these things put on charity, which is the bond of perfectness.", ref: "Colossians 3:14" },
  { text: "The joy of the LORD is your strength.", ref: "Nehemiah 8:10" },
  { text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.", ref: "Isaiah 40:31" },
  { text: "Where two or three are gathered together in my name, there am I in the midst of them.", ref: "Matthew 18:20" },
  { text: "And let us not be weary in well doing: for in due season we shall reap, if we faint not.", ref: "Galatians 6:9" },
  { text: "The LORD is good, a strong hold in the day of trouble; and he knoweth them that trust in him.", ref: "Nahum 1:7" },
  { text: "O give thanks unto the LORD; for he is good: for his mercy endureth for ever.", ref: "Psalm 107:1" },
  { text: "I will bless the LORD at all times: his praise shall continually be in my mouth.", ref: "Psalm 34:1" },
  { text: "For we walk by faith, not by sight.", ref: "2 Corinthians 5:7" },
  { text: "Create in me a clean heart, O God; and renew a right spirit within me.", ref: "Psalm 51:10" },
  { text: "And whatsoever ye do, do it heartily, as to the Lord, and not unto men.", ref: "Colossians 3:23" }
];

export const pinnedVerse = null; // for example 0 to always show the first verse; null = changes weekly

// ---- You do not need to edit below this line ----
export function getVerseOfTheWeek() {
  const weekNumber = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000)); // counts weeks since 1970
  return verses[pinnedVerse ?? weekNumber % verses.length];
}
