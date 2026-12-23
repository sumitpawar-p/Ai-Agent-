import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div><h1 className="text-3xl font-semibold">This page doesn&apos;t exist</h1>
        <Link href="/" className="mt-4 inline-block font-semibold text-primary underline">Go to the home page</Link></div>
    </main>
  );
}
