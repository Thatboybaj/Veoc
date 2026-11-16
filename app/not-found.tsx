import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="rounded-b-2xl bg-paper p-(--frame)">
      <div className="flex min-h-[80svh] flex-col items-start justify-end gap-8 rounded-2xl bg-surface px-gutter pt-[190px] pb-16">
        <p className="font-mono text-label font-light uppercase">Error 404</p>
        <h1 className="max-w-[700px] text-h1 font-medium">
          <span className="text-ink/50">Page not found.</span> This route was never deployed.
        </h1>
        <Button href="/">Back to home</Button>
      </div>
    </section>
  );
}
