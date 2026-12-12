const splashMessages: string[] = [
  "Made in human",
  "100% Organic",
  "100% Numeric",
  "How can I be adopted when I have a twin sister ?",
  "Congolexicomatisation",
  "Made with real code",
  "Maintenance free",
  "The one in front of the gun lives forever",
  "Won't ever be totally finished",
  "Hi",
  "Cool people will stay",
  "There's lots of way to say the same thing",
  "Fall Seven Times, Stand Up Eight",
  "we might be cooked ngl",
  "Stay curious",
  "Never stop learning",
  "idk brah",
  "goddayum",
  "`; DELETE FROM user WHERE 1 = 1;-- ",
  "i use arch btw",
  "Scientists reveal the Hi",
  "uhh I-I wore a tie",
  "Nobody move - there's blood on the floor",
  "Isn't it iron pick",
  "Only love never hesitates",
  "J'ai deux passions",
  "Cupid hit me, Cupid hit me with precision",
  "stay silly",
  "and that's a wrap",
  "Remember old dude from 2019?",
  "and the weather's so breezy",
  "Yo, there's a message?",
];

function isCurrentDate(
  month: number,
  day: number,
  now: Date = new Date(),
): boolean {
  return now.getMonth() === month && now.getDate() === day;
}

export function getSplashText(): string {
  if (
    // Christmas
    isCurrentDate(11, 25)
  ) {
    return "Merry Christmas!";
  } // Halloween
  else if (isCurrentDate(9, 31)) {
    return "Trick or treats!";
  } // Bday
  else if (isCurrentDate(3, 3)) {
    return "Happy birthday to me!";
  } // Valentines
  else if (isCurrentDate(1, 14)) {
    return "ily 2 <3";
  }
  const ind: number = Math.floor(Math.random() * splashMessages.length);
  const result: string = splashMessages[ind];
  return `${result}!`;
}
