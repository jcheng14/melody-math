// Long-form narratives for each scenario. Two per scenario — picked randomly at session start.
// Each narrative includes a vocabulary list. Words in the passage are wrapped with [[word]] markers
// for tap-to-define rendering. Definitions appear in the `vocab` map.

export const NARRATIVES = {
  // ============================= CAT ============================= //

  'tiny-kitten': [
    {
      id: 'kitten-doorstep',
      title: 'The Doorstep Discovery',
      passage: `It was a chilly Tuesday morning when Mia opened the front door and gasped. There on the doorstep was a tiny ball of orange fluff. The kitten was so small that she could fit in one palm. Mia knelt down slowly and saw that the little creature was [[trembling]] — partly from cold, partly from fear.

"Oh, you poor thing," Mia whispered. The kitten meowed weakly. She was clearly [[famished]], her tiny ribs showing through her thin fur.

Mia carried her inside with great care. The kitten was so [[fragile]] that Mia worried she might break. Mom wrapped her in a soft blanket while Dad warmed some milk on the stove. They named her Pumpkin.

"She'll need feeding every few hours," Mom explained. "Too much at once could make her sick, but too little and she won't grow. We have to be [[precise]] with her meals."

The vet said Pumpkin needed exactly half a cup of formula each morning, and another half-cup at noon. Every measurement mattered. Mia learned quickly that caring for something so tiny was a serious [[responsibility]].

Days passed, and with each careful meal, Pumpkin grew a little bigger. Her fur became [[luxurious]] and soft. She began to [[frolic]] around the kitchen, chasing dust bunnies. Today, you are taking over feeding duty. Mix her meals exactly right, and Pumpkin will grow into the [[vibrant]], healthy cat she's meant to be.`,
      vocab: {
        trembling: 'shaking slightly, often from cold or fear',
        famished: 'extremely hungry',
        fragile: 'easily broken or damaged',
        precise: 'exact and accurate',
        responsibility: 'a duty you must take seriously',
        luxurious: 'soft, rich, and very comfortable',
        frolic: 'to play happily and freely',
        vibrant: 'full of life and energy',
      },
    },
    {
      id: 'kitten-shelter',
      title: 'Adopting Mochi',
      passage: `The animal shelter had many cats, but the [[scrawny]] brown kitten in the back corner caught your eye. She was tiny and [[timid]], hiding behind her water bowl.

"That's Mochi," the shelter worker said gently. "She was found alone in a parking lot. She's old enough to leave us now, but she needs a patient owner — someone who can [[nurture]] her properly."

You decided right there: Mochi was coming home with you.

The shelter sent you home with a feeding chart. Mochi needed her meals at exact times, in exact portions. A [[methodical]] approach was the only way her health would improve. If you fed her too much, her tiny stomach would hurt. Too little, and her energy would [[dwindle]].

For the first few days, Mochi barely came out from under the couch. But every time you placed her food bowl down with the right amount, she crept out, ate every bite, and looked at you with grateful eyes.

By the end of the first week, you noticed something wonderful. Her ribs were less visible. Her fur looked shinier. She began to [[flourish]] — purring whenever you scratched her chin, following you from room to room.

Now Mochi is yours to care for. Each meal you measure correctly helps her grow stronger. Each mistake sets her back. The math matters. Mochi's health depends on it.`,
      vocab: {
        scrawny: 'very thin and weak-looking',
        timid: 'shy and easily frightened',
        nurture: 'to care for and help something grow',
        methodical: 'done in a careful, step-by-step way',
        dwindle: 'to get smaller or weaker over time',
        flourish: 'to grow strong and healthy',
      },
    },
  ],

  'sick-day': [
    {
      id: 'sick-stomach',
      title: 'A Bad Treat',
      passage: `Whiskers ate something she shouldn't have. You're not sure what — maybe a strange plant from the garden, or a scrap of food left out — but now she's lying on her side, looking [[miserable]].

"She has an upset stomach," the vet said over the phone. "Give her these special meals exactly as directed. The portions are [[critical]]. If you give her too much, she'll throw up again. Too little, and she won't get the nutrients she needs to recover."

The vet sent home a chart of medicines and food. Each dose was measured in fractions of a cup — three-quarters of one mixture, one-half of another. It looked complicated, but you understood why. Recovery required [[patience]] and [[accuracy]].

Whiskers watched you from her blanket as you prepared the first dose. Her eyes were [[weary]], but she trusted you. When you set the bowl down, she sniffed it carefully and began to eat. Slowly. Steadily.

Hours passed. You [[monitored]] her closely, giving each dose at the right time. Bit by bit, color returned to her face. Her ears perked up. She lifted her head when you walked into the room instead of just staring at the floor.

By tonight, if you've been [[diligent]] with every measurement, Whiskers will be well enough to purr again. But one mistake — one wrong dose — and she could get sicker. Every fraction matters.`,
      vocab: {
        miserable: 'very unhappy or uncomfortable',
        critical: 'extremely important; could make or break',
        patience: 'the ability to wait calmly',
        accuracy: 'being exactly right',
        weary: 'very tired',
        monitored: 'watched carefully over time',
        diligent: 'working hard with care and attention',
      },
    },
    {
      id: 'sick-medicine',
      title: 'The Medicine Schedule',
      passage: `Luna had been sneezing for two days. When she stopped eating breakfast Monday morning, you knew something was wrong. The vet diagnosed a kitty cold — common but [[bothersome]].

"She needs antibiotics for ten days," the vet explained. "Mix exact amounts of this powder with her wet food. Don't [[deviate]] from the dose. Too much medicine and she'll feel sick. Too little and the infection won't go away."

You set up a small care station in the kitchen with a measuring spoon, a notebook, and Luna's medicine. Each meal required a different amount based on the time of day. The morning dose was smaller than the evening dose. You had to be [[vigilant]] — no shortcuts, no guessing.

Luna watched you work with [[curious]] eyes. She seemed to understand that this was [[essential]] for her recovery. She let you stir her medicine into the food without complaint, then ate the whole bowl.

After the third day, you noticed the sneezing slowing down. After the fifth, Luna started purring again when you petted her. By day seven, she was chasing her favorite toy mouse around the living room.

But you weren't done yet. The full course had to be completed for her to truly recover. Stop early, and the infection could come back stronger. You had to be [[persistent]] with every single measurement.

Today is another day on the schedule. Luna is counting on your math.`,
      vocab: {
        bothersome: 'annoying or troublesome',
        deviate: 'to go off the planned path',
        vigilant: 'always watchful and alert',
        curious: 'eager to learn or explore',
        essential: 'absolutely necessary',
        persistent: 'continuing without giving up',
      },
    },
  ],

  'adventure-day': [
    {
      id: 'adventure-garden',
      title: 'The Great Garden Expedition',
      passage: `Mochi has been [[restless]] all week. Today, the weather is perfect — sunny, with a gentle breeze — and you finally let her into the backyard. What a mistake. What a wonderful mistake.

She bolts the moment her paws hit the grass. She zooms past the tomato plants, leaps over a flowerpot, and disappears into the bushes. For the next two hours, she is on a wild [[expedition]] of her own. She climbs the apple tree. She chases butterflies. She [[stalks]] a beetle for ten minutes before pouncing.

By the time you carry her inside, Mochi is panting. Her tongue is out. Her fur has [[twigs]] in it. She is [[ravenous]] — her energy reserves completely drained from her [[escapade]].

"Meowwww!" she cries, circling your legs and looking up at the cupboard where her food is kept.

You laugh. "Okay, okay! I know you're hungry. Let me get your meals ready."

But this won't be a normal feeding day. Mochi needs much more food than usual to replace what she burned off. The portions will be larger. The meals will be more frequent. You'll need to think quickly and calculate [[swiftly]] — Mochi is not going to wait patiently.

She paces back and forth, meowing every few seconds. Her tail twitches with [[anticipation]]. Get her meals right, and she'll happily curl up and sleep for the rest of the day. Get them wrong, and she'll be one cranky cat.`,
      vocab: {
        restless: 'unable to stay still; full of energy',
        expedition: 'a journey for exploration or adventure',
        stalks: 'follows quietly while hunting',
        twigs: 'small thin branches',
        ravenous: 'extremely hungry, almost wild with hunger',
        escapade: 'a fun, adventurous experience',
        swiftly: 'quickly and smoothly',
        anticipation: 'excited waiting for something to happen',
      },
    },
    {
      id: 'adventure-trail',
      title: 'Backyard Explorer',
      passage: `Coco the cat had a new harness, and today was her first walk in the backyard. She'd been [[cooped]] up inside for weeks while the weather was bad, and her enthusiasm was [[boundless]].

The moment you opened the door, she shot forward like a small striped rocket. She [[scampered]] across the patio, dove behind a bush, and then leaped onto the garden wall. From there, she watched a bird with the [[intensity]] of a tiger watching its prey.

"Coco, slow down!" you called, struggling to keep up with the leash.

She didn't slow down. For the next hour, she explored every corner of the garden, every shadow, every interesting smell. She climbed. She crawled. She sprinted.

By the time you finally got her back inside, Coco collapsed on the kitchen floor and let out a long, dramatic meow. Her [[stamina]] had run out completely.

"I know," you said sympathetically. "Adventures use up a lot of energy. Let's get you some food."

But Coco doesn't just need a snack — she needs serious refueling. Multiple meals. Big portions. Quick service. You have to calculate carefully and act fast, because Coco is the kind of cat who gets [[grumpy]] when she's hungry. Mess up the math, and she'll let everyone in the house know.

Help her [[replenish]] her energy, one correct meal at a time.`,
      vocab: {
        cooped: 'kept inside in a small space for too long',
        boundless: 'having no limits',
        scampered: 'ran with quick, light steps',
        intensity: 'a strong, focused energy',
        stamina: 'the ability to keep going for a long time',
        grumpy: 'in a bad mood',
        replenish: 'to fill back up after being used',
      },
    },
  ],

  'rainy-day': [
    {
      id: 'rainy-grumpy',
      title: 'The Grumpiest Cat',
      passage: `Rain has been falling steadily for three days. The garden is soggy. The windows are streaked with water. And Coco — who usually loves to sit on the windowsill and watch birds — is in a [[foul]] mood.

She paces from room to room, meowing in a way that sounds suspiciously like complaining. She refuses to play with her favorite toy. She turns her nose up at her usual treats. When you try to pet her, she walks away with an [[indignant]] flick of her tail.

"It's just rain, Coco," you say. But she doesn't agree.

You decide to try a different approach: comfort food. Cats, like people, often feel better when they're given something warm and tasty. You'll prepare her favorite recipes — but in just the right portions. Too much and she'll get an upset stomach. Too little and she'll stay [[disgruntled]].

You set up in the kitchen with care. The first dish needs measuring. The second needs precise mixing. Each correct meal might [[soothe]] her grumpy mood a little bit.

As you place the first bowl in front of her, Coco approaches it with [[skepticism]]. She sniffs once. Then twice. Then she begins to eat — slowly at first, then with growing [[enthusiasm]].

By the end of the meal, her tail is no longer twitching with annoyance. She lets you scratch behind her ears. The rain is still falling outside, but inside, things are getting [[cozy]] again.`,
      vocab: {
        foul: 'very unpleasant',
        indignant: 'annoyed because of something unfair',
        disgruntled: 'unhappy or dissatisfied',
        soothe: 'to make someone feel calm or better',
        skepticism: 'doubt about something',
        enthusiasm: 'strong excitement or interest',
        cozy: 'warm and comfortable',
      },
    },
    {
      id: 'rainy-cuddle',
      title: 'Stormy Afternoon',
      passage: `The thunderstorm rolled in faster than the weather forecast predicted. One minute the sky was gray; the next, lightning [[illuminated]] the kitchen and thunder rattled the windows.

Whiskers leaped off the couch and dove under your bed. You found her there, eyes wide, fur fluffed up. She was clearly [[apprehensive]] about the storm.

"Hey, it's okay," you whispered, lying down on the floor near the bed. "It's just noise. It can't hurt you."

But coaxing wasn't enough. You needed to make her feel safe, and the best way to do that was through her stomach. Whiskers had always been [[consoled]] by food, especially her favorite treats.

You spent the next hour preparing comfort meals — small portions, gentle flavors, things she liked. The kitchen was full of [[aromatic]] smells. Each recipe required careful measuring. Each plate had to be just right to tempt her out of her hiding spot.

Slowly, your strategy began to work. After the second meal, she peeked out from under the bed. After the third, she crept into the kitchen and accepted a bite from your hand. By the time you placed the fourth bowl in front of her, she was eating with her usual [[gusto]].

The thunder still rumbled outside, but Whiskers no longer flinched. Your patient care had given her [[courage]]. And you, with your careful math, had made it possible.`,
      vocab: {
        illuminated: 'lit up brightly',
        apprehensive: 'nervous and worried',
        consoled: 'made to feel better after being upset',
        aromatic: 'having a pleasant smell',
        gusto: 'great enthusiasm and enjoyment',
        courage: 'the strength to face fear',
      },
    },
  ],

  'birthday': [
    {
      id: 'birthday-cake',
      title: 'The Big Day',
      passage: `Today is Whiskers' fifth birthday. You've planned a small but [[elaborate]] celebration in her honor: balloons in the corner, a soft new toy on her bed, and — most importantly — a cat-friendly birthday cake.

The recipe was given to you by the vet. It uses tuna, a bit of yogurt, and several other ingredients that cats love but rarely get. The instructions are [[meticulous]]: every measurement matters, and a single mistake could ruin the entire dish or, worse, upset Whiskers' stomach on her special day.

You read through the recipe twice before starting. The frosting requires precise fractions of yogurt. The base needs the right ratio of tuna to oats. There's even a [[garnish]] of crumbled treats on top — but only a measured amount, or it'll be too rich for her.

Whiskers watches from her perch on the kitchen counter (which she's not supposed to be on, but it's her birthday, so you let it slide). Her tail swishes with [[curiosity]] as you mix and measure. Every now and then she lets out a soft meow, as if to say, "Hurry up!"

This cake is more than food — it's a [[gesture]] of how much she means to you. A [[symbolic]] way of saying: you matter, you're loved, and you deserve something special.

But to make it truly perfect, the math has to be perfect. Every fraction, every portion, every step. Don't let her down on her [[momentous]] day.`,
      vocab: {
        elaborate: 'detailed and carefully planned',
        meticulous: 'very careful and exact about details',
        garnish: 'a small decoration on food',
        curiosity: 'the desire to learn or know more',
        gesture: 'an action that expresses a feeling',
        symbolic: 'standing for something deeper',
        momentous: 'very important; a big moment',
      },
    },
    {
      id: 'birthday-feast',
      title: 'A Feast for Mochi',
      passage: `Mochi turns four today. To celebrate, you've decided to host a small [[banquet]] just for her. No party hats, no candles — just plates and plates of her absolute favorite foods, prepared in just the right amounts.

The plan is [[ambitious]]: five small courses, served one after another. Each course requires careful preparation. Each portion must be measured to the gram, because while Mochi loves to eat, her stomach is delicate. Too much rich food at once will leave her [[lethargic]] for hours.

You start with the appetizer: a small bowl of warmed milk with a hint of tuna oil. Then a salmon mousse. Then chicken liver pâté. Each dish has its own recipe, its own fractions to calculate. You stir, measure, plate, and present each one with [[flourish]].

Mochi approaches the first dish with [[reverence]], as if she knows this is a special day. She sniffs. She licks. She purrs. Then she eats with the [[refined]] manners of a queen at a state dinner.

You watch her closely, [[gauging]] her reaction to each course. Is she still hungry? Was the portion right? Should the next dish be a little smaller? The decisions come fast, and the math must be right.

By the end of the feast, Mochi is full, content, and curled up in a small purring loaf. You did it. You gave her a birthday she'll remember — or at least one her stomach won't soon forget.`,
      vocab: {
        banquet: 'a fancy meal with many courses',
        ambitious: 'aiming for something difficult and grand',
        lethargic: 'sleepy and slow-moving',
        flourish: 'with a fancy or showy motion',
        reverence: 'deep respect',
        refined: 'elegant and polished',
        gauging: 'measuring or judging carefully',
      },
    },
  ],

  'vet-day': [
    {
      id: 'vet-vitamins',
      title: 'The Vet Visit',
      passage: `Luna's annual checkup didn't go as smoothly as expected. The vet found that she was slightly underweight and her vitamin levels were low.

"Nothing serious," the vet [[reassured]] you. "But she needs a daily vitamin routine for the next two weeks. Each dose is small, but the amounts must be exact. Vitamins are powerful — too much can be just as bad as too little."

You took home a small bottle of liquid vitamins and a syringe for measuring. The vet's instructions were [[explicit]]: morning dose at half a milliliter, evening dose at three-quarters. Mix it into her food. Never skip. Never double up. Be [[steadfast]].

Luna, for her part, was [[suspicious]] of the new flavor in her food at first. She sniffed her bowl carefully, took one tentative bite, then gave you a look as if to say, "What did you do to my dinner?"

But she ate. And the next day, she ate again. And the day after that.

Each correct dose was a small [[contribution]] to her recovery. Day by day, you noticed the changes: her fur grew shinier, her eyes brighter, her energy returning. The vet had been right — the vitamins were [[indispensable]].

Today, you're back at the [[regimen]] again. Each measurement must be perfect. Get it right, and Luna will be at full health by week's end. Get it wrong, and she could feel worse than before.`,
      vocab: {
        reassured: 'told something to remove worry',
        explicit: 'clearly and exactly stated',
        steadfast: 'firmly committed; not changing',
        suspicious: 'not trusting; thinking something is wrong',
        contribution: 'something added to a larger effort',
        indispensable: 'absolutely necessary',
        regimen: 'a regular plan or routine',
      },
    },
    {
      id: 'vet-checkup',
      title: 'Recovery Plan',
      passage: `Whiskers came home from the vet with a small bag of pills and a feeding schedule that looked like a math textbook. She'd been [[diagnosed]] with a mild kidney issue — common in older cats, the vet said, but manageable with the right diet.

"Her meals need to be smaller but more frequent," the vet explained. "Each one needs the right balance of protein and water. The amounts are [[non-negotiable]]. If you give her too much protein, it'll strain her kidneys further."

The schedule called for five small meals throughout the day instead of the usual two big ones. Each meal had a different recipe. Each recipe had different fractions of ingredients. It felt [[overwhelming]] at first.

You sat at the kitchen table with a notebook and worked through the plan step by step. You made charts. You labeled containers. You set timers on your phone. The whole system was [[intricate]], but you knew it was necessary.

Whiskers, [[oblivious]] to the science behind it all, just liked that she was getting fed more often. She would meow at you a few minutes before each scheduled meal, as if she'd already memorized the timetable.

After a few weeks of [[steadfast]] effort, her energy returned. Her appetite normalized. The vet, at her follow-up visit, called the improvement [[remarkable]].

Today is another day on the plan. Whiskers is counting on you to do the math.`,
      vocab: {
        diagnosed: 'identified as having a medical condition',
        'non-negotiable': 'cannot be changed or argued against',
        overwhelming: 'too much to handle at first',
        intricate: 'having many small connected parts',
        oblivious: 'not aware of what\'s happening',
        steadfast: 'firmly committed; not giving up',
        remarkable: 'unusual and worth noticing',
      },
    },
  ],

  // ============================= ROCKET ============================= //

  'satellite-network': [
    {
      id: 'sat-network-comm',
      title: 'The Communications Network',
      passage: `Mission Control is counting on you. Three communications satellites need to be in orbit by the end of the day — they will form the [[backbone]] of a new global network that connects schools, hospitals, and emergency services in remote regions of the world.

The pressure is [[immense]]. Each satellite costs hundreds of millions of dollars. Each launch must be flawless. There is no room for failure, and no time for delays.

The engineering team has spent two years preparing for this. They've reviewed every calculation, tested every component, and run dozens of simulations. But now, the final assembly falls to you. Each satellite has four critical systems: fuel, power, wiring, and payload. Every one must be configured with [[meticulous]] precision.

You sit at your station and review the launch protocol. Each math problem represents a real engineering decision. Get the fuel mixture wrong, and the rocket won't reach orbit. Miscalculate the wiring, and the satellite's signal will fail. Mistakes [[cascade]] in complex systems — one error can ruin everything that follows.

"Stay focused," your supervisor tells you over the comms. "We launch in sequence — satellite one, then two, then three. Each one builds on the last. The world is watching."

You take a deep breath and check the schedule. Three launches. Zero failures allowed. The mission is [[ambitious]], but the team is ready. With your [[diligence]] and accurate math, the network will be operational by sunset.

The clock is ticking. Begin the first calculation.`,
      vocab: {
        backbone: 'the main support structure',
        immense: 'enormous; very great',
        meticulous: 'extremely careful about details',
        cascade: 'to flow down in a chain reaction',
        ambitious: 'aiming for something difficult',
        diligence: 'careful and consistent effort',
      },
    },
    {
      id: 'sat-network-trio',
      title: 'Three Satellites, One Chance',
      passage: `The press conference is at six o'clock tomorrow morning. The CEO of the space company will stand before reporters from around the world and announce that the new satellite network is fully [[operational]] — but only if today's launches succeed.

The mission requires three launches in a single day. Each satellite must reach a different orbit at a different altitude. Each launch must hit its [[trajectory]] exactly, or the satellite will be lost in space, drifting uselessly.

You arrive at the control room early. The launch director walks you through the day's schedule. Three rockets. Three windows. Three precise sets of calculations.

"This is a [[delicate]] operation," she says. "One satellite alone can't do the job. We need all three working together to provide global coverage. Lose any one of them and the network has [[gaps]]. Gaps that customers will notice. Gaps that competitors will exploit."

She points to the rocket on the launchpad, gleaming in the morning sun. "Each rocket has four systems: fuel, electricity, wiring, payload. Every system depends on accurate math. The engineers have done their part. Now you have to do yours."

The pressure feels [[palpable]]. You can almost taste it in the air. But you've trained for this. You know the math. You understand the [[consequences]] of error.

Take your seat. Pull up the first launch sequence. The countdown is about to begin.`,
      vocab: {
        operational: 'working and ready to use',
        trajectory: 'the path of a moving object',
        delicate: 'requiring careful handling',
        gaps: 'empty spaces or missing parts',
        palpable: 'so strong it can almost be felt',
        consequences: 'the results of an action',
      },
    },
  ],

  'recovery': [
    {
      id: 'recovery-rebuild',
      title: 'Second Chance',
      passage: `Yesterday's launch was a disaster. The rocket lifted off at dawn, climbed for thirty seconds, then [[disintegrated]] in a fireball above the Atlantic Ocean. The cause: a single miscalculation in the fuel mixture. One small error. One catastrophic result.

The whole team is [[demoralized]]. The launch director is in meetings with company executives. The engineers are reviewing footage frame by frame. Reporters are asking hard questions on the news.

But the rocket factory has not stopped working. A new rocket has been built — almost identical to the one that failed, but with every system [[rigorously]] tested. It now sits on the launchpad, waiting.

Today is your chance to redeem the program. There will be just one launch. Just one. And it must be perfect.

"The whole world is watching us," the launch director tells you in a quiet voice. "Investors. Customers. Reporters. They want to know if yesterday was a fluke or a sign of deeper problems. The only way to answer them is with a flawless launch."

You sit down at your station. The math problems on your screen represent decisions that real engineers would make. The numbers are not just numbers — they are propellant volumes, voltage levels, cable lengths, and payload weights. They are the [[essence]] of a working spacecraft.

You take a long breath. The [[burden]] is heavy, but you are [[determined]]. Yesterday's failure does not define today. With careful math and steady focus, you will give this rocket the perfect launch it deserves.`,
      vocab: {
        disintegrated: 'broke apart into many pieces',
        demoralized: 'losing hope or spirit',
        rigorously: 'in a strict and thorough way',
        essence: 'the most important part of something',
        burden: 'something heavy or difficult to carry',
        determined: 'firmly decided to succeed',
      },
    },
    {
      id: 'recovery-engineers',
      title: 'Rebuilding Trust',
      passage: `In the engineering bay, the head engineer is showing you the new rocket. It looks exactly like the one that exploded yesterday — same shape, same size — but she assures you that nothing inside is the same.

"Every part has been [[scrutinized]]," she explains. "We tore down the old design, reviewed every weld, every wire, every weld. Then we rebuilt from scratch. This rocket is the most thoroughly tested machine we've ever assembled."

You walk around the rocket slowly. There's a small dent on the side from where a worker dropped a wrench — a [[blemish]] that was deemed cosmetic and left alone. Otherwise, the rocket is [[pristine]].

"Today's launch isn't just about getting payload into orbit," the engineer continues. "It's about [[restoring]] the team's confidence. People work for years on these projects. When a rocket fails, it doesn't just lose hardware — it crushes [[morale]]. Today, we need to remind ourselves what we're capable of."

She hands you a tablet showing the launch sequence. Four systems to configure. Four sets of calculations to get right. Then the countdown, the ignition, and — if all goes well — a perfect launch into the morning sky.

"No pressure," she says with a small smile.

You smile back, though both of you know the [[stakes]] are enormous. You sit at your station and begin the first calculation. Slowly. Carefully. With the focus of someone who understands that one number can change everything.`,
      vocab: {
        scrutinized: 'examined very carefully',
        blemish: 'a small mark or flaw',
        pristine: 'completely clean and untouched',
        restoring: 'bringing something back to its original state',
        morale: 'the spirit and confidence of a group',
        stakes: 'what could be won or lost',
      },
    },
  ],

  'mars-prep': [
    {
      id: 'mars-cargo',
      title: 'Supply Run to Mars',
      passage: `The Mars colony is real. Twelve scientists have been living in pressurized habitats on the red planet for nearly a year, and now they need [[provisions]] — food, equipment, replacement parts, and most importantly, a new air filtration system for one of the habitats.

The Mars mission requires four supply launches in a single session. Each rocket carries different cargo. Each launch must reach a precise orbit so that the supplies can be transferred to the Mars transit vehicle, which then ferries them to the surface.

The Mars colonists are depending on you. They have only enough food for another month, and one of their water [[purifiers]] is failing. If any of the launches go wrong, they could be in real trouble.

"You're behind schedule," your team lead reminds you. "The launch director wanted these supplies ready three days ago. We've been pushing the engineers to work faster, but we can't [[compromise]] on quality. Each calculation must still be perfect."

You stare at the screen. Four rockets. Four sets of math problems. Each one [[pivotal]] to the survival of the Mars team.

You think about the colonists. They are scientists, mostly — astronomers, geologists, biologists. They are far from home, in a place no human had ever lived before. They depend on rockets like the ones you're about to assemble. They depend on people like you doing the math right.

It feels like a heavy [[obligation]]. But it's also an honor. Let's get to work.`,
      vocab: {
        provisions: 'supplies of food and other necessities',
        purifiers: 'devices that clean something',
        compromise: 'to lower standards to get something done',
        pivotal: 'critically important; a turning point',
        obligation: 'a duty you must fulfill',
      },
    },
    {
      id: 'mars-deadline',
      title: 'The Window Closes',
      passage: `Mars and Earth do a [[celestial]] dance through space. For most of the year, the two planets are too far apart for a [[feasible]] supply mission. But once every two years, they pass close enough that rockets can make the journey efficiently. This window is open for only a few weeks. You're at the end of it.

The mission control room is buzzing. Engineers run from one console to another. The launch director is shouting at someone on the phone. There's coffee everywhere.

"Four launches today, no exceptions," the director announces over the loudspeaker. "If we miss this window, the next launch opportunity is two years from now. That means two more years of the Mars team [[rationing]] supplies. We can't let that happen."

You sit at your station, surrounded by the [[chaos]]. The math problems on your screen represent decisions about real cargo. Food packs. Replacement parts. Scientific instruments. A new robotic rover for surface exploration.

"Focus," you tell yourself. The pressure is intense, but [[panic]] won't help. You need to work [[methodically]]. One problem at a time. One launch at a time.

You take a deep breath and begin. The first rocket is ready. The fuel system needs calibration. Your fingers hover over the keyboard. The number you choose will determine whether this rocket reaches Mars — or doesn't.

Trust your math. Trust your training. The window is closing. Let's launch.`,
      vocab: {
        celestial: 'related to the sky and outer space',
        feasible: 'possible to do',
        rationing: 'limiting amounts to make supplies last',
        chaos: 'complete disorder',
        panic: 'sudden uncontrollable fear',
        methodically: 'in an orderly, careful way',
      },
    },
  ],

  'storm-window': [
    {
      id: 'storm-radar',
      title: 'Racing the Weather',
      passage: `The meteorologist points at the radar screen with a [[grave]] expression. A massive storm system is approaching the launch site from the southwest. By midnight, the entire area will be under heavy rain, lightning, and high winds. Once the storm arrives, no rocket can launch safely.

That gives you exactly twelve hours to get two rockets off the ground.

"This is the launch window," the director explains. "It's [[narrow]], but it's enough — if we stick to our schedule and don't waste time. Each rocket needs four systems calibrated. Each system needs perfect math. We do this right, we launch twice and lose nothing. We mess up, and we lose the whole day."

You can see the storm clouds on the horizon already, dark and [[ominous]]. The wind has picked up. The flag near the launchpad whips back and forth.

The launchpad crew works in [[urgent]] but disciplined motion. Trucks deliver fuel. Engineers run final inspections. The whole site has the feeling of a battlefield where everyone knows their job.

You sit down at your console and pull up the first launch sequence. The numbers on the screen blur for a moment as you concentrate. Then they sharpen into focus.

"Storm arrival estimated: ten hours and forty-three minutes," the loudspeaker announces.

There's no time for [[hesitation]]. No second-guessing. You need to think clearly, work quickly, and calculate accurately. The [[fate]] of the mission depends on it.

Begin the math.`,
      vocab: {
        grave: 'serious and worried',
        narrow: 'small; not much room',
        ominous: 'giving a sense that something bad is coming',
        urgent: 'requiring immediate action',
        hesitation: 'pausing because of uncertainty',
        fate: 'what is going to happen',
      },
    },
    {
      id: 'storm-evacuate',
      title: 'Before the Lightning',
      passage: `Hurricane Vega is forty-eight hours away from making landfall. Once it arrives, the entire launch site will need to be evacuated. The personnel will leave. The launchpad will be locked down. Any rocket not launched will sit there for weeks, waiting out the storm and the cleanup.

You have time for two launches before the [[evacuation]] order takes effect. Two rockets, fully assembled and waiting, just need their final systems calibrated.

The launch director paces in front of the main display. "The Coast Guard has already given us our [[deadline]]. Forty-eight hours — and then we go. No exceptions, no extensions. We launch what we can launch, and the rest stays grounded."

You feel the weight of the moment. These are not [[trivial]] launches. One satellite carries weather monitoring equipment — including, [[ironically]], better sensors to track future hurricanes. The other carries [[essential]] supplies for the International Space Station.

If you don't launch them in time, the weather satellite will be delayed by months. The ISS will have to ration supplies. Real people, doing real work, depend on what you do in the next two days.

You take your seat at the calculations console. The screen shows the first launch sequence. Fuel system. Power supply. Wiring. Payload. Each one must be configured with [[absolute]] precision.

Outside, the wind is already picking up. The clouds are darkening. But for now, the sky is still clear enough for a launch.

It's time. Start the math.`,
      vocab: {
        evacuation: 'leaving a place because of danger',
        deadline: 'the last possible time to do something',
        trivial: 'small or unimportant',
        ironically: 'in a way that is strangely opposite to what is expected',
        essential: 'absolutely necessary',
        absolute: 'complete and total',
      },
    },
  ],

  'iss-resupply': [
    {
      id: 'iss-astronauts',
      title: 'The Astronauts are Waiting',
      passage: `Three hundred miles above Earth, six astronauts on the International Space Station are running low on supplies. Their food rations are stretched thin. Their oxygen [[reserves]] are dropping. They've been [[improvising]] with what they have — using duct tape for repairs and rationing meals to one and a half per day instead of three.

A resupply mission is overdue. Three of them, actually. The rockets are ready. The cargo is loaded. All they need is for you to launch them, one after another, today.

"The crew is counting on us," the mission director says solemnly. "They've radioed in twice this week, asking when the launches are coming. They're [[professional]] about it, but you can hear the worry in their voices."

You think about what life must be like on the ISS right now. Cramped. Hungry. [[Anxious]]. The astronauts are scientists and pilots and engineers — but they're also human beings, far from home, depending on the ground crew to keep them alive.

You sit down at your console. Three launches. Each rocket carries different cargo: food, water, oxygen tanks, replacement parts. Each launch needs four systems configured perfectly. Each set of math problems represents a chance to help the astronauts.

"No pressure," your supervisor murmurs as he walks by. But you both know there is plenty of pressure. The astronauts are not abstract. They are real people with names and families.

Take a breath. Focus. The first launch is about to begin, and the [[outcome]] depends on your math being [[impeccable]].`,
      vocab: {
        reserves: 'extra supplies kept for emergencies',
        improvising: 'making do with what is available',
        professional: 'acting in a calm, skilled way at work',
        anxious: 'worried and nervous',
        outcome: 'the final result',
        impeccable: 'perfect with no flaws',
      },
    },
    {
      id: 'iss-supply-pod',
      title: 'Cargo for Orbit',
      passage: `The International Space Station orbits Earth sixteen times a day, but its supplies don't last forever. Today, you're sending up three cargo pods — small unmanned rockets carrying the most [[crucial]] supplies first.

The first pod has food: dried meals, fresh fruit (a [[luxury]] in space), and protein bars. The second pod carries scientific equipment for the astronauts' next round of experiments. The third pod is the most [[significant]] — it includes a replacement part for the ISS's water recycling system, which has been [[malfunctioning]] for weeks.

"If we don't get that recycling part up there, the crew will have to use bottled water," the mission director explains. "And that's expensive, heavy, and not sustainable. We need this launch."

You look up at the screen showing the live feed from inside the ISS. One of the astronauts is floating near a camera, doing a routine inspection. She has no idea you're watching, no idea that her water supply [[hinges]] on the math you're about to do.

The first rocket is ready. Fuel system needs calibration. Power supply needs configuration. Wiring needs the right cable lengths. Payload needs the right weight calculations. Each math problem is connected to a real component on the rocket.

You crack your knuckles, then place your fingers on the keyboard. The countdown clock starts. Three launches. Three [[opportunities]] to do the right math. The astronauts are counting on you.

Let's begin.`,
      vocab: {
        crucial: 'extremely important',
        luxury: 'something nice but not necessary',
        significant: 'important and meaningful',
        malfunctioning: 'not working properly',
        hinges: 'depends on',
        opportunities: 'chances to do something',
      },
    },
  ],

  'first-flight': [
    {
      id: 'first-flight-debut',
      title: 'The Maiden Voyage',
      passage: `Today is the [[debut]] of the Falcon-9 Mark II — a brand new rocket design that has taken three years to develop. Engineers from across the country have come to watch the launch. Investors are flying in to see whether their money has been well spent. Reporters from major newspapers are setting up their cameras.

No one has ever launched this rocket before. There has been no test flight. The design is solid on paper, and every simulation has been successful, but [[theory]] and reality are not the same. A first flight is always uncertain.

"This is the [[culmination]] of years of work," the chief engineer tells you, her voice betraying the slightest [[tremor]] of nervousness. "If today goes well, we have a contract for twelve more rockets. If today goes badly, the company might shut down the program entirely."

You sit at your console and review the launch sequence one more time. Four systems. Each one a [[novel]] design with new components, new materials, new specifications. Each one requires careful math.

"There's no margin for error today," the director adds. "If anything goes wrong, we won't have a [[fallback]]. This is our one shot to prove the design works."

You feel the pressure, but you also feel a sense of [[privilege]]. You are part of history. The first flight of a new rocket happens only once, and you are here to make it happen.

The countdown clock appears on the main screen. The fuel system needs calibration first. Take a deep breath. Start the math. The world is watching.`,
      vocab: {
        debut: 'a first public appearance',
        theory: 'an idea about how something works',
        culmination: 'the final result of a long effort',
        tremor: 'a small shaking',
        novel: 'new and different',
        fallback: 'a backup plan',
        privilege: 'a special honor',
      },
    },
    {
      id: 'first-flight-test',
      title: 'A New Design',
      passage: `For three years, the engineering team at Stellar Aerospace has been working on a [[revolutionary]] new rocket. Today, that rocket sits on the launchpad, ready for its first flight ever.

The rocket is different from anything that's come before it. It uses a new type of fuel that burns more efficiently. Its wiring is made from a lighter material. Its payload bay is larger and more [[versatile]]. If everything works as designed, this rocket will [[transform]] the satellite launch industry.

But "if" is a big word in space exploration. New designs sometimes have problems that only [[manifest]] during flight. A perfect simulation can still produce an imperfect rocket. The team is [[apprehensive]] but hopeful.

"Today is what we call a 'demonstrator' flight," the lead engineer explains. "We're not carrying a real payload — just a dummy weight, because we don't want to risk a real satellite on a maiden voyage. But the launch itself must be perfect. Every system must perform as expected."

You walk around the rocket one more time, taking it in. The sleek silver body. The shiny new fins. The careful welds. There is something [[exhilarating]] about being part of something brand new.

You take your seat at the math console. Four systems to configure. Each one needs precise calculations based on the new design specifications. There is no room for shortcuts. The future of the program depends on getting today's launch exactly right.

The countdown begins. You're ready.`,
      vocab: {
        revolutionary: 'bringing about big changes',
        versatile: 'able to be used in many ways',
        transform: 'to completely change',
        manifest: 'to appear or show itself',
        apprehensive: 'nervous about what might happen',
        exhilarating: 'making one feel excited and alive',
      },
    },
  ],
};

export function pickNarrativeForScenario(scenarioId, lastNarrativeId = null) {
  const list = NARRATIVES[scenarioId];
  if (!list || list.length === 0) return null;
  if (list.length === 1) return list[0];
  const pool = list.filter(n => n.id !== lastNarrativeId);
  return pool[Math.floor(Math.random() * pool.length)];
}
