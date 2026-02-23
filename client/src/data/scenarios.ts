export type Role = "hurt" | "powerful";
export type ResponseType = "passive" | "aggressive" | "brave";

export type ScenarioOption = {
  type: ResponseType;
  text: string;
};

export type Scenario = {
  id: string;
  prompt: string;
  options: ScenarioOption[];
  whyBrave: string;
  reflections: { hurt: string[]; powerful: string[] };
  leadershipQuestion: string;
};

export const scenarios: Scenario[] = [
  {
    id: "toy_grab",
    prompt: "Someone grabs the toy you were using.",
    options: [
      { type: "passive", text: "Okay… fine." },
      { type: "aggressive", text: "Give it back NOW!" },
      { type: "brave", text: "I was using that. Please stop." }
    ],
    whyBrave: "Brave words are calm and clear. They help people listen.",
    reflections: {
      hurt: [
        "What are you feeling right now?",
        "What calm words could you use?",
        "What would strong sound like?"
      ],
      powerful: [
        "How would it feel if someone did that to you?",
        "What would a fair leader do?",
        "How can you share power kindly?"
      ]
    },
    leadershipQuestion: "What kind of brother or friend do you want to be?"
  },
  {
    id: "name_calling",
    prompt: "Someone calls you a mean name.",
    options: [
      { type: "passive", text: "…stay quiet." },
      { type: "aggressive", text: "You're mean!" },
      { type: "brave", text: "Don't call me that. Stop." }
    ],
    whyBrave: "A clear boundary helps people understand you.",
    reflections: {
      hurt: [
        "Did that hurt your feelings?",
        "What brave words can you say?",
        "How can you keep your voice calm?"
      ],
      powerful: [
        "How do words land on other people?",
        "What would kindness sound like?",
        "How can you fix it if you were unkind?"
      ]
    },
    leadershipQuestion: "How can you be strong without being mean?"
  },
  {
    id: "left_out",
    prompt: "Kids start playing without you.",
    options: [
      { type: "passive", text: "Walk away." },
      { type: "aggressive", text: "That's not fair!" },
      { type: "brave", text: "Can I join too?" }
    ],
    whyBrave: "Brave words invite connection without fighting.",
    reflections: {
      hurt: [
        "How does being left out feel?",
        "What can you ask in a calm way?",
        "What helps you feel confident?"
      ],
      powerful: [
        "How does it feel to include someone?",
        "What would a fair leader do?",
        "How can you make room for others?"
      ]
    },
    leadershipQuestion: "How do leaders help people belong?"
  },
  {
    id: "game_turn",
    prompt: "You both want the next turn in a game.",
    options: [
      { type: "passive", text: "You go." },
      { type: "aggressive", text: "It's MY turn!" },
      { type: "brave", text: "Let's take turns." }
    ],
    whyBrave: "Fair solutions keep games fun and friendships strong.",
    reflections: {
      hurt: [
        "What feels unfair right now?",
        "What is a fair plan?",
        "What brave words can solve it?"
      ],
      powerful: [
        "Is it fair if you always go first?",
        "What would sharing look like?",
        "How can you make the game fun for both?"
      ]
    },
    leadershipQuestion: "How can both of you win together?"
  },
  {
    id: "interrupted",
    prompt: "Someone interrupts you while you talk.",
    options: [
      { type: "passive", text: "Stop talking." },
      { type: "aggressive", text: "Hey! Stop!" },
      { type: "brave", text: "I wasn't done yet." }
    ],
    whyBrave: "Calm words help people respect your voice.",
    reflections: {
      hurt: [
        "Did you feel heard?",
        "What brave sentence can you use?",
        "How can you stay steady?"
      ],
      powerful: [
        "Do you notice when you interrupt?",
        "What does listening look like?",
        "How can you show respect next time?"
      ]
    },
    leadershipQuestion: "How do leaders make people feel heard?"
  },
  {
    id: "laughed_at",
    prompt: "Someone laughs when you make a mistake.",
    options: [
      { type: "passive", text: "Pretend it's fine." },
      { type: "aggressive", text: "Shut up!" },
      { type: "brave", text: "That hurt my feelings." }
    ],
    whyBrave: "Honest words can stop teasing without starting a fight.",
    reflections: {
      hurt: [
        "What did you feel in your body?",
        "What brave words can you say?",
        "How can you keep your calm?"
      ],
      powerful: [
        "Have you laughed at someone before?",
        "What would repair look like?",
        "How can you be kind when others mess up?"
      ]
    },
    leadershipQuestion: "How do leaders treat mistakes?"
  },
  {
    id: "rule_break",
    prompt: "Someone breaks the rules during a game.",
    options: [
      { type: "passive", text: "Let it go." },
      { type: "aggressive", text: "You cheated!" },
      { type: "brave", text: "That wasn't the rule. Let's fix it." }
    ],
    whyBrave: "Brave words protect fairness without attacking.",
    reflections: {
      hurt: [
        "What feels unfair?",
        "What calm words could fix it?",
        "What is a fair solution?"
      ],
      powerful: [
        "Why do rules matter?",
        "How can you admit a mistake?",
        "What would honesty sound like?"
      ]
    },
    leadershipQuestion: "How do leaders keep things fair?"
  },
  {
    id: "cut_in_line",
    prompt: "Someone cuts in front of you in line.",
    options: [
      { type: "passive", text: "Stay quiet." },
      { type: "aggressive", text: "Move!" },
      { type: "brave", text: "I was next. Please go behind me." }
    ],
    whyBrave: "Simple, calm words can protect your turn.",
    reflections: {
      hurt: [
        "What are you feeling right now?",
        "What brave words can you use?",
        "How can you keep your voice calm?"
      ],
      powerful: [
        "How does it feel to be cut?",
        "What does fairness look like?",
        "How can you fix it kindly?"
      ]
    },
    leadershipQuestion: "How do leaders respect turns?"
  },
  {
    id: "bump_no_sorry",
    prompt: "Someone bumps you and doesn't say sorry.",
    options: [
      { type: "passive", text: "Walk away." },
      { type: "aggressive", text: "Watch it!" },
      { type: "brave", text: "That hurt. Please be careful." }
    ],
    whyBrave: "Brave words are clear and kind at the same time.",
    reflections: {
      hurt: [
        "What did you feel?",
        "What words help you stay calm?",
        "What do you want them to do next?"
      ],
      powerful: [
        "Have you bumped someone before?",
        "What would a good apology be?",
        "How can you show care right now?"
      ]
    },
    leadershipQuestion: "How do leaders repair small mistakes?"
  },
  {
    id: "snack_sharing",
    prompt: "You have more snacks than someone else.",
    options: [
      { type: "passive", text: "Keep it all." },
      { type: "aggressive", text: "Too bad." },
      { type: "brave", text: "Do you want one?" }
    ],
    whyBrave: "Sharing is a strong choice. It builds trust.",
    reflections: {
      hurt: [
        "How does it feel to not have enough?",
        "How can you ask politely?",
        "What helps you stay confident?"
      ],
      powerful: [
        "How does it feel to have more?",
        "What would generosity look like?",
        "How can you use power kindly?"
      ]
    },
    leadershipQuestion: "How can you use power to lift others?"
  },
  {
    id: "grabbed_seat",
    prompt: "Someone takes the seat you wanted.",
    options: [
      { type: "passive", text: "Find another seat." },
      { type: "aggressive", text: "Get up!" },
      { type: "brave", text: "I was going to sit there. Can I have it?" }
    ],
    whyBrave: "Asking clearly is stronger than yelling or giving up.",
    reflections: {
      hurt: [
        "What do you want right now?",
        "What calm words can you use?",
        "What is your brave voice?"
      ],
      powerful: [
        "Did you notice they wanted that seat?",
        "What would fairness look like?",
        "How can you offer a kind solution?"
      ]
    },
    leadershipQuestion: "How do leaders solve small problems fast?"
  },
  {
    id: "sharing_controller",
    prompt: "You want the controller, but someone else has it.",
    options: [
      { type: "passive", text: "Just wait forever." },
      { type: "aggressive", text: "Give it to me!" },
      { type: "brave", text: "Can we set a timer for turns?" }
    ],
    whyBrave: "A plan is stronger than a fight.",
    reflections: {
      hurt: [
        "What is your goal right now?",
        "What plan could work for both?",
        "How can you ask calmly?"
      ],
      powerful: [
        "Is it fair to hold it too long?",
        "What plan would you accept?",
        "How can you share without losing fun?"
      ]
    },
    leadershipQuestion: "What plan helps both people feel respected?"
  },
  {
    id: "someone_takes_drawing",
    prompt: "Someone takes your drawing or paper.",
    options: [
      { type: "passive", text: "Let them keep it." },
      { type: "aggressive", text: "Give it back!" },
      { type: "brave", text: "That's mine. Please give it back." }
    ],
    whyBrave: "Brave words protect your things without being mean.",
    reflections: {
      hurt: [
        "What do you feel right now?",
        "What do you need from them?",
        "What words will you use?"
      ],
      powerful: [
        "How would you feel if it was yours?",
        "What is the right thing to do?",
        "How can you give it back kindly?"
      ]
    },
    leadershipQuestion: "How do leaders respect other people's things?"
  },
  {
    id: "rough_play",
    prompt: "Someone is playing too rough with you.",
    options: [
      { type: "passive", text: "Keep playing anyway." },
      { type: "aggressive", text: "Stop it right now!" },
      { type: "brave", text: "Too rough. Please play gentle." }
    ],
    whyBrave: "Clear boundaries keep you safe and keep play fun.",
    reflections: {
      hurt: [
        "Does your body feel safe?",
        "What boundary do you need?",
        "How can you say it calmly?"
      ],
      powerful: [
        "Did you notice you were too rough?",
        "How can you make it safe?",
        "What does gentle play look like?"
      ]
    },
    leadershipQuestion: "How do leaders keep people safe?"
  },
  {
    id: "taken_turn_too_long",
    prompt: "Someone is taking way too long on their turn.",
    options: [
      { type: "passive", text: "Say nothing." },
      { type: "aggressive", text: "Hurry up!" },
      { type: "brave", text: "Can you finish in one minute?" }
    ],
    whyBrave: "A calm request helps without starting a fight.",
    reflections: {
      hurt: [
        "What do you want to happen?",
        "What words can you use calmly?",
        "What is a fair request?"
      ],
      powerful: [
        "Are you noticing other people waiting?",
        "What would respect look like?",
        "How can you speed up kindly?"
      ]
    },
    leadershipQuestion: "How do leaders respect other people's time?"
  },
  {
    id: "copying",
    prompt: "Someone copies what you say or do to annoy you.",
    options: [
      { type: "passive", text: "Keep quiet." },
      { type: "aggressive", text: "Stop copying me!" },
      { type: "brave", text: "Please stop. I don't like that." }
    ],
    whyBrave: "Naming what you feel helps set a boundary.",
    reflections: {
      hurt: [
        "What feeling is this giving you?",
        "What boundary do you need?",
        "How can you stay calm?"
      ],
      powerful: [
        "Are you trying to get a reaction?",
        "What would kindness look like?",
        "How can you stop and repair?"
      ]
    },
    leadershipQuestion: "How do leaders handle annoyance without hurting people?"
  },
  {
    id: "excluded_from_choice",
    prompt: "Someone says you can't pick the game or movie.",
    options: [
      { type: "passive", text: "Whatever." },
      { type: "aggressive", text: "I hate you!" },
      { type: "brave", text: "I want a turn choosing too." }
    ],
    whyBrave: "Brave words ask for fairness without attacking.",
    reflections: {
      hurt: [
        "What feels unfair here?",
        "What calm words can you use?",
        "What plan could work?"
      ],
      powerful: [
        "Do you notice you're controlling the choice?",
        "How can you share turns?",
        "What would fairness look like?"
      ]
    },
    leadershipQuestion: "How do leaders share control?"
  },
  {
    id: "tattling_vs_help",
    prompt: "You want to tell an adult about a problem.",
    options: [
      { type: "passive", text: "Do nothing." },
      { type: "aggressive", text: "I'm telling on you!" },
      { type: "brave", text: "I will try brave words first." }
    ],
    whyBrave: "Trying brave words first builds your strength.",
    reflections: {
      hurt: [
        "What do you want to change?",
        "What brave words will you try?",
        "When is it okay to ask for adult help?"
      ],
      powerful: [
        "What happens when people feel unsafe?",
        "How can you change your behavior now?",
        "How can you make things right?"
      ]
    },
    leadershipQuestion: "How do leaders solve problems before they get big?"
  },
  {
    id: "accused_unfairly",
    prompt: "Someone blames you for something you didn't do.",
    options: [
      { type: "passive", text: "Say nothing." },
      { type: "aggressive", text: "I didn't! Shut up!" },
      { type: "brave", text: "I didn't do that. Let's figure it out." }
    ],
    whyBrave: "Brave words stay calm and focus on solving the problem.",
    reflections: {
      hurt: [
        "How does blame feel?",
        "What words keep you calm?",
        "How can you ask to solve it?"
      ],
      powerful: [
        "Are you sure before you blame?",
        "How can you ask questions first?",
        "What would fairness look like?"
      ]
    },
    leadershipQuestion: "How do leaders handle blame with calm truth?"
  },
  {
    id: "apology_needed",
    prompt: "You did something unkind and you need to fix it.",
    options: [
      { type: "passive", text: "Pretend it didn't happen." },
      { type: "aggressive", text: "It's not my fault!" },
      { type: "brave", text: "I'm sorry. I will try again." }
    ],
    whyBrave: "Repair is brave. It builds trust and respect.",
    reflections: {
      hurt: [
        "How would you want them to fix it?",
        "What apology would help you?",
        "What would make you feel safe again?"
      ],
      powerful: [
        "What did you do that hurt them?",
        "What can you say to repair?",
        "What will you do differently next time?"
      ]
    },
    leadershipQuestion: "How do leaders repair after a mistake?"
  }
];

export function getRandomScenario(recentIds: string[]): Scenario {
  const recentSet = new Set(recentIds.slice(-5));
  const unused = scenarios.filter((s) => !recentSet.has(s.id));
  const pool = unused.length > 0 ? unused : scenarios;
  return pool[Math.floor(Math.random() * pool.length)];
}
