
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, X } from "lucide-react";
import { login } from "../features/auth/authService";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // BLOQUEAR ROLAGEM DA HOME E FECHAR COM ESC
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

  // AUTENTICAÇÃO
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Preencha seu e-mail e sua senha.");
      return;
    }

    setIsSubmitting(true);

    try {
      login(email.trim(), password);
      void navigate({ to: "/profile" });
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível entrar. Tente novamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // ESTILO DOS CAMPOS
  const inputClass =
    "h-[50px] w-full rounded-[8px] border border-[#493022] " +
    "bg-transparent px-4 text-[13px] text-[#f4e9d9] " +
    "placeholder:text-[#957a61] outline-none transition-colors " +
    "focus:border-[#d9904b] " +
    "md:h-[40px] md:rounded-sm md:bg-[#241612] md:px-3 md:text-[12px]";

  const socialButtonClass =
    "flex h-[38px] w-full items-center justify-center gap-3 " +
    "rounded-sm border border-[#493022] bg-transparent " +
    "text-[12px] text-[#c8ad92] disabled:cursor-not-allowed";

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[#140d0a] font-mono text-[#f4e9d9] md:bg-black/40 md:px-4 md:pb-8 md:pt-[160px]">

      {/* MODAL DE LOGIN */}
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Entrar na KURIO"
        className="relative flex min-h-dvh w-full flex-col bg-[#140d0a] md:min-h-[600px] md:max-w-[500px] md:border md:border-[#493022] md:bg-[#241612] md:shadow-2xl"
      >

        {/* BOTÃO FECHAR */}
        <Link
          to="/"
          aria-label="Fechar login"
          className="absolute right-4 top-4 hidden text-[#b99b79] transition-colors hover:text-[#d9904b] md:block"
        >
          <X size={18} strokeWidth={1.5} />
        </Link>

        {/* CONTEÚDO DO MODAL */}
        <div className="mx-auto w-full max-w-[480px] flex-1 px-7 pb-6 pt-[120px] md:max-w-[404px] md:px-8 md:pb-10 md:pt-12">

          {/* CABEÇALHO MOBILE */}
          <div className="text-center md:hidden">
            <Link
              to="/"
              aria-label="KURIO - voltar ao início"
              className="inline-block text-[32px] font-bold tracking-[0.12em]"
            >
              KURIO
            </Link>

            <h1
              id="login-title-mobile"
              className="mt-[72px] text-[20px] font-semibold"
            >
              Entrar
            </h1>
          </div>

          {/* CABEÇALHO DESKTOP */}
          <div className="hidden text-center md:block">
            <h1
              id="login-title"
              className="flex items-center justify-center gap-2 text-[16px] font-semibold"
            >
              <span className="text-[#d9904b]">
                Entrar
              </span>

              <span className="text-[#957a61]">
                |
              </span>

              <Link
                to="/register"
                className="text-[#f4e9d9] transition-colors hover:text-[#d9904b]"
              >
                Criar conta
              </Link>
            </h1>

            <p className="mx-auto mt-8 max-w-[320px] text-[12px] leading-5 text-[#b99b79]">
              Entre para gerenciar seus NFTs, coleções e perfil
              de criador.
            </p>
          </div>

          {/* FORMULÁRIO DE LOGIN */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 md:mt-6"
          >

            {/* E-MAIL */}
            <div>
              <label
                htmlFor="login-email"
                className="sr-only"
              >
                E-mail
              </label>

              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="contato@email.com"
                required
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                className={inputClass}
              />
            </div>

            {/* SENHA */}
            <div className="relative mt-3">
              <label
                htmlFor="login-password"
                className="sr-only"
              >
                Senha
              </label>

              <input
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Digite sua senha"
                required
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

            {/* RECUPERAÇÃO DE SENHA */}
            <div className="mt-3 text-right">
              <button
                type="button"
                disabled
                title="Recuperação de senha ainda não disponível"
                className="cursor-not-allowed text-[11px] text-[#d9904b]"
              >
                Esqueceu a senha?
              </button>
            </div>

            {/* MENSAGEM DE ERRO */}
            {error && (
              <p
                role="alert"
                className="mt-4 rounded-sm border border-red-500/30 bg-red-500/10 p-3 text-[12px] text-red-300"
              >
                {error}
              </p>
            )}

            {/* BOTÃO ENTRAR */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-9 flex h-[60px] w-full items-center justify-center rounded-[10px] bg-gradient-to-r from-[#d9904b] to-[#bd8049] text-[16px] font-bold text-[#140d0a] transition-colors hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 md:mt-5 md:h-[44px] md:rounded-sm md:bg-none md:bg-[#d9904b] md:text-[13px]"
            >
              {isSubmitting ? "Entrando..." : "Entrar"}
            </button>
          </form>

          {/* SEPARADOR */}
          <div className="mb-3 mt-10 flex items-center gap-3 md:my-5">
            <div className="h-px flex-1 bg-[#493022]" />

            <span className="whitespace-nowrap text-[11px] text-[#b99b79]">
              Ou continue com
            </span>

            <div className="h-px flex-1 bg-[#493022]" />
          </div>

          {/* LOGIN SOCIAL */}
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

            
        {/* CRIAR CONTA MOBILE */}
        <p className="mt-10 text-center text-[13px] text-[#b99b79] md:hidden">
          Novo na Kurio?{" "}
          <Link
            to="/register"
            className="text-[#f4e9d9] transition-colors hover:text-[#d9904b]"
          >
            Crie uma conta
          </Link>
        </p>  

          </div>
        </div>


        {/* BORDA INFERIOR LARANJA */}
        <div
          aria-hidden="true"
          className="hidden h-[5px] w-full shrink-0 bg-[#d9904b] md:block"
        />
      </section>
    </div>
  );
}
