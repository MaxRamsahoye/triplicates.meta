// The ten triplicates, in the order shown on the page. Edit the wording here.
// The subtitles and texts are condensed from the entries of the Civilisation Theory Map:
// https://maxramsahoye.github.io/civilisationtheory.map/#triplicates
// Entry N is drawn by entry N in figures.js, so if you reorder these, reorder those too.
const TRIPLICATES = [
  [
    {
      term: "Pre-Tragic",
      subtitle: "Naive: it has not yet faced how deep suffering, loss and failure go, and its optimism is untested.",
      text: "The stance of the idealist who believes that good intentions are enough. Its hope is real, but it has not been tried: it does not yet see how often efforts to change the world fail, or how deep its brokenness runs. It is the first of three stances distinguished by Marc Gafni, and developed by Zak Stein and Daniel Schmachtenberger. Nothing is wrong with its love of the world; it has only to survive the meeting with what the world is."
    },
    {
      term: "Tragic",
      subtitle: "Has faced loss and been broken by it, and so falls into cynicism, despair or resignation.",
      text: "It sees clearly that the world is not as it should be, and that efforts to change it often fail. This is truer than the innocence before it, and harder to live with. Its danger is to take the depth of the wound as proof that nothing can be done. Many who study the crises of the present arrive here and stay. Yet the tragic is a passage rather than a conclusion: it cannot be skipped, but it can be passed through."
    },
    {
      term: "Post-Tragic",
      subtitle: "Holds the full weight of the world’s brokenness while still acting, out of love and responsibility.",
      text: "It has passed through the tragic without denying it. It acts to make things better not because success is assured, but because it is called for. From outside it may look like the first hope returned, but this hope knows what it is up against, and does not depend on winning. It is the stance asked of those working on civilisational transition in the face of the metacrisis, where the outcome cannot be known in advance."
    }
  ],
  [
    {
      term: "Triage",
      subtitle: "The work that cannot wait: preventing the catastrophes that would close off every other future.",
      text: "A term from emergency medicine. Triage relieves the worst harm first, even by means that leave its causes in place. On its own it only treats symptoms, while the dynamics beneath go on producing them; but without it, a transition may not survive long enough to arrive. It is the first of three horizons of work on the metacrisis, each with its own task and its own measure of success. Here, success is time gained and futures kept open."
    },
    {
      term: "Transition",
      subtitle: "The path from the present civilisation to a designed one, which must remain functional at every stage.",
      text: "People must be kept fed, housed and governed while the structures beneath them change. Transition must avoid both collapse into destruction and capture by concentrated power. It is a design problem in its own right, not something that follows from a good blueprint. It leans on the other two horizons: on triage, to hold off the catastrophes that would end it early, and on a picture of what lies beyond, without which it has no direction."
    },
    {
      term: "Post-Transition",
      subtitle: "The civilisation beyond, whose structures no longer generate the crises that triage was needed for.",
      text: "The destination that civilisation design sets out to describe. It is not only a matter for later: without a picture of what follows, a transition has no direction. The three horizons run at once rather than in turn, and each fails without the others. The measure of this one is not that crises are handled better, but that they are no longer produced: the dynamics that gave rise to them have been replaced, rather than held in check."
    }
  ],
  [
    {
      term: "Catastrophe",
      subtitle: "Uncoordinated actors, wielding ever more powerful technology, race one another into outcomes no one wants.",
      text: "The first attractor: arms races, ecological collapse and cascading systemic failure. It is the default destination of a world whose power grows faster than its capacity to coordinate. No one has to intend it; it is enough that each actor fears falling behind the rest. It is one of the three attractors described by Daniel Schmachtenberger, and it drives towards the second: the greater the fear of catastrophe, the easier it becomes to justify control."
    },
    {
      term: "Dystopia",
      subtitle: "Catastrophe is prevented by concentrating control, surrendering freedom and accountability.",
      text: "The second attractor: surveillance, centralised authority and enforced order, strong enough to stop dangerous action. It escapes catastrophe only to become a failure of its own. The two drive each other: the fear of catastrophe justifies control, and the fear of control resists the coordination that catastrophe calls for. Both are defaults, reached by going on as before. The same exponential technology that makes catastrophe possible also makes this kind of control possible."
    },
    {
      term: "Alignment",
      subtitle: "A civilisation able to coordinate at the scale of its technology without centralising unaccountable power.",
      text: "The third attractor combines the order that prevents collapse with the freedom that prevents tyranny. It is not a midpoint between the other two but a different kind of order, in which power is matched by wisdom and coordination does not depend on coercion. What it would look like is deliberately left open: the term marks a direction rather than a blueprint. Unlike the first two it is not a default, and so has to be chosen and built."
    }
  ],
  [
    {
      term: "Infrastructure",
      subtitle: "The technological stack: the production, energy, transport and computation that set what is possible.",
      text: "A civilisation built on extraction and disposal predisposes extractive, disposable habits, institutions and values, whatever it professes. This is also the fastest-moving layer, now changing exponentially while the others are inherited from earlier eras. Marvin Harris, whose cultural materialism the model echoes, gave the infrastructure priority over the rest. Here the causation runs in every direction: technology conditions how people live and think, and is itself shaped by what they reward and value."
    },
    {
      term: "Structure",
      subtitle: "The political economy: the economics, governance and law that decide which actions are rewarded.",
      text: "The relations between people, organised through incentives, rules and the distribution of power and property. Where this layer rewards winning at others’ expense, even well-meaning actors are pushed into races to the bottom. It decides who owns and steers technology. It stands between the other two, as the means by which resources are allocated and collective decisions are made. It also changes more slowly than the technology it must govern, and the gap between them is growing."
    },
    {
      term: "Superstructure",
      subtitle: "The cultural psychology: the values, beliefs and narratives that shape what people want.",
      text: "Culture conditions behaviour from the inside, through worldview, identity and definitions of success. It can hold a civilisation in place long after its base has changed, or open the way to a new one before it arrives, by making it worth wanting. It also settles what people consider normal, and so which arrangements are questioned and which pass unseen. To change technology and institutions while leaving this layer as it was is to leave the change without support."
    }
  ],
  [
    {
      term: "Phenomenology",
      subtitle: "The study of experience as it is lived from the first-person point of view.",
      text: "Founded by Edmund Husserl, and developed by Martin Heidegger and Maurice Merleau-Ponty, it sets aside what lies behind appearances to describe the appearing itself: perception, attention, embodiment, time and meaning. The world does not show up the same way for everyone. A culture shapes what its members notice and overlook, and what feels sacred or meaningless, and so a change of civilisation is also a change in how the world is experienced."
    },
    {
      term: "Ontology",
      subtitle: "The study of being: what exists, what kinds of things there are, and how they relate.",
      text: "The core of metaphysics, which sets the terms for every other inquiry: objects and processes, minds and matter, individuals and wholes. Whether a civilisation sees the world as a store of separable objects or as a web of relations shapes what it can perceive as a problem, and what it can imagine as a solution. Taken alone it is distorted. An ontology that leaves out experience describes a world with no one in it."
    },
    {
      term: "Axiology",
      subtitle: "The study of value: what is good, worth wanting or worth doing, and why.",
      text: "It spans ethics, the value of actions and lives, and aesthetics, the value of beauty and form. It asks how values are grounded and how they can be ranked when they conflict. Every civilisation embodies an axiology, often unstated, in what its institutions reward and what its metrics count. When a narrow measure is optimised at the cost of everything it leaves out, it is an axiology that has failed, and not only a calculation."
    }
  ],
  [
    {
      term: "Nature",
      subtitle: "Order that exists independently of human design: the regularities of physics, the cycles of ecosystems.",
      text: "Its order was not planned by anyone, and it is found in the structures of living things as much as in the laws of physics. In older political thought, the phrase “natural order” also named an order given by nature or God, against which human arrangements could be judged. George Dyson pictured evolution as a game with three players at the table: human beings, nature and machines. He was on the side of nature, but suspected that nature was on the side of the machines."
    },
    {
      term: "Man",
      subtitle: "Humankind, which belongs to the natural order and also makes another within it.",
      text: "Man is meant here in the older sense of humankind. Its position is a double one: a product of evolution that has become a maker of plans, laws, organisations and tools. It stands between the order it was born into and the order it builds, dependent on the first and increasingly dependent on the second. Whether it can keep the two in balance, or will be the bridge by which one passes into the other, is not yet decided."
    },
    {
      term: "Machine",
      subtitle: "Order deliberately designed and made, which has begun to show a direction of its own.",
      text: "Samuel Butler proposed in 1863 that machines are evolving, through human hands, towards a form of life that may one day supersede us. The idea has returned with artificial intelligence, as technology comes to look less like a set of tools than like a system with tendencies of its own. Whether the sequence ends in replacement, as successionists expect, or in three orders brought into balance, is a central question of civilisation alignment."
    }
  ],
  [
    {
      term: "Simple",
      subtitle: "The relation of cause to effect is plain to anyone, and following the recipe works.",
      text: "Little expertise is needed, and the same steps give the same result each time. Following a recipe is the usual example. Simple does not mean unimportant, and much of life rightly runs on procedures that anyone can learn and repeat. The danger lies in mistaking a harder problem for a simple one: a recipe that works in the kitchen fails when it is applied to an economy, an ecosystem or a child, each of which answers back."
    },
    {
      term: "Complicated",
      subtitle: "There are many parts, but expertise can analyse them, and the whole can be predicted and controlled.",
      text: "An engine or a rocket is complicated: difficult to build, but knowable in full and controllable from above. It can be taken apart, understood piece by piece and put together again, and what is learnt from one holds for the next. The common error is to treat the complex as though it were merely complicated, and so to manage a living system as if it were a machine, surprised each time that it does not respond like one."
    },
    {
      term: "Complex",
      subtitle: "The parts adapt to one another, so cause and effect can be made out only in retrospect.",
      text: "A child, a market or an ecosystem is complex. It cannot be controlled from above, so one must probe, observe and respond. What worked once may not work again, because the system has changed in the meantime, partly in answer to what was done to it. In Daniel Schmachtenberger’s account, replacing complex, self-organising systems with complicated, extractive ones is one of the two generator functions of the metacrisis."
    }
  ],
  [
    {
      term: "Globalism",
      subtitle: "The integration of the world into a single system of trade, finance and production.",
      text: "Accelerating from the 1980s, it lifted hundreds of millions out of poverty while hollowing out industrial regions. It gains reach and efficiency, at the cost of long, fragile supply chains and the power of mobile capital over places, labour and states. Dani Rodrik’s “trilemma” holds that a society cannot have deep economic integration, national sovereignty and democracy all at once. Whether it will be reversed or reconfigured is a defining question of the present."
    },
    {
      term: "Localism",
      subtitle: "The return of production and decision-making to the communities they affect.",
      text: "Localism is the answer to a system that has grown too distant from those who live within it. It gains resilience and accountability, close to the need it serves: a shorter chain is harder to break, and those who decide must live with the results. Its risk is isolation, with each place left to solve every problem alone, and without a share in what others have already learnt. Some problems are also larger than any one place."
    },
    {
      term: "Cosmo-Localism",
      subtitle: "Design global, manufacture local: knowledge shared as a global commons, production close to need.",
      text: "Knowledge is not used up by being shared, whilst goods are costly to move, so each is organised at the scale that suits it. In the model developed by Michel Bauwens and others, designs and software are shared freely across the world, while making takes place in local workshops. It keeps the strength of each side by asking what each is good for, rather than settling at a point between them: global collaboration, with the resilience of the local."
    }
  ],
  [
    {
      term: "First-order",
      subtitle: "Looks at the world, with the observer standing outside what is observed.",
      text: "This is the ordinary stance of observation, and of first-order cybernetics, which treated the controller as outside the system it regulates. It is indispensable: much of science and engineering depends on describing a thing as though no one were there describing it. But it has a blind spot, which is that it does not see the position from which it is looking. What it takes to be simply the world is always the world as seen from somewhere."
    },
    {
      term: "Second-order",
      subtitle: "Looks at the looking: every description is made by someone, from somewhere, within the system.",
      text: "The step taken by second-order cybernetics, led by Heinz von Foerster with Margaret Mead, Gregory Bateson and others: from the study of observed systems to the study of observing systems. A description does not only record what it describes, but helps to shape it. There is no view from nowhere: to observe is to take part, and those who study a system, or set out to change it, share responsibility for what it becomes."
    },
    {
      term: "Third-order",
      subtitle: "Looks across the ways of looking, asking what each frame reveals and conceals.",
      text: "It takes whole frames as its object, compares them and can move between them, as metatheory sets out to do: how different theories relate, where they conflict and whether they might be integrated. Each order includes the ones below it, so the first two are not left behind. To see one’s own frame is not to be free of having one, and this view too is taken from somewhere. The term is used in more than one way."
    }
  ],
  [
    {
      term: "Emergence",
      subtitle: "From the interaction of parts arise properties that belong to the whole and are found in no part alone.",
      text: "Consciousness emerges from neurons, and traffic jams from individual drivers. Each part follows local rules, yet the result can be found in none of them. This is also why emergent outcomes can be harmful without anyone having intended them. In this account, order runs upwards, from the parts to the whole. Taken alone, it struggles to say how a whole, once it has arisen, goes on to constrain the parts from which it came."
    },
    {
      term: "Emanation",
      subtitle: "All reality flows from the One in descending levels, as light radiates from the sun.",
      text: "In the Neoplatonism of Plotinus, first comes Intellect, the realm of the forms, then Soul, and finally the material world, each fainter with distance from its source. The soul’s task is to return, through contemplation, towards the One. In this account, order runs downwards, from the whole to the parts. Taken alone, it struggles to say how anything new arises, since all that comes later is already contained in what came first."
    },
    {
      term: "Recursion",
      subtitle: "What a process produces becomes what it works upon, so that whole and parts go on making each other.",
      text: "Persons make a culture, and the culture makes persons. The same pattern can return at every scale, as in Stafford Beer’s viable system model, where each system contains, and is contained by, others. In this account, order runs in a circle. It joins the upward and downward paths in one loop, so that wholes can constrain their parts and new things can still arise: each turn begins from what the last one made."
    }
  ]
];

// The About page, in the same form. A link turns the words it names, within the text, into a link.
const ABOUT = {
  title: "In Triplicate",
  parts: [
    {
      term: "One",
      subtitle: "One framework, held in three concepts.",
      text: "Triplicates is a project by Max Ramsahoye. In ordinary use, a triplicate is one of three identical copies, like a form filled in three times. Here the word is turned around: the three are different concepts, and what they share is the framework they form. None of them contains the whole, and each is defined partly by the other two. Complicated is clearest beside simple and complex. Take one away, and the others lose their shape.",
      link: { text: "Max Ramsahoye", href: "https://maxramsahoye.github.io/max/" }
    },
    {
      term: "Two",
      subtitle: "Two ways of telling: in words and in points.",
      text: "The site is a small collection of these frameworks. Each concept is told twice: once in words, condensed from the Civilisation Theory Map, and once as a drawing. Every drawing is made from the same points, which move from one shape into the next, because a framework does something similar: it takes what is already there and arranges it so that a pattern shows. The words are there to be argued with, and the drawings to be remembered.",
      link: { text: "Civilisation Theory Map", href: "https://maxramsahoye.github.io/civilisationtheory.map/#triplicates" }
    },
    {
      term: "Three",
      subtitle: "Three is where a choice becomes a pattern.",
      text: "Two concepts tend to harden into a choice between sides. A third can open the choice up, by joining them, passing beyond them or showing what both had left out. That is the purpose of the site: to offer frameworks small enough to hold in mind and large enough to think with. Some are stages, some are layers, and some are rival answers to one question. When you next meet a pair of opposites, look for the third."
    }
  ]
};
