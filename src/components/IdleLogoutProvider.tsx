import { useCallback } from "react";
import type { ReactNode } from "react";
import { useAuth, useClerk } from "@clerk/clerk-react";
import { IdleTimerProvider } from "react-idle-timer";
import type { PresenceType, IIdleTimer } from "react-idle-timer";

// 1 minute in milliseconds
const IDLE_LOGOUT_MS = 1 * 60 * 1000; // adjust as needed

export const IdleLogoutProvider = ({ children }: { children: ReactNode }) => {
  const { isSignedIn } = useAuth();
  const { signOut } = useClerk();

  const handlePresenceChange = useCallback(
    async (presence: PresenceType, idleTimer?: IIdleTimer) => {
      // Only log out when every tab is idle.
      if (presence.type === "idle" && idleTimer?.isLastActiveTab()) {
        if (isSignedIn) {
          console.log("User has been idle for 1 minute. Signing out...");
          await signOut();
        }
      }
    },
    [isSignedIn, signOut]
  );

  return (
    <IdleTimerProvider
      timeout={IDLE_LOGOUT_MS}
      crossTab
      name="clerk-idle-timer"
      syncTimers={1000}
      onPresenceChange={handlePresenceChange}
      eventsThrottle={1000}
    >
      {children}
    </IdleTimerProvider>
  );
};
