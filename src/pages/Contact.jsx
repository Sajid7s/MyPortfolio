import { useState } from "react";

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `Portfolio inquiry: ${formData.get("subject")}`,
    );
    const body = encodeURIComponent(
      `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`,
    );

    window.location.href = `mailto:sajids9989@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <main className="flex min-h-dvh items-center bg-white px-4 pt-10 pb-32 text-black sm:px-8 sm:pt-16 lg:px-10 lg:pt-20 lg:pb-36">
      <section className="mx-auto grid w-full max-w-2xl gap-10 sm:gap-12 lg:max-w-6xl lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="flex flex-col justify-center">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-blue-400 sm:mb-5 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            Contact
          </p>
          <h1 className="max-w-xl text-3xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Looking for
            <span className="block text-blue-500">my first role.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-zinc-400 sm:mt-6 sm:text-base">
            I&apos;m a fresher seeking an entry-level developer role. I&apos;m
            ready to contribute, learn from an experienced team, and grow
            through real-world work. I&apos;d be happy to hear about suitable
            opportunities.
          </p>
          <div className="mt-8 border-l border-blue-500/70 pl-4 sm:mt-10">
            <p className="text-sm text-zinc-500">Currently looking for</p>
            <p className="mt-1 text-sm font-medium text-grey-100 sm:text-base">
              Entry-level roles, internships, and graduate opportunities
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 border border-zinc-800 bg-zinc-950 p-5 sm:gap-6 sm:p-8 lg:p-9"
        >
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            <label className="flex min-w-0 flex-col gap-2 text-sm font-medium text-zinc-300">
              Your name
              <input
                autoComplete="name"
                className="h-12 w-full min-w-0 border border-zinc-800 bg-black px-4 text-base text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-red-500"
                name="name"
                placeholder="Jane Smith"
                required
              />
            </label>
            <label className="flex min-w-0 flex-col gap-2 text-sm font-medium text-zinc-300">
              Your email
              <input
                autoComplete="email"
                className="h-12 w-full min-w-0 border border-zinc-800 bg-black px-4 text-base text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-red-500"
                name="email"
                placeholder="jane@example.com"
                required
                type="email"
              />
            </label>
          </div>

          <label className="flex min-w-0 flex-col gap-2 text-sm font-medium text-zinc-300">
            Subject
            <input
              className="h-12 w-full min-w-0 border border-zinc-800 bg-black px-4 text-base text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-red-500"
              name="subject"
              placeholder="Entry-level opportunity"
              required
            />
          </label>

          <label className="flex min-w-0 flex-col gap-2 text-sm font-medium text-zinc-300">
            Message
            <textarea
              className="min-h-36 w-full min-w-0 resize-y border border-zinc-800 bg-black px-4 py-3 text-base text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-red-500 sm:min-h-40"
              name="message"
              placeholder="Tell me a little about it..."
              required
              rows={5}
            />
          </label>

          <button
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-blue-600 px-6 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400 sm:w-auto sm:self-start"
            type="submit"
          >
            {sent ? "Open email draft again" : "Get in touch"}
            <span aria-hidden="true">&rarr;</span>
          </button>
        </form>
      </section>
    </main>
  );
};

export default Contact;
