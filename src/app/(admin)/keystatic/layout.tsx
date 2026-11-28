import { Suspense } from "react";
import { connection } from "next/server";
import KeystaticApp from "./keystatic";

// Адмінка рендериться лише в браузері: з Cache Components її не можна пререндерити під час збірки.
async function Admin() {
  await connection();
  return <KeystaticApp />;
}

export default function Layout() {
  return (
    <Suspense>
      <Admin />
    </Suspense>
  );
}
