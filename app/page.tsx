import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <section className="text-center">
        <h1 className="mb-3 text-3xl font-bold sm:text-4xl">Book your next haircut</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-300">Fast, mobile-friendly booking with reminders and calendar export.</p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/book" className="btn btn-primary">Book now</Link>
          <Link href="/bookings" className="btn btn-secondary">My bookings</Link>
        </div>
      </section>
      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        {[{title:'Classic Cut',desc:'30 min · $25'},{title:'Skin Fade',desc:'45 min · $35'},{title:'Beard Trim',desc:'15 min · $15'}].map((s)=> (
          <div key={s.title} className="card">
            <h3 className="font-semibold">{s.title}</h3>
            <p className="text-sm text-gray-500">{s.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
