export default function Plate({ title, description, category, image }) {
  return (
    <article className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
      {image && (
        // eslint-disable-next-line @next/next/no-img-element -- Load the supplied image directly.
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      )}

      <div className="p-5">
        <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-900">
          {category}
        </span>
        <h2 className="mt-3 text-xl font-bold text-stone-900">{title}</h2>
        <p className="mt-2 leading-relaxed text-stone-700">{description}</p>
      </div>
    </article>
  );
}