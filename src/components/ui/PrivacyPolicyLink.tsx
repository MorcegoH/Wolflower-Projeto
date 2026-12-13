import { AppLink } from './AppLink';

/** Link usado dentro de frases, como no consentimento dos formulários e no aviso de cookies. */
export function PrivacyPolicyLink() {
  return (
    <AppLink
      to="/privacidade"
      className="font-semibold text-[var(--text-link)] underline underline-offset-4"
    >
      Política de Privacidade
    </AppLink>
  );
}
