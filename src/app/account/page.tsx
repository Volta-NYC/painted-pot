export default function AccountPage() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="rounded-[2rem] border border-ink/10 bg-white/88 p-8 shadow-[0_24px_70px_rgba(20,32,49,0.10)] backdrop-blur md:p-10">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.28em] text-terracotta">Account</p>
          <h1 className="font-display text-4xl font-black leading-tight text-ink md:text-5xl">Log in to your account</h1>
          <p className="mt-4 text-lg leading-8 text-ink/72">
            Use this page to access your account and account support links.
          </p>
          <div className="mt-8 max-w-sm">
            <button
              type="button"
              className="rounded-full bg-plum px-6 py-3 text-sm font-extrabold uppercase tracking-[0.2em] text-cream transition hover:bg-teal"
            >
              Log in
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
