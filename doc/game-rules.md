# Game rules

- Two players take turns rolling one die.
- Passing Start earns 1 heart.
- Heat rises every 6 rolls, up to the cap chosen in the lobby.
- "Get tied" sends you to the "Tied up" corner.
- First to the heart goal (12, 20 or 30) wins.
- Either player can skip, cool down or stop at any time.

Numbers live in `lib/game/constants.ts`.

## Claiming hearts

- Timed cards unlock when the countdown ends.
- Untimed cards need the partner to press and hold.
- Skip is always available.

## Heat and drafts

- Every game starts at Flirty and rises every 6 rolls, up to your limit.
- Tap the bars to turn it up or down. This restarts the 6-roll count.
- "Cool it down" on a card drops one level and deals a new card.
- "Menu" keeps the game as a draft. Starting a new game replaces it.

## Rooms

- Claim an empty room for 4 hearts; upgrade your own for 3, up to level 3.
- Landing on your partner's room means paying rent, a favour with no hearts.
- Rent is limited by both the room's level and the current heat.
- Favours are listed in `data/rooms.ts`.

## Duels and ratings

- Duel tiles: both play and the winner takes 2 hearts. Cards are in `data/duels.ts`.
- After a Dare or Tease, the partner adds a bonus: warm 0, hot 1, on fire 2.

## Temptation shop

- Double it (2): the watching partner doubles a timed card.
- Your turn instead (3): the partner performs the challenge for no hearts.
- I'm in charge (5): bought before rolling; you still get your roll.
- One power per card. Skipping or cooling down refunds it.

## Secret wishes

- Before the first roll, each player may seal one wish.
- The winner's wish is revealed; their partner can say yes or no.
- Wishes are saved unencrypted on the device and cleared by stopping or starting a new game.
