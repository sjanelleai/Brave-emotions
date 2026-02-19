export type ResponseType = "passive" | "aggressive" | "brave";

export type ScenarioOption = {
  type: ResponseType;
  text: string;
};

export type Scenario = {
  id: string;
  text: string;
  context: string;
  options: ScenarioOption[];
  whyBrave: string;
  braveScript: string;
};

export const scenarios: Scenario[] = [
  {
    id: "controller_grab",
    text: "Someone grabs your toy.",
    context: "You're playing with your favorite toy and another kid takes it from your hands.",
    options: [
      { type: "passive", text: "Okay... fine." },
      { type: "aggressive", text: "GIVE IT BACK!" },
      { type: "brave", text: "I was using that. Please stop." },
    ],
    whyBrave: "Brave words are calm and clear. They help people listen without starting a fight.",
    braveScript: "I was using that. Please give it back.",
  },
  {
    id: "name_calling",
    text: "Someone calls you a mean name.",
    context: "A kid at school says something hurtful about you in front of others.",
    options: [
      { type: "passive", text: "...(stay quiet)" },
      { type: "aggressive", text: "You're mean!" },
      { type: "brave", text: "Don't call me that. Stop." },
    ],
    whyBrave: "You set a boundary without being mean back. That takes real courage.",
    braveScript: "That's not okay. Please don't call me that.",
  },
  {
    id: "cutting_line",
    text: "Someone cuts in front of you in line.",
    context: "You've been waiting your turn, and someone pushes in front of you.",
    options: [
      { type: "passive", text: "I guess I'll wait longer..." },
      { type: "aggressive", text: "HEY! Move it!" },
      { type: "brave", text: "Excuse me, I was next in line." },
    ],
    whyBrave: "Speaking up politely shows you respect yourself and others at the same time.",
    braveScript: "Excuse me, I was here first. Can you please go to the back?",
  },
  {
    id: "left_out",
    text: "Your friends won't let you play.",
    context: "A group of kids you know says you can't join their game.",
    options: [
      { type: "passive", text: "Okay... (walk away sad)" },
      { type: "aggressive", text: "Fine! I don't want to play anyway!" },
      { type: "brave", text: "That hurts my feelings. Can I join next round?" },
    ],
    whyBrave: "Sharing your feelings honestly takes bravery, and it gives others a chance to make it right.",
    braveScript: "It hurts when I'm left out. Can I play with you next time?",
  },
  {
    id: "blamed_unfairly",
    text: "Someone says you did something you didn't do.",
    context: "A kid tells the teacher you broke something, but it wasn't you.",
    options: [
      { type: "passive", text: "...(say nothing)" },
      { type: "aggressive", text: "LIAR! You did it!" },
      { type: "brave", text: "That wasn't me. I'd like to explain." },
    ],
    whyBrave: "Standing up for the truth calmly helps grown-ups see what really happened.",
    braveScript: "That wasn't me. Can I share what I saw?",
  },
  {
    id: "sibling_bother",
    text: "Your brother or sister keeps bugging you.",
    context: "You're trying to do something and your sibling won't stop bothering you.",
    options: [
      { type: "passive", text: "...(try to ignore it)" },
      { type: "aggressive", text: "STOP IT! Leave me alone!" },
      { type: "brave", text: "I need some space right now, please." },
    ],
    whyBrave: "Asking for space calmly is brave because it tells others what you need without hurting them.",
    braveScript: "I need a few minutes alone. Can you come back later?",
  },
  {
    id: "someone_crying",
    text: "You see someone being picked on.",
    context: "A kid is being teased by others and looks really sad.",
    options: [
      { type: "passive", text: "...(pretend you didn't see)" },
      { type: "aggressive", text: "HEY! Leave them alone or else!" },
      { type: "brave", text: "That's not cool. Hey, want to sit with me?" },
    ],
    whyBrave: "Standing up for someone else is one of the bravest things you can do. You don't need to fight \u2014 just be kind.",
    braveScript: "That's not okay. Come on, you can hang out with me.",
  },
  {
    id: "mistake_made",
    text: "You accidentally break something.",
    context: "You knocked over a glass and it broke. A grown-up is nearby.",
    options: [
      { type: "passive", text: "...(hide it and walk away)" },
      { type: "aggressive", text: "It's not my fault!" },
      { type: "brave", text: "I'm sorry, I broke it. Can I help clean up?" },
    ],
    whyBrave: "Owning your mistakes and offering to fix them shows real maturity and courage.",
    braveScript: "I'm sorry. It was an accident. How can I help?",
  },
  {
    id: "sharing_pressure",
    text: "Someone says you have to share right now.",
    context: "You're in the middle of using something and another kid demands you share immediately.",
    options: [
      { type: "passive", text: "Okay... here." },
      { type: "aggressive", text: "NO! It's mine!" },
      { type: "brave", text: "I'll share when I'm done. You can have it next." },
    ],
    whyBrave: "It's okay to finish what you're doing. Brave words let others know your plan so they can wait.",
    braveScript: "I'm almost done. You can use it right after me.",
  },
  {
    id: "scared_new",
    text: "You're scared to try something new.",
    context: "Everyone else seems to know what they're doing, and you feel nervous.",
    options: [
      { type: "passive", text: "I can't do it..." },
      { type: "aggressive", text: "This is stupid!" },
      { type: "brave", text: "I'm nervous, but I'll try my best." },
    ],
    whyBrave: "Telling yourself you can try \u2014 even when scared \u2014 is what brave really means.",
    braveScript: "I feel nervous, but I'm going to try anyway.",
  },
];
