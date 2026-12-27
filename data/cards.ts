/**
 * Every card in the game. {p} is replaced with the partner's name.
 * Tags let couples switch whole kinds of play off.
 */
import type { CardCategory, CardTag, HeatLevel } from '@/lib/game/types';

export interface CardText {
  text: string;
  seconds?: number;
  tags?: readonly CardTag[];
}

/** Keeps the deck below easy to read and edit. */
export const c = (
  text: string,
  seconds?: number,
  ...tags: CardTag[]
): CardText => ({
  text,
  seconds,
  tags,
});

export const CARDS: Record<CardCategory, Record<HeatLevel, CardText[]>> = {
  tease: {
    1: [
      c('Whisper the first thing you noticed about {p} into their ear.'),
      c('Give {p} your most shameless wink and pick-up line.'),
      c('Slow dance against {p}.', 60),
      c('Hold eye contact with {p} without laughing.', 30),
    ],
    2: [
      c('Give {p} a slow lap dance.', 45),
      c(
        'Remove one piece of clothing as slowly as you can.',
        undefined,
        'undress',
      ),
      c("Trail your lips along {p}'s neck without actually kissing.", 30),
      c('Whisper what you want to do to {p} later.'),
    ],
    3: [
      c(
        'Strip down one more layer while {p} watches. They may not touch.',
        undefined,
        'undress',
      ),
      c("Sit on {p}'s lap facing them and move to one song.", 90),
      c(
        "Blindfold {p} and keep them guessing where you'll touch next.",
        60,
        'blindfold',
      ),
      c('Describe your favourite memory of the two of you in bed.'),
    ],
    4: [
      c(
        'Put on a private striptease for {p}. Go as far as you like.',
        90,
        'undress',
      ),
      c(
        "Pin {p}'s hands and tease them. They are not allowed to move.",
        90,
        'restraint',
      ),
      c('Tell {p} your dirtiest unspoken fantasy.'),
      c('Bring {p} to the edge of begging, then stop.', 60),
    ],
  },
  touch: {
    1: [
      c('Give {p} a shoulder massage.', 60),
      c("Trace a word on {p}'s back until they guess it."),
      c("Play with {p}'s hair.", 45),
      c("Kiss {p}'s hand like you mean it."),
    ],
    2: [
      c("Massage {p}'s thighs, slowly.", 60),
      c("Run your fingertips under {p}'s shirt.", 45),
      c('Let {p} place your hands anywhere they like.', 30),
      c("Kiss {p}'s neck.", 30),
    ],
    3: [
      c(
        'Give {p} an oil or lotion massage with their top off.',
        120,
        'oil',
        'undress',
      ),
      c('Explore {p} with only your mouth, above the waist.', 60),
      c('{p} picks a body part. Give it your full attention.', 60),
      c("Kiss your way from {p}'s neck to their stomach.", 60),
    ],
    4: [
      c('Lose a layer each, then press skin to skin and kiss.', 90, 'undress'),
      c('{p} is in charge of your hands for this round.', 120),
      c(
        'Blindfolded, {p} receives any touch you choose within their limits.',
        120,
        'blindfold',
      ),
      c('Kiss every place {p} points to.', 90),
    ],
  },
  dare: {
    1: [
      c('Do your sexiest walk across the room.'),
      c('Feed {p} something sweet.', undefined, 'food'),
      c('Text {p} one flirty line right now.'),
      c('Kiss {p} as if it were the first time.', 15),
    ],
    2: [
      c(
        'Kiss {p} with an ice cube or a warm drink still on your lips.',
        30,
        'food',
      ),
      c('Model your underwear for {p}.', undefined, 'undress'),
      c('Let {p} choose what you take off.', undefined, 'undress'),
      c('Make out, no hands allowed.', 60),
    ],
    3: [
      c(
        'Play the rest of this lap wearing one item less.',
        undefined,
        'undress',
      ),
      c('Act out a stranger seducing {p} at a bar.', 90),
      c("Make out in a room you don't usually use.", 90),
      c(
        'Let {p} tie your wrists loosely with something soft until your next turn.',
        undefined,
        'restraint',
      ),
    ],
    4: [
      c('Role-play: {p} names the characters. Stay in them.', 180),
      c('Take {p} to the bedroom. The game can wait.', 300),
      c('{p} gives one command. Obey it, within your limits.'),
      c('Recreate your hottest night together, opening scene only.', 180),
    ],
  },
  truth: {
    1: [
      c("What outfit of {p}'s drives you wild?"),
      c('When did you first want to kiss {p}?'),
      c('What is your favourite thing {p} does with their mouth when talking?'),
      c('What compliment do you secretly want more often?'),
    ],
    2: [
      c('Where do you most like being kissed?'),
      c('What does {p} do that turns you on without knowing it?'),
      c("Where is the riskiest place you've imagined kissing {p}?"),
      c('Lights on or off, and why?'),
    ],
    3: [
      c('What do you want more of in bed?'),
      c("What is one thing you've been shy to ask {p} for?"),
      c('Show {p}, on their body, how you like to be touched.'),
      c('Which moment with {p} do you replay most?'),
    ],
    4: [
      c('Name a fantasy you want to try this month.'),
      c('Who do you want in control tonight? Show it.'),
      c('Tell {p} exactly how you want this game to end.'),
      c("What's one thing that would undo you completely? Let {p} try it."),
    ],
  },
};
