import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, X } from "lucide-react";
import { register } from "../features/auth/authService";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // BLOQUEAR ROLAGEM E FECHAR COM ESC
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        void navigate({ to: "/" });
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [navigate]);

  // CADASTRO
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (isSubmitting) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2) {
      setError("Informe seu nome completo.");
      return;
    }

    if (!cleanEmail) {
      setError("Informe seu e-mail.");
      return;
    }

    if (password.length < 8) {
      setError("A senha deve ter pelo menos 8 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    if (!acceptedTerms) {
      setError("Confirme que deseja criar sua conta.");
      return;
    }

    setIsSubmitting(true);

    try {
      await register(cleanName, cleanEmail, password);
      await navigate({ to: "/profile" });
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível criar sua conta."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // ESTILO DOS CAMPOS
  const inputClass =
    "h-[50px] md:h-[40px] w-full rounded-lg md:rounded-sm border border-[#493022] " +
    "bg-[#140D0A] md:bg-[#241612] px-3 text-[12px] text-[#f4e9d9] " +
    "placeholder:text-[#957a61] outline-none transition-colors " +
    "focus:border-[#d9904b]";

  const socialButtonClass =
    "flex h-[40px] md:h-[38px] w-full items-center justify-center gap-3 " +
    "rounded-sm border border-[#493022] bg-transparent " +
    "text-[12px] text-[#c8ad92] disabled:cursor-not-allowed";

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[#140D0A] md:bg-black/40 px-0 md:px-4 md:pb-8 font-mono text-[#f4e9d9] md:pt-[160px]">

      {/* MODAL DE CADASTRO */}
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Criar perfil de colecionador"
        className="relative flex min-h-dvh md:min-h-[650px] w-full md:max-w-[500px] flex-col bg-[#140D0A] md:border md:border-[#493022] md:bg-[#241612] md:shadow-2xl"
      >

        {/* BOTÃO FECHAR */}
        <Link
          to="/"
          aria-label="Fechar cadastro"
          className="absolute right-4 top-4 hidden md:block text-[#b99b79] transition-colors hover:text-[#d9904b]"
        >
          <X size={18} strokeWidth={1.5} />
        </Link>

        {/* CONTEÚDO DO MODAL */}
        <div className="mx-auto w-full md:max-w-[404px] flex-1 px-7 pb-6 pt-[120px] md:px-8 md:pb-10 md:pt-12">

          {/* CABEÇALHO */}
          <div className="text-center">
            <Link to="/" className="block text-[30px] font-bold tracking-[0.12em] md:hidden">KURIO</Link>
            <h2 className="mt-[76px] text-[18px] font-semibold md:hidden">Criar perfil de colecionador</h2>
            <h1
              id="register-title"
              className="hidden items-center justify-center gap-2 text-[16px] font-semibold md:flex"
            >
              <Link
                to="/login"
                className="text-[#f4e9d9] transition-colors hover:text-[#d9904b]"
              >
                Entrar
              </Link>

              <span className="text-[#957a61]">
                |
              </span>

              <span className="text-[#d9904b]">
                Criar conta
              </span>
            </h1>

            <p className="mx-auto mt-8 hidden md:block max-w-[320px] text-[12px] leading-5 text-[#b99b79]">
              Crie seu perfil de colecionador e comece
              sua jornada na arte digital.
            </p>
          </div>

          {/* FORMULÁRIO */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 md:mt-6 space-y-3"
          >

            {/* NOME DO USUÁRIO */}
            <div>
              <label
                htmlFor="register-name"
                className="sr-only"
              >
                Nome do usuário
              </label>

              <input
                id="register-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Nome do usuário"
                required
                minLength={2}
                maxLength={100}
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                className={inputClass}
              />
            </div>

            {/* E-MAIL */}
            <div>
              <label
                htmlFor="register-email"
                className="sr-only"
              >
                E-mail
              </label>

              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Digite seu e-mail"
                required
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                className={inputClass}
              />
            </div>

            {/* SENHA */}
            <div className="relative">
              <label
                htmlFor="register-password"
                className="sr-only"
              >
                Senha
              </label>

              <input
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Senha"
                required
                minLength={8}
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                className={`${inputClass} pr-10`}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((value) => !value)
                }
                aria-label={
                  showPassword
                    ? "Ocultar senha"
                    : "Mostrar senha"
                }
                aria-pressed={showPassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b99b79] hover:text-[#d9904b]"
              >
                {showPassword ? (
                  <EyeOff size={16} aria-hidden="true" />
                ) : (
                  <Eye size={16} aria-hidden="true" />
                )}
              </button>
            </div>

            {/* CONFIRMAR SENHA */}
            <div className="relative">
              <label
                htmlFor="register-confirm-password"
                className="sr-only"
              >
                Confirmar senha
              </label>

              <input
                id="register-confirm-password"
                name="confirmPassword"
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                autoComplete="new-password"
                placeholder="Confirmar senha"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                className={`${inputClass} pr-10`}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword((value) => !value)
                }
                aria-label={
                  showConfirmPassword
                    ? "Ocultar confirmação da senha"
                    : "Mostrar confirmação da senha"
                }
                aria-pressed={showConfirmPassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b99b79] hover:text-[#d9904b]"
              >
                {showConfirmPassword ? (
                  <EyeOff size={16} aria-hidden="true" />
                ) : (
                  <Eye size={16} aria-hidden="true" />
                )}
              </button>
            </div>

            {/* CONFIRMAÇÃO DO CADASTRO */}
            <label className="flex cursor-pointer items-start gap-2 py-1">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) =>
                  setAcceptedTerms(event.target.checked)
                }
                className="mt-0.5 h-3 w-3 shrink-0 accent-[#d9904b]"
              />

              <span className="text-[10px] leading-4 text-[#b99b79]">
                Confirmo que desejo criar uma conta na KURIO.
              </span>
            </label>

            {/* MENSAGEM DE ERRO */}
            {error && (
              <p
                role="alert"
                className="rounded-sm border border-red-500/30 bg-red-500/10 p-3 text-[11px] leading-5 text-red-300"
              >
                {error}
              </p>
            )}

            {/* BOTÃO CRIAR CONTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-[60px] md:h-[44px] w-full items-center justify-center rounded-lg md:rounded-sm bg-gradient-to-r from-[#d9904b] to-[#b77b43] md:bg-none md:bg-[#d9904b] text-[13px] font-bold text-[#120b08] transition-colors hover:bg-[#e9a869] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Criando conta..."
                : <><span className="md:hidden">Criar perfil</span><span className="hidden md:inline">Criar conta</span></>}
            </button>
          </form>

          {/* SEPARADOR */}
          <div className="mt-9 mb-3 md:my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#493022]" />

            <span className="whitespace-nowrap text-[11px] text-[#b99b79]">
              Ou continue com
            </span>

            <div className="h-px flex-1 bg-[#493022]" />
          </div>

          {/* CADASTRO SOCIAL */}
          <div className="space-y-3">

            {/* GOOGLE */}
            <button
              type="button"
              disabled
              title="Integração com Google ainda não disponível"
              className={socialButtonClass}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 48 48"
                aria-hidden="true"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.23 5.48-4.74 7.18l7.73 6C44.44 38.03 46.98 31.88 46.98 24.55z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>

              Continuar com Google
            </button>

            {/* FACEBOOK */}
            <button
              type="button"
              disabled
              title="Integração com Facebook ainda não disponível"
              className={socialButtonClass}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="#1877F2"
                aria-hidden="true"
              >
                <path d="M14 21v-8h3l.5-3H14V8c0-.9.3-1.5 1.7-1.5H18V3.8c-.4-.1-1.5-.3-2.8-.3C12.4 3.5 11 5.2 11 8v2H8v3h3v8z" />
              </svg>

              Continuar com Facebook
            </button>
          </div>
          <p className="mt-10 text-center text-[13px] text-[#b99b79] md:hidden">
            Já tem uma conta?{" "}
            <Link to="/login" className="text-[#f4e9d9] hover:text-[#d9904b]">Entre</Link>
          </p>
        </div>

        {/* BARRA INFERIOR LARANJA */}
        <div
          aria-hidden="true"
          className="hidden md:block h-[5px] w-full shrink-0 bg-[#d9904b]"
        />
      </section>
    </div>
  );
}

