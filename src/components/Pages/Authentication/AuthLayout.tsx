import Image from "next/image";
import authBg from "@/assets/auth/auth-background.png";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

/**
 * Auth shell: the branded gadget photo fills the full viewport and a
 * left-to-right gradient keeps the form legible on top of it. Content lives over
 * the darkened left side, so the controls here are intentionally styled for a
 * dark surface (see AuthFields) regardless of the app theme, like a hero over a
 * photo. `100dvh - 6rem` leaves room for the sticky navbar.
 */
const AuthLayout = ({ title, subtitle, children, footer }: AuthLayoutProps) => {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Full-bleed background image */}
      <Image
        src={authBg}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Legibility overlay: darkens the photo evenly so the centered card reads */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Centered glass card */}
      <div className="relative z-10 flex min-h-[calc(100dvh-6rem)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-white/70">{subtitle}</p>
          </div>

          {children}

          {footer && (
            <div className="mt-6 text-center text-sm text-white/70">{footer}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;