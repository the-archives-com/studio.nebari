import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1c1814] px-6 py-16 text-[#eee7dc]">
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-5xl flex-col">

        {/* MASTHEAD */}

<header className="border-b border-[#eee7dc]/15 pb-10">
  <div className="grid items-center gap-10 md:grid-cols-[1fr_320px]">

    {/* MASTHEAD TEXT */}

    <div>
      <p className="text-xs uppercase tracking-[0.35em] text-[#b9aa91]">
        Independent Studio
      </p>

      <h1 className="mt-4 text-4xl font-light tracking-wide sm:text-6xl">
        Nebari Studio
      </h1>

      <p className="mt-4 text-lg italic text-[#b9aa91]">
        Roots first. Growth second.
      </p>
    </div>

    {/* MAKER'S MARK */}

    <div className="flex justify-center md:justify-end">
      <Image
        src="/nebari-studio-mark.png"
        alt="Nebari Studio"
        width={1536}
        height={1024}
        priority
        className="h-auto w-full max-w-[280px]"
      />
    </div>

  </div>
</header>

        {/* INTRODUCTION */}

        <section className="max-w-2xl py-16 sm:py-24">
          <p className="text-2xl font-light leading-relaxed sm:text-3xl">
            A small independent studio for ideas,
            experiments and useful things.
          </p>

          <p className="mt-7 max-w-xl leading-8 text-[#b9aa91]">
            Nebari Studio is where projects take root —
            built quietly, tested thoughtfully, and allowed
            to grow into whatever they need to become.
          </p>
        </section>

        {/* PROJECTS */}

        <section className="border-t border-[#eee7dc]/15 py-12">
          <p className="text-xs uppercase tracking-[0.3em] text-[#b9aa91]">
            Growing here
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">

            <Link
              href="https://nebari.com.au"
              className="group rounded-2xl border border-[#eee7dc]/15 bg-[#262019] p-7 transition-all hover:-translate-y-1 hover:border-[#b9aa91]/60"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-[#8fa184]">
                Creative Community
              </p>

              <h2 className="mt-4 text-2xl font-light">
                Nebari Gallery
              </h2>

              <p className="mt-4 leading-7 text-[#b9aa91]">
                Personal Studios where creative work can
                grow, with selected pieces brought together
                in a shared Gallery.
              </p>

              <p className="mt-7 text-sm text-[#eee7dc]">
                Visit the Gallery
                <span className="ml-2 transition-all group-hover:ml-3">
                  →
                </span>
              </p>
            </Link>

            <Link
              href="https://local-legend.com.au"
              className="group rounded-2xl border border-[#eee7dc]/15 bg-[#262019] p-7 transition-all hover:-translate-y-1 hover:border-[#b9aa91]/60"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-[#8fa184]">
                Mindful Exploration
              </p>

              <h2 className="mt-4 text-2xl font-light">
                Local Legend
              </h2>

              <p className="mt-4 leading-7 text-[#b9aa91]">
                A quiet field journal for noticing places,
                photographs and moments worth remembering.
              </p>

              <p className="mt-7 text-sm text-[#eee7dc]">
                Explore Local Legend
                <span className="ml-2 transition-all group-hover:ml-3">
                  →
                </span>
              </p>
            </Link>

          </div>
        </section>

        {/* FOOTER */}

        <footer className="mt-auto border-t border-[#eee7dc]/15 pt-8">
          <p className="text-sm text-[#756b5d]">
            Nebari Studio · Perth, Western Australia
          </p>

          <p className="mt-3 text-xs italic text-[#756b5d]/70">
            Mostly it&apos;s a stick in a pot.
          </p>
        </footer>

      </div>
    </main>
  );
}