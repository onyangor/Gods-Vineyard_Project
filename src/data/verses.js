// ============ BIBLE VERSES ============
// The home page shows one "Verse of the week". It changes by itself every week, going down this list.
// To ADD a verse: copy a line and change the text and reference. Add as many as you like.
// To SHOW ONE VERSE until you change it: set pinnedVerse below to its number (0 is the first verse).
// These verses are from the King James Version (public domain). Check the wording if you replace them
// with another translation, because most modern translations are copyrighted.
export const verses = [

  {
    text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
    ref: "John 3:16"
  },
  {
    text: "For there is hope of a tree, if it be cut down, that it will sprout again, and that the tender branch thereof will not cease.",
    ref: "Job 14:7"
  },
  {
    text: "Though the root thereof wax old in the earth, and the stock thereof die in the ground; Yet through the scent of water it will bud, and bring forth boughs like a plant.",
    ref: "Job 14:8-9"
  },
  {
    text: "For with God nothing shall be impossible.",
    ref: "Luke 1:37"
  },
  {
    text: "But Jesus beheld them, and said unto them, With men this is impossible; but with God all things are possible.",
    ref: "Matthew 19:26"
  },
  {
    text: "And let the beauty of the LORD our God be upon us: and establish thou the work of our hands upon us; yea, the work of our hands establish thou it.",
    ref: "Psalm 90:17"
  },
  {
    text: "Commit thy works unto the LORD, and thy thoughts shall be established.",
    ref: "Proverbs 16:3"
  },
  {
    text: "Whatsoever thy hand findeth to do, do it with thy might.",
    ref: "Ecclesiastes 9:10"
  },
  {
    text: "And God is able to make all grace abound toward you; that ye, always having all sufficiency in all things, may abound to every good work.",
    ref: "2 Corinthians 9:8"
  },
  {
    text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
    ref: "Matthew 6:33"
  },
  {
    text: "The LORD is my shepherd; I shall not want.",
    ref: "Psalm 23:1"
  },
  {
    text: "Being confident of this very thing, that he which hath begun a good work in you will perform it until the day of Jesus Christ.",
    ref: "Philippians 1:6"
  },
  {
    text: "Wait on the LORD: be of good courage, and he shall strengthen thine heart: wait, I say, on the LORD.",
    ref: "Psalm 27:14"
  },
  {
    text: "For ye have need of patience, that, after ye have done the will of God, ye might receive the promise.",
    ref: "Hebrews 10:36"
  },
  {
    text: "The LORD will perfect that which concerneth me: thy mercy, O LORD, endureth for ever: forsake not the works of thine own hands.",
    ref: "Psalm 138:8"
  },
  {
    text: "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
    ref: "Philippians 4:19"
  },
  {
    text: "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
    ref: "Galatians 6:9"
  },
  {
    text: "The steps of a good man are ordered by the LORD: and he delighteth in his way.",
    ref: "Psalm 37:23"
  },
  {
    text: "I can do all things through Christ which strengtheneth me.",
    ref: "Philippians 4:13"
  },
  {
    text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
    ref: "Isaiah 40:31"
  }

];

export const pinnedVerse = null; // for example 0 to always show the first verse; null = changes weekly


// ---- Automatic weekly verse rotation ----
export function getVerseOfTheWeek() {
  const startDate = new Date("2026-12-30T00:00:00+03:00").getTime();
  const oneWeek = 7 * 24 * 60 * 60 * 1000;

  const elapsedWeeks = Math.max(
    0,
    Math.floor((Date.now() - startDate) / oneWeek)
  );

  const selectedIndex = pinnedVerse ?? (elapsedWeeks % verses.length);

  return verses[selectedIndex];
}


/*// ---- You do not need to edit below this line ----
export function getVerseOfTheWeek() {
  const weekNumber = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000)); // counts weeks since 1970
  return verses[pinnedVerse ?? weekNumber % verses.length];
}*/
