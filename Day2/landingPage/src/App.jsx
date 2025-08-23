export default function App() {
  return (
    <div className="relative w-screen min-h-screen bg-neutral-950 text-neutral-50 flex flex-col items-center overflow-hidden ">
      <header class="w-full flex items-center justify-between px-8 py-6 relative z-30">
        <div class="flex items-center space-x-2">
          <div class="w-6 h-6 border-2 border-white rounded-full flex items-center justify-center">
            <div class="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <span class="font-bold text-lg">cobalt</span>
        </div>
        <nav class="flex items-center space-x-6">
          <a href="#" class="text-sm text-white">Blog</a>
          <button className="relative px-4 py-2 border border-neutral-800 rounded-xl bg-black">
            Join the waitlist
            <div className="absolute inset-x-0 -bottom-px h-px w-full bg-gradient-to-r from-transparent via-sky-400 to-transparent"></div>
          </button>
        </nav>
      </header>
      {/* Hero Section (on top) */}
      <div className="mt-52 flex flex-col items-center relative z-30">
        <h1 className="max-w-2xl font-bold text-6xl text-center tracking-tight leading-tight bg-gradient-to-b from-neutral-50 to-neutral-500 text-transparent bg-clip-text">
          Unleash the power of intuitive finance
        </h1>
        <p className="max-w-2xl text-neutral-400 text-center mt-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo omnis hic animi doloremque assumenda beatae quas quibusdam
          molestias. Here are some fellows who can't stop. Italina. Nobis perspiciatis ullam corporis iusto rerum, magnam.
        </p>
        <div className="mt-8 flex justify-center">
          <button className="relative px-4 py-2 border border-neutral-800 rounded-xl">
            Join the waitlist
            <div className="absolute inset-x-0 -bottom-px h-px w-full bg-gradient-to-r from-transparent via-sky-400 to-transparent"></div>
          </button>
        </div>
      </div>

      {/* Blue gradient background (middle layer) */}
      <div className="absolute inset-x-0 top-0 h-[40vh] z-10 bg-gradient-to-b from-sky-900/40 via-sky-800/20 to-transparent"></div>

    </div>
  );
}
