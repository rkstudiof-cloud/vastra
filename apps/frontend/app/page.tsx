import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="bg-white border rounded-lg p-5 shadow-sm">
        <h2 className="font-semibold mb-2">Welcome 👋</h2>
        <p className="text-sm text-gray-600">
          This is the dev shell. Try the health check and a dummy BigQuery insert.
        </p>
        <div className="mt-4 flex gap-3">
          <Link className="underline text-blue-600" href="/api/health">/api/health</Link>
          <Link className="underline text-blue-600" href="/api/events/issue">/api/events/issue (GET)</Link>
        </div>
      </section>

      <section className="bg-white border rounded-lg p-5 shadow-sm">
        <h3 className="font-medium mb-2">What’s wired</h3>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li>Tailwind + App Router</li>
          <li>BigQuery client utility (reads env)</li>
          <li>API routes for health + dummy event insert</li>
        </ul>
      </section>
    </div>
  );
}
