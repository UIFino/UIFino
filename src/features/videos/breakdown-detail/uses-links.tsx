import { Link } from "@/i18n/navigation";
import { findVideoById } from "@/registry/videos/library";

/** Entry ids from our library: a link when the entry is published, plain text otherwise. */
export function UsesLinks({ ids }: { readonly ids: readonly string[] }) {
  if (ids.length === 0) return <span className="text-subtle">—</span>;
  return (
    <ul className="m-0 grid list-none gap-1 p-0">
      {ids.map((id) =>
        findVideoById(id) ? (
          <li key={id} className="min-w-0">
            <Link
              href={`/videos/${id}`}
              className="font-mono text-[11.5px] break-all text-accent-text underline-offset-2 hover:underline"
            >
              {id}
            </Link>
          </li>
        ) : (
          <li key={id} className="min-w-0 font-mono text-[11.5px] break-all text-subtle">
            {id}
          </li>
        )
      )}
    </ul>
  );
}
