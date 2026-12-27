// The ten triplicates, in the order shown on the page. Edit the wording here.
// The subtitles and texts are condensed from the entries of the Civilisation Theory Map:
// https://maxramsahoye.github.io/civilisationtheory.map/#triplicates
// Entry N is drawn by entry N in figures.js, so if you reorder these, reorder those too.
const TRIPLICATES = [
  [
    {
      term: "Pre-Tragic",
      subtitle: "Naive: it has not yet faced how deep suffering, loss and failure go, and its optimism is untested.",
      text: "The stance of the idealist who believes that good intentions are enough. Its hope is real, but it has not been tried: it does not yet see how often efforts to change the world fail, or how deep its brokenness runs. What it has not faced, it cannot yet carry."
    },
    {
      term: "Tragic",
      subtitle: "Has faced loss and been broken by it, and so falls into cynicism, despair or resignation.",
      text: "It sees clearly that the world is not as it should be, and that efforts to change it often fail. This is truer than the innocence before it, and harder to live with. Its danger is to take the depth of the wound as proof that nothing can be done."
    },
    {
      term: "Post-Tragic",
      subtitle: "Holds the full weight of the world’s brokenness while still acting, out of love and responsibility.",
      text: "It has passed through the tragic without denying it. It acts to make things better not because success is assured, but because it is called for. It is the stance asked of those working on civilisational transition in the face of the metacrisis."
    }
  ],
  [
    {
      term: "Triage",
      subtitle: "The work that cannot wait: preventing the catastrophes that would close off every other future.",
      text: "A term from emergency medicine. Triage relieves the worst harm first, even by means that leave its causes in place. On its own it only treats symptoms, while the dynamics beneath go on producing them; but without it, a transition may not survive long enough to arrive."
    },
    {
      term: "Transition",
      subtitle: "The path from the present civilisation to a designed one, which must remain functional at every stage.",
      text: "People must be kept fed, housed and governed while the structures beneath them change. Transition must avoid both collapse into destruction and capture by concentrated power. It is a design problem in its own right, not something that follows from a good blueprint."
    },
    {
      term: "Post-Transition",
      subtitle: "The civilisation beyond, whose structures no longer generate the crises that triage was needed for.",
      text: "The destination that civilisation design sets out to describe. It is not only a matter for later: without a picture of what follows, a transition has no direction. The three horizons run at once rather than in turn, and each fails without the others."
    }
  ],
  [
    {
      term: "Catastrophe",
      subtitle: "Uncoordinated actors, wielding ever more powerful technology, race one another into outcomes no one wants.",
      text: "The first attractor: arms races, ecological collapse and cascading systemic failure. It is the default destination of a world whose power grows faster than its capacity to coordinate. No one has to intend it; it is enough that each actor fears falling behind the rest."
    },
    {
      term: "Dystopia",
      subtitle: "Catastrophe is prevented by concentrating control, surrendering freedom and accountability.",
      text: "The second attractor: surveillance, centralised authority and enforced order, strong enough to stop dangerous action. It escapes catastrophe only to become a failure of its own. The two drive each other, as fear of the one is used to justify the other."
    },
    {
      term: "Alignment",
      subtitle: "A civilisation able to coordinate at the scale of its technology without centralising unaccountable power.",
      text: "The third attractor combines the order that prevents collapse with the freedom that prevents tyranny. What it would look like is left open. The term marks a direction, power matched by wisdom and coordination without coercion, rather than a blueprint."
    }
  ],
  [
    {
      term: "Infrastructure",
      subtitle: "The technological stack: the production, energy, transport and computation that set what is possible.",
      text: "A civilisation built on extraction and disposal predisposes extractive, disposable habits, institutions and values, whatever it professes. This is also the fastest-moving layer, now changing exponentially while the others are inherited from earlier eras."
    },
    {
      term: "Structure",
      subtitle: "The political economy: the economics, governance and law that decide which actions are rewarded.",
      text: "The relations between people, organised through incentives, rules and the distribution of power and property. Where this layer rewards winning at others’ expense, even well-meaning actors are pushed into races to the bottom. It decides who owns and steers technology."
    },
    {
      term: "Superstructure",
      subtitle: "The cultural psychology: the values, beliefs and narratives that shape what people want.",
      text: "Culture conditions behaviour from the inside, through worldview, identity and definitions of success. It can hold a civilisation in place long after its base has changed, or open the way to a new one before it arrives, by making it worth wanting."
    }
  ],
  [
    {
      term: "Phenomenology",
      subtitle: "The study of experience as it is lived from the first-person point of view.",
      text: "Founded by Edmund Husserl, it sets aside what lies behind appearances to describe the appearing itself. The world does not show up the same way for everyone: a culture shapes what its members notice and overlook, and what feels sacred or meaningless."
    },
    {
      term: "Ontology",
      subtitle: "The study of being: what exists, what kinds of things there are, and how they relate.",
      text: "The core of metaphysics, which sets the terms for every other inquiry. Whether a civilisation sees the world as a store of separable objects or as a web of relations shapes what it can perceive as a problem, and what it can imagine as a solution."
    },
    {
      term: "Axiology",
      subtitle: "The study of value: what is good, worth wanting or worth doing, and why.",
      text: "It spans ethics and aesthetics, and asks how values are grounded and how they can be ranked when they conflict. Every civilisation embodies an axiology, often unstated, in what its institutions reward and what its metrics count."
    }
  ],
  [
    {
      term: "Nature",
      subtitle: "Order that exists independently of human design: the regularities of physics, the cycles of ecosystems.",
      text: "In older political thought, the phrase “natural order” also named an order given by nature or God, against which human arrangements could be judged. George Dyson pictured evolution as a game with three players: nature, human beings and machines."
    },
    {
      term: "Man",
      subtitle: "Humankind, which belongs to the natural order and also makes another within it.",
      text: "Man is meant here in the older sense of humankind. Its position is a double one: a product of evolution that has become a maker of plans, laws, organisations and tools. It stands between the order it was born into and the order it builds."
    },
    {
      term: "Machine",
      subtitle: "Order deliberately designed and made, which has begun to show a direction of its own.",
      text: "Samuel Butler proposed in 1863 that machines are evolving, through human hands, towards a form of life that may one day supersede us. Whether the sequence ends in replacement, or in three orders brought into balance, is a central question of alignment."
    }
  ],
  [
    {
      term: "Simple",
      subtitle: "The relation of cause to effect is plain to anyone, and following the recipe works.",
      text: "Little expertise is needed, and the same steps give the same result each time. The danger lies in mistaking a harder problem for a simple one: a recipe that works in the kitchen fails when applied to an economy, an ecosystem or a child."
    },
    {
      term: "Complicated",
      subtitle: "There are many parts, but expertise can analyse them, and the whole can be predicted and controlled.",
      text: "An engine or a rocket is complicated: difficult to build, but knowable in full and controllable from above. The common error is to treat the complex as though it were merely complicated, and so to manage a living system as if it were a machine."
    },
    {
      term: "Complex",
      subtitle: "The parts adapt to one another, so cause and effect can be made out only in retrospect.",
      text: "A child, a market or an ecosystem is complex. It cannot be controlled from above, so one must probe, observe and respond. Replacing complex, self-organising systems with complicated, extractive ones is one of the generator functions of the metacrisis."
    }
  ],
  [
    {
      term: "Globalism",
      subtitle: "The integration of the world into a single system of trade, finance and production.",
      text: "Accelerating from the 1980s, it lifted hundreds of millions out of poverty while hollowing out industrial regions. It gains reach and efficiency, at the cost of long, fragile supply chains and the power of mobile capital over places, labour and states."
    },
    {
      term: "Localism",
      subtitle: "The return of production and decision-making to the communities they affect.",
      text: "Localism is the answer to a system that has grown too distant from those who live within it. It gains resilience and accountability, close to the need it serves. Its risk is isolation, with each place left to solve every problem alone."
    },
    {
      term: "Cosmo-Localism",
      subtitle: "Design global, manufacture local: knowledge shared as a global commons, production close to need.",
      text: "Knowledge is not used up by being shared, whilst goods are costly to move, so each is organised at the scale that suits it. The model, developed by Michel Bauwens and others, joins global collaboration to the resilience and local control of small-scale making."
    }
  ],
  [
    {
      term: "First-order",
      subtitle: "Looks at the world, with the observer standing outside what is observed.",
      text: "This is the ordinary stance of observation, and of first-order cybernetics, which treated the controller as outside the system it regulates. It is indispensable, and it has a blind spot: it does not see the position from which it is looking."
    },
    {
      term: "Second-order",
      subtitle: "Looks at the looking: every description is made by someone, from somewhere, within the system.",
      text: "The step taken by second-order cybernetics, from the study of observed systems to the study of observing systems. There is no view from nowhere: to observe is to take part, and those who study a system share responsibility for it."
    },
    {
      term: "Third-order",
      subtitle: "Looks across the ways of looking, asking what each frame reveals and conceals.",
      text: "It takes whole frames as its object, compares them and can move between them, as metatheory sets out to do. Each order includes the ones below it: to see one’s own frame is not to be free of having one. The term is used in more than one way."
    }
  ],
  [
    {
      term: "Emergence",
      subtitle: "From the interaction of parts arise properties that belong to the whole and are found in no part alone.",
      text: "Consciousness emerges from neurons, and traffic jams from individual drivers. Each part follows local rules, yet the result can be found in none of them. This is also why emergent outcomes can be harmful without anyone having intended them."
    },
    {
      term: "Emanation",
      subtitle: "All reality flows from the One in descending levels, as light radiates from the sun.",
      text: "In the Neoplatonism of Plotinus, first comes Intellect, the realm of the forms, then Soul, and finally the material world, each fainter with distance from its source. The soul’s task is to return, through contemplation, towards the One."
    },
    {
      term: "Recursion",
      subtitle: "What a process produces becomes what it works upon, so that whole and parts go on making each other.",
      text: "Persons make a culture, and the culture makes persons. The same pattern can return at every scale, as in Stafford Beer’s viable system model, where each system contains, and is contained by, others. It joins the upward and downward paths in one loop."
    }
  ]
];
