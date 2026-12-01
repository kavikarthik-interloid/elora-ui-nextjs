import AppleIcon from "@/components/icons/apple";
import GoogleIcon from "@/components/icons/google";
import { Button } from "@/components/ui/button";

export default function SocialAuthButtons() {
  return (
    <>
      <div className="mt-3 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="text-center font-inter text-[10px] leading-7 text-secondary">
          or continue with
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="mt-3 flex justify-center gap-5">
        <Button
          type="button"
          variant="icon-fill"
          aria-label="Continue with Google"
          className="flex size-10 items-center justify-center rounded-full"
        >
          <span className="icon-scroll" aria-hidden="true">
            <span className="icon-scroll-track">
              <span>
                <GoogleIcon />
              </span>
              <span>
                <GoogleIcon />
              </span>
            </span>
          </span>
        </Button>
        <Button
          type="button"
          variant="icon-fill"
          aria-label="Continue with Apple"
          className="flex size-10 items-center justify-center rounded-full"
        >
          <span className="icon-scroll" aria-hidden="true">
            <span className="icon-scroll-track">
              <span>
                <AppleIcon />
              </span>
              <span>
                <AppleIcon />
              </span>
            </span>
          </span>
        </Button>
      </div>
    </>
  );
}
