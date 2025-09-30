import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid = /.+@.+\..+/.test(email);
    if (!isValid) {
      setError("Please enter a valid email");
      return;
    }
    setError("");
    // TODO: wire up API call
    console.log("Subscribed:", email);
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-12 md:px-8 lg:px-10">
      <div className="flex flex-col items-center justify-center bg-gradient-to-b from-pink-100/70 to-white p-10 gap-4 md:gap-6">
        <h1 className="text-2xl font-bold md:text-3xl">
          Get Exclusive Offers On Your Email
        </h1>
        <p className="text-sm font-medium text-neutral-500">
          Subscribe to our newsletter ans stay updated
        </p>
        <form onSubmit={handleSubmit} className="w-full max-w-lg">
          <div className="flex items-center rounded-full border border-neutral-200/70 bg-white/70 p-1 pl-4 shadow-sm backdrop-blur">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email id"
              aria-label="Email address"
              aria-invalid={!!error}
              className="h-12 flex-1 border-none text-base placeholder:text-neutral-400 focus-visible:ring-0"
            />
            <Button
              type="submit"
              className="h-12 rounded-full bg-black px-8 text-white hover:bg-black/90"
            >
              Subscribe
            </Button>
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
