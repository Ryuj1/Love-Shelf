/*
  ===========================================================
  EDIT THIS FILE TO MAKE THE SITE YOURS
  ===========================================================
  This is the only file you should need to touch to personalize
  everything. Nothing here is code logic — just words.

  CONFIG
  ------
  title    → the big heading at the top (HTML allowed, e.g. <em>)
  subtitle → the line underneath it
  signOff  → printed at the bottom of every letter

  LETTERS
  -------
  An array of envelopes. Each one has:
    tag  → the little label on the envelope ("what it's for")
    body → the actual letter text — write it like you're talking to her

  Add or remove entries freely. The shelf lays itself out
  automatically no matter how many you have.
  ===========================================================
*/

const CONFIG = {
  title: `A shelf full of <em>love letters</em>`,
  subtitle: `Six little envelopes, six little reasons. Pull one down whenever you need it.`,
  signOff: `— yours, always ~ keannu`
};

const LETTERS = [
  {
    tag: "For your bad days",
    body: `    I know today may have been a difficult day for you, and I just want you to know that I'm thinking of you. I may not fully understand everything you're going through, but I hope you remember that bad days don't last forever.
    Please don't be too hard on yourself. It's okay to feel tired, disappointed, or overwhelmed sometimes. You've already made it through so many challenges before, and I believe you'll get through this one too.`
  },
  {
    tag: "For no reason at all",
    body: `I didn't need an occasion to write this. I just wanted you to open something in the middle of an ordinary day and be reminded that you're loved, plainly and without conditions, exactly as you are right now.`
  },
  {
    tag: "For when you're far away",
    body: `Distance is just the space our thoughts have to travel a little further to find each other — and mine always find you. Wherever you are reading this, some part of me is right there with you.`
  },
  {
    tag: "For 2am thoughts",
    body: `If you're wide awake and your mind won't slow down, borrow some of my calm for a minute. You don't have to have it all figured out tonight. Just breathe. Tomorrow can wait for you.`
  },
  {
    tag: "For when you forget how amazing you are",
    body: `It happens to everyone — the world gets loud and you lose sight of yourself for a moment. So here's your reminder: you are kind in a way that isn't easy, funny without trying, and loved more than you know.`
  },
  {
    tag: "For always",
    body: `Some feelings don't need a special day. This one's simple: I love you. Not just today, not just when it's easy — always. Keep this one on the shelf for whenever you need to hear it again.`
  }
];
