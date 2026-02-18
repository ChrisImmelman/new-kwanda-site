"use client";

export default function WaitlistForm() {
  return (
    <form
      className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="you@company.com"
        className="flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-base text-white outline-none placeholder:text-white/40 focus:border-white/50"
        required
      />
      <button
        type="submit"
        className="rounded-full bg-white px-8 py-3 text-base font-medium text-navy transition-opacity hover:opacity-90"
      >
        Join Waitlist
      </button>
    </form>
  );
}
