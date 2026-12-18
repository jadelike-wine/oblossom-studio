import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center">
      <div className="mx-auto max-w-[1200px] px-4 py-24 text-center md:px-5">
        <p className="text-[12px] font-semibold tracking-[0.25em] text-copper uppercase">404 —</p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink md:text-5xl">
          This page didn&apos;t bloom.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-mute">
          The address you followed doesn&apos;t exist. The studio, however, does — start from the homepage.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-semibold text-bg transition-transform hover:-translate-y-px"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}
