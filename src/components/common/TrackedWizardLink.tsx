"use client";

import { Link } from "@/i18n/routing";
import { sendGAEvent } from "@next/third-parties/google";

interface TrackedWizardLinkProps extends Omit<React.ComponentPropsWithoutRef<typeof Link>, 'href'> {
  location: string;
}

export function TrackedWizardLink({ children, location, ...props }: TrackedWizardLinkProps) {
  return (
    <Link 
      {...props} 
      href="/wizard"
      onClick={() => sendGAEvent('event', 'start_wizard', { button_location: location })}
    >
      {children}
    </Link>
  );
}
