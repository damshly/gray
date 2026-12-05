import type { JsonLdObject } from "@/lib/schema";

interface JsonLdProps {
  data: JsonLdObject;
  /** Markup id, useful when a page emits more than one graph. */
  id?: string;
}

/**
 * Renders structured data as a plain <script> tag — Next's guidance for
 * JSON-LD, since this is data rather than executable code. `<` is escaped so a
 * string in the payload can never close the tag early.
 */
export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default JsonLd;
