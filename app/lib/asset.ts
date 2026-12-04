// next/image does not add basePath to `src`, so public assets need it added
// by hand (see next/dist/docs/.../basePath.md#images).
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
