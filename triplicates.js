// The ten triplicates, in the order shown on the page. Edit the wording here.
// The meanings are condensed from the entries of the Civilisation Theory Map:
// https://maxramsahoye.github.io/civilisationtheory.map/#triplicates
// Entry N is drawn by entry N in figures.js, so if you reorder these, reorder those too.
const TRIPLICATES = [
  [
    { term: "Pre-Tragic", meaning: "Naive: it has not yet faced how deep suffering, loss and failure go, and its optimism is untested." },
    { term: "Tragic", meaning: "Has faced loss and been broken by it, and so falls into cynicism, despair or resignation." },
    { term: "Post-Tragic", meaning: "Holds the full weight of the world’s brokenness while still acting, out of love and responsibility." }
  ],
  [
    { term: "Triage", meaning: "The work that cannot wait: preventing the catastrophes that would close off every other future." },
    { term: "Transition", meaning: "The path from the present civilisation to a designed one, which must remain functional at every stage." },
    { term: "Post-Transition", meaning: "The civilisation beyond, whose structures no longer generate the crises that triage was needed for." }
  ],
  [
    { term: "Catastrophe", meaning: "Uncoordinated actors, wielding ever more powerful technology, race one another into outcomes no one wants." },
    { term: "Dystopia", meaning: "Catastrophe is prevented by concentrating control, surrendering freedom and accountability." },
    { term: "Alignment", meaning: "A civilisation able to coordinate at the scale of its technology without centralising unaccountable power." }
  ],
  [
    { term: "Infrastructure", meaning: "The technological stack: the production, energy, transport and computation that set what is possible." },
    { term: "Structure", meaning: "The political economy: the economics, governance and law that decide which actions are rewarded." },
    { term: "Superstructure", meaning: "The cultural psychology: the values, beliefs and narratives that shape what people want." }
  ],
  [
    { term: "Phenomenology", meaning: "The study of experience as it is lived from the first-person point of view." },
    { term: "Ontology", meaning: "The study of being: what exists, what kinds of things there are, and how they relate." },
    { term: "Axiology", meaning: "The study of value: what is good, worth wanting or worth doing, and why." }
  ],
  [
    { term: "Nature", meaning: "Order that exists independently of human design: the regularities of physics, the cycles of ecosystems." },
    { term: "Man", meaning: "Humankind, which belongs to the natural order and also makes another within it." },
    { term: "Machine", meaning: "Order deliberately designed and made, which has begun to show a direction of its own." }
  ],
  [
    { term: "Simple", meaning: "The relation of cause to effect is plain to anyone, and following the recipe works." },
    { term: "Complicated", meaning: "There are many parts, but expertise can analyse them, and the whole can be predicted and controlled." },
    { term: "Complex", meaning: "The parts adapt to one another, so cause and effect can be made out only in retrospect." }
  ],
  [
    { term: "Globalism", meaning: "The integration of the world into a single system of trade, finance and production." },
    { term: "Localism", meaning: "The return of production and decision-making to the communities they affect." },
    { term: "Cosmo-Localism", meaning: "Design global, manufacture local: knowledge shared as a global commons, production close to need." }
  ],
  [
    { term: "First-order", meaning: "Looks at the world, with the observer standing outside what is observed." },
    { term: "Second-order", meaning: "Looks at the looking: every description is made by someone, from somewhere, within the system." },
    { term: "Third-order", meaning: "Looks across the ways of looking, asking what each frame reveals and conceals." }
  ],
  [
    { term: "Emergence", meaning: "From the interaction of parts arise properties that belong to the whole and are found in no part alone." },
    { term: "Emanation", meaning: "All reality flows from the One in descending levels, as light radiates from the sun." },
    { term: "Recursion", meaning: "What a process produces becomes what it works upon, so that whole and parts go on making each other." }
  ]
];
