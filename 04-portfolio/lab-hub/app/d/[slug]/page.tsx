const DEMOS: Record<string, string> = {
  booking: process.env.NEXT_PUBLIC_BOOKING_URL || "http://localhost:3001",
  outbox: process.env.NEXT_PUBLIC_OUTBOX_URL || "http://localhost:3002",
};

export default async function Demo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const url = DEMOS[slug];
  if (!url) return (<><h1>Demo not found</h1></>);
  return (<>
    <div className="page-head"><div className="wrap">
      <p className="kicker">Demo / {slug}</p>
      <h1>{slug === "booking" ? "Concurrent Seat Booking" : "Transactional Outbox"}</h1>
      <div className="actions"><a className="btn alt" href="/work">Work</a><a className="btn alt" href={url} target="_blank" rel="noreferrer">Open full</a></div>
    </div></div>
    <section><div className="wrap"><iframe className="demo-frame" src={url} title={slug} /></div></section>
  </>);
}
