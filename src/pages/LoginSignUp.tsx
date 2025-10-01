import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AuthMode = "login" | "signup";

type LoginValues = {
  email: string;
  password: string;
};

type SignupValues = {
  name: string;
  email: string;
  password: string;
};

type FormValues = LoginValues & Partial<SignupValues>;

export const LoginSignUp = () => {
  const [mode, setMode] = useState<AuthMode>("login");

  const schema = useMemo(() => {
    if (mode === "login") {
      return yup.object({
        email: yup.string().email("Invalid email").required("Required"),
        password: yup
          .string()
          .min(6, "Minimum 6 characters")
          .required("Required"),
      });
    }
    return yup.object({
      name: yup
        .string()
        .min(2, "Name must be at least 2 characters")
        .required("Required"),
      email: yup.string().email("Invalid email").required("Required"),
      password: yup
        .string()
        .min(6, "Minimum 6 characters")
        .required("Required"),
    });
  }, [mode]);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: { name: "", email: "", password: "" },
    mode: "onTouched",
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const valid = await schema.validate(values, { abortEarly: false });
      // TODO: replace with API calls
      console.log(mode === "login" ? "Login:" : "Signup:", valid);
      reset();
    } catch (err) {
      if (err && (err as yup.ValidationError).inner) {
        (err as yup.ValidationError).inner.forEach((e) => {
          if (e.path) {
            setError(e.path as keyof FormValues, {
              type: "manual",
              message: e.message,
            });
          }
        });
      }
    }
  };

  return (
    <section className="mx-auto w-full max-w-xl px-6 py-16 md:px-8 lg:px-10">
      <div className="rounded-none border border-neutral-200/70 bg-white p-8 shadow-md">
        <h1 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
          {mode === "login" ? "Login" : "Sign Up"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {mode === "signup" && (
            <div>
              <label className="mb-1 block text-sm font-medium">
                Your name
              </label>
              <Input
                type="text"
                placeholder="Your Name"
                aria-invalid={!!errors.name}
                className="h-12 rounded-none"
                {...register("name")}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.name.message}
                </p>
              )}
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <Input
              type="email"
              placeholder="Email Address"
              aria-invalid={!!errors.email}
              className="h-12 rounded-none"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <Input
              type="password"
              placeholder="••••••••"
              aria-invalid={!!errors.password}
              className="h-12 rounded-none"
              {...register("password")}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {mode === "signup" && (
            <div className="flex items-center gap-3 pt-2">
              <input
                type="checkbox"
                id="terms"
                className="size-4 accent-red-600"
              />
              <label htmlFor="terms" className="text-sm text-neutral-600">
                By continuing, I agree to the terms of use & privacy policy.
              </label>
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-12 rounded-none bg-red-500 text-white text-lg hover:bg-red-600 transition-colors"
            disabled={isSubmitting}
          >
            {mode === "login" ? "Login" : "Create account"}
          </Button>

          <div className="text-sm text-neutral-600">
            {mode === "login" ? (
              <>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className="font-medium text-red-600 hover:underline"
                >
                  Sign up here
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="font-medium text-red-600 hover:underline"
                >
                  Login here
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};
