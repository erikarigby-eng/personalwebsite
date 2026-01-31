export type WorkType = "Short Story" | "Poem";

export type Story = {
  title: string;
  type: WorkType;
  slug: string;
  dateISO: string; // YYYY-MM-DD
  readTimeMinutes: number;
  tags?: string[];
  teaser: string; // 1–2 sentences max for cards
  content: string; // full text as authored (poems preserve line breaks)
};

function story(
  title: string,
  type: WorkType,
  slug: string,
  dateISO: string,
  readTimeMinutes: number,
  tags: string[] | undefined,
  teaser: string,
  content: string,
): Story {
  return { title, type, slug, dateISO, readTimeMinutes, tags, teaser, content };
}

export const stories: Story[] = [
  story(
    "Apple Pie",
    "Short Story",
    "apple-pie",
    "2026-01-31",
    7,
    ["Dark", "Gothic", "Horror", "Obsession"],
    "A haunting orchard tale of obsession, sisterhood, and a knight who cannot be saved.",
    `The Trees wail with the wind, a sweet melody only the night can sing. I look up to the ceiling, the heavy footsteps of The Knight on the wooden floors, his cries mixing with those of the wind. How I wish I could hold him, comfort him, talk to him– my mourning Knight. He could never feel the same, not yet, not until he truly sees me. I want nothing more than for him to understand that I can fix what my sister did to him.

The wind grows louder as The Knight’s steps grow fainter and farther away, the flickering light of his candle fading as he leaves me in darkness. My line of sight from beneath the basement door is limited, but our evenings always end the same, like ships in the night. My Knight is going to bed– so it's time for me to arise. I strain my ears, catching the telltale sign of the house creaking once more as he adjusts himself into bed. Then the only noise is the night.

I slip my hand over the cold metal door knob, slowly turning it. The hinges don't make a sound as I slide through the space between the door and the wall. The floor above me creaks, and I freeze. He can’t know I’m here, not yet.

I slip through the house on silent feet, pausing outside the bedroom door. It would be so easy to make him perfect right now. I force my gaze away, continuing reluctantly. He’s not ready yet.

The wailing in the orchard beckons, the cold autumn air stinging my cheeks and tugging at my hair as I slip toward the shadows of the trees. My sister and I used to run through the fields before the orchard was planted. I take one last glance at the farm, before disappearing entirely into the trees’ embrace.

The sweet smell of fruit swims in the air. The trees are heavy with apples this time of year. The Knight only eats apples from the town. I’ve never understood why he gets them from the village when the ones here are so perfect…

Another thing to fix. Another thing to teach him.

The apples grow in size as I go deeper into the orchard, a smile spreading on my face. The wind grows louder, like a million voices crying out for a mercy that will never come. My eyes land on an apple, a green one, a rarity, and I can’t help but think of My Knight.

Apple pie.

That’s how I fix everything. My smile grows wider.

With every apple I pick, the wind sings with agony. These are not good enough for My Knight, he deserves the best. He needs the best.

He needs me.

I go deeper into the orchard, my steps hastening. I’m bursting with laughter, humming alongside the constant misery of The Orchard and the mournful night. My eyes catch a Tree deep within the orchard. It’s perfect. The apples are a deep red, almost black, and the sweet smell of fruit practically consumes me.

Sister.

Oh! Her body is truly perfect now, encircled by the hug of nature. It doesn’t draw envy from me, not anymore. Now, I can look upon her perfection with the love that was always hidden beneath those vile feelings she forced on me. Tears spring to my eyes as I turn from a skip to a sprint.

She’s grown since I last saw her.

The closer I get, the more I see how the crooked tree’s curves mimic my sister’s, no longer soft and pleasant like mine but rough and cracking and covered in bark, lovely. Her leaves are a lush green, flowing like hair long since transformed into something better. I hit the tree and climb up Her body, pulling any apple I can down, and relishing in the cries that come from within the bark. I cackle, drawing out my knife.

This will be perfect,
Perfect,
Perfect.

All for him, My Knight. Not hers.

He will see how perfect I can make him.

I see the beautiful apples scattered across the orchard floor, and suddenly, I cannot contain myself. My knife lashes through the apples one by one until I am covered in sweet black juice.

She still has so much room for improvement.

So much more that needs to be fixed.

I stare down at the mess I’ve made.

What have I done? I’m wasting time on her again, when my Knight needs me so desperately.

Yet, I can’t stop myself.

I slowly stand, and with my knife I carve the tree, singing along to the endless cries echoing throughout the orchard.

It’s all her fault.

He was meant to be mine.

I lift the hem of my dress, gathering the spilled fruit. A pie. An apple pie. An enchantment made from the one who tricked him, sister, and once it passes my Knight’s lips, he’ll be freed from her evil spell. He’ll be mine again.

The burn of a rope slides around my waist. I drop my knife, and hear its heavy thud as it hits the ground.

No.

It bites into my skin as I attempt to turn around and see–

“Witch,” murmurs an all too familiar voice.

My heart flutters, frantic as a bird’s wings in flight. He’s never been able to stay away from me. I call to him like he calls to me.

“I need to finish,” I chide him, a playful smirk twisting my lips. My silly Knight. Why can’t he see I’m doing this to fix him, to make him perfect again?

“This stops now.” The waver in his voice doesn’t escape my attention. He doesn’t mean to hurt me. He is just confused.

“Let me go, and it will all be okay. Not all witches are the same, my love. I’m not like those you hunt, not like my sister–”

“Stop!” He barks, his lovely features twisting into malice. “Don’t you dare speak of her!”

So, so desperately confused.

“I can fix it, I can fix you. Everything will be fine, I just need to finish!” I pull against the rope now binding me to the coarseness of my sister’s body, straining for my knife. If I can just break free and get to My Knight–

Flint scrapes steel.

How could he?

We were meant to be everything.

“No,” I growl. “You love me!” The throaty command turns into a laugh.

“No,” my Knight says, horror and grief and rage mingling on his face. “You robbed me of the only woman I’ve ever loved.”

“For that, sorceress, you will burn.”

Suddenly, I can’t stop laughing. The sound is something from nightmares.

Like a murder of crows right before a storm.

I feel a warmth at my back.

He’s come to his senses, he’s going to free me.

I smell it before I see it, and a tear runs down my cheek.

“I only wanted to make everything perfect,” I whisper under my breath.

The burning bark fills my lungs with smoke, and from the corner of my eye I can see the river of orange and red streaming towards me before everything goes white.`,
  ),
  story(
    "The Light Around Me",
    "Poem",
    "the-light-around-me",
    "2026-01-31",
    1,
    ["Poetry", "Nature", "Perspective"],
    "A quiet meditation on watching humanity from a rooted, wordless place.",
    `The light floated around me, with an almost candy-like smell to the air.
I was on cloud nine.

In the park, I saw a young girl on a bench reading, but couldn’t quite make out the title.
Well, that’s a lie—I can’t read.

Oh! Cry me a river, when have I ever needed to read?

The girl looked content, every once in a while glancing up to the soccer field that lay just ahead.
It almost made me wonder if she knew how to read.

The boys on the field were all too joyful as the heat beaded around us.
The grass is too green for a day in autumn, but global warming has its upsides.

A scream sounded from the field, jerking the girl from her book once more.

On the field, a boy had fallen, and his ankle was… well, all wrong.

I was planted in place.
No movement to help those in need.
I had seen thousands of injuries and could help none.

The life of a tree was a sad one.
All I could do was reach out my branches, always the thoughtful one.`,
  ),
  story(
    "No One Ever Knows",
    "Poem",
    "no-one-ever-knows",
    "2026-01-31",
    1,
    ["Poetry", "Coming-of-Age", "Surreal"],
    "Walking home shifts between wonder and fear in a world that never stays the same.",
    `Walking home is never quite the same.
The lights on the trees float around, and glitter brighter than the stars.
The streets filled with people.

Some with the color of silver for hair
Others with a green apple on their heads.

Walking home from school is never quite the same

One day the people around feel safe and comforting
The next there are cloaked figures in dark alleys.

It's the same block but
Walking home is never the same.

The sun
Although its glow is bright
Comes and goes

No one ever knows

Except of the man on the TV screen
Who almost made me scream

Walking home is never quite the same.

A musician on the corner
Who is miles away from his small town fame
Sining songs of his glory days

Walking home is never quite the same

The friends who join you on good days
The strangers that guide you on bad

Walking home can never be the same`,
  ),
  story(
    "Don’t Look at the Sun",
    "Poem",
    "dont-look-at-the-sun",
    "2026-01-31",
    1,
    ["Poetry", "Memory", "Childhood"],
    "A lifelong dare between curiosity and caution, glowing just out of reach.",
    `Don’t look at the sun
Yelled my mother as a stared out the open window towards the orb in the sky

Glowing
Beautiful
Daring me to look

“Why?”

My quite voice whispered as I turned to see her in the front seat

“Then all you’ll see is yellow”
She replied with a hard voice

As the years past

The lantern of the sky pleaded me
Begged me
Coaxed me
Dared me

To gaze at its center

It wasn't until someone handed me a pair of shaded glassed
They took the burn of the fire in the sky away

And I chanced a glance
At my forever taunting friend

1 second
2 seconds
3 seconds

Looking away i could see just the same
My friend smiled although I didn't look again for a while.`,
  ),
];

export type StoryGenreFilter = string;

export const storyGenres: StoryGenreFilter[] = [
  "All",
  ...Array.from(new Set(stories.flatMap((s) => s.tags ?? []))).sort((a, b) =>
    a.localeCompare(b),
  ),
];

export function getStoryBySlug(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}

