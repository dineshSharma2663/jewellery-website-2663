import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="py-32">
      <Container>
        <h1 className="text-h1 max-w-[16ch]">This piece isn&rsquo;t in our showroom</h1>
        <p className="mt-6 max-w-[48ch] text-lead text-muted">The link may be old or mistyped. Browse the collections, or ask us and we&rsquo;ll find it.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/collections" size="lg">Browse collections</Button>
          <Button href="/visit" variant="outline" size="lg">Contact us</Button>
        </div>
      </Container>
    </section>
  );
}
