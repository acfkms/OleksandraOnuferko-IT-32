import Link from "next/link";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Home</Link> |{" "}
          <Link href="/catalog">Tasks</Link> |{" "}
          <Link href="/form">Add Task</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}