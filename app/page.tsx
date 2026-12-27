/** Title screen. The 18+ gate and lobby are added in a later step. */
export default function HomePage() {
  return (
    <main className='flex flex-1 flex-col items-center justify-center text-center'>
      <h1 className='font-display text-5xl uppercase tracking-widest'>
        After <span className='text-red'>Hours</span>
      </h1>
      <p className='mt-3 text-mute'>
        A game for two. It gets hotter every round.
      </p>
    </main>
  );
}
