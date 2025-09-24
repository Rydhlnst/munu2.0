import { Button } from "@/components/ui/button";
import { Rating } from "@/components/ui/rating";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="min-h-[70vh] grid items-center mt-12 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1 gap-8 px-6 lg:px-16">
        {/* Left Text Content */}
        <div className="flex flex-col justify-center items-start max-w-3xl gap-3">
          <h3 className="uppercase text-sm text-primary font-semibold">
            Try it Now!
          </h3>
          <h2 className="font-medium text-5xl lg:text-7xl leading-tight">
            Change the way you use your{" "}
            <i className="font-bold">money</i>
          </h2>
          <div className="flex flex-col gap-6 mt-8">
            <p className="text-lg text-muted-foreground">
              From your everyday spending to your long-term savings,
              MUNU is here to help you manage your finances with ease
              and confidence.
            </p>
            <div className="flex items-center justify-start max-w-sm gap-4">
              <Button className="rounded-full" size="lg">
                Get Started Now
              </Button>
              <div className="flex flex-col gap-1">
                <Rating rating={5} showValue={true} />
                <p className="text-sm text-muted-foreground">
                  from 120+{" "}
                  <span className="underline font-semibold text-foreground">
                    reviews
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Grid (Boxes) */}
        <div className="w-full h-full lg:grid hidden lg:grid-cols-2 lg:grid-rows-2 gap-4 place-items-center">
          <div className="bg-primary w-full aspect-square rounded-xl" />
          <div className="bg-secondary w-full aspect-square rounded-xl" />
          <div className="bg-accent w-full aspect-square rounded-xl" />
          <div className="bg-foreground w-full aspect-square rounded-xl" />
        </div>
      </section>
    </div>
  );
}
