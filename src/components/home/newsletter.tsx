"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({ email: z.email("Enter an email address like name@example.com.") });

export function Newsletter() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  const onValid = () => {
    toast.success("Demo only: your address is valid, but nothing was sent or saved.");
    reset();
  };

  return (
    <Section id="newsletter" tone="cream" aria-labelledby="newsletter-title">
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <div>
          <h2 id="newsletter-title" className="text-heading">Newsletter demo</h2>
          <p id="newsletter-note" className="mt-3 max-w-md text-lead">This form shows how signing up would work. There is no mailing list, and your address never leaves your browser.</p>
        </div>
        <form noValidate onSubmit={handleSubmit(onValid)} className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : "newsletter-note"} {...register("email")} />
            <Button type="submit">Try the demo</Button>
          </div>
          {errors.email && <p id="email-error" role="alert" className="text-sm font-semibold text-destructive">{errors.email.message}</p>}
        </form>
      </div>
    </Section>
  );
}
