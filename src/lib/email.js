const RESERVED_DOMAINS = ["example.com", "example.net", "example.org", "example", "test", "invalid", "localhost"];

export function validateEmail(email) {
  if (!email) return "El email es obligatorio.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Email no válido.";
  const domain = email.split("@")[1].toLowerCase().replace(/\.$/, "");
  if (RESERVED_DOMAINS.some((reserved) => domain === reserved || domain.endsWith(`.${reserved}`))) {
    return "Introduce un email real; no se admiten dominios de ejemplo.";
  }
  return null;
}
