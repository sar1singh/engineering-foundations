export default function ProjectThumb({ slug }: { slug: string }) {
  return (
    <div className="thumb">
      <img src={`/images/projects/${slug}.png`} alt="" loading="lazy" />
    </div>
  );
}
