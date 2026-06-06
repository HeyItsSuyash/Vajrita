import { apiRequest } from "../api/client";
import { useAuthStore } from "../store/auth.store";
import { clearSession, saveSession } from "./session";

export async function requestOtp(phone: string) {
  // Dummy OTP implementation
  useAuthStore.getState().setOtpSent();
}

export async function resendOtp() {
  const { pendingPhone } = useAuthStore.getState();
  if (!pendingPhone) {
    throw new Error("Phone number missing");
  }

  await requestOtp(pendingPhone);
}

export async function completeOtpLogin(code: string) {
  const { pendingPhone, pendingName } = useAuthStore.getState();
  
  if (!pendingPhone) {
    throw new Error("Phone number is missing.");
  }

  const payload = await apiRequest<{
    user: import("@vajrita/shared").AuthenticatedUser;
    tokens: import("@vajrita/shared").SessionTokens;
  }>(
    "/api/auth/exchange",
    {
      method: "POST",
      body: JSON.stringify({
        phone: pendingPhone,
        otp: code,
        name: pendingName || undefined,
      }),
    },
    false,
  );

  await saveSession(payload.tokens, payload.user);
}

export async function restoreSession() {
  try {
    const me = await apiRequest<import("@vajrita/shared").AuthenticatedUser>("/api/auth/me");
    useAuthStore.getState().setSession({
      accessToken: useAuthStore.getState().accessToken ?? "",
      user: me,
    });
  } catch {
    await clearSession();
  } finally {
    useAuthStore.getState().setBootstrapped(true);
  }
}

export async function logOut() {
  await clearSession();
}
