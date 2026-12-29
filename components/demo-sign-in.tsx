import { signInWithPassphrase } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { DEMO_PASSPHRASE } from "@/lib/demo";

export const DemoSignIn = () => (
  <form
    action={signInWithPassphrase}
    aria-labelledby="demo-heading"
    className="flex flex-col gap-4 rounded-xl border border-dashed p-6"
  >
    <div className="flex flex-col gap-2">
      <h2 id="demo-heading" className="font-heading text-lg font-bold">
        Just looking around?
      </h2>
      <p className="text-muted-foreground text-sm leading-relaxed">
        Sign in with the demo passphrase{" "}
        <code className="text-foreground font-mono break-words">
          {DEMO_PASSPHRASE}
        </code>
        . Everyone shares the demo, so anyone can see, change or delete the
        trips you add. It&apos;s cleared every night.
      </p>
    </div>
    <input type="hidden" name="passphrase" value={DEMO_PASSPHRASE} />
    <Button type="submit" variant="outline" size="lg">
      Try the demo
    </Button>
  </form>
);
