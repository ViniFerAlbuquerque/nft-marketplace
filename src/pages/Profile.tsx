
import { useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  UserRound,
  Wallet,
  ShoppingCart,
  Heart,
  SquareCheck,
  Download,
  LockKeyhole,
  LogOut,
  Eye,
  EyeOff,
  ImagePlus,
} from "lucide-react";

import {
  getCurrentUser,
  logout,
  updateProfile,
} from "../features/auth/authService";

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(getCurrentUser);

  // DADOS DO PERFIL
  const [displayName, setDisplayName] = useState(
    user?.name ?? ""
  );

  const [username, setUsername] = useState(
    user?.username ?? ""
  );

  const [email, setEmail] = useState(
    user?.email ?? ""
  );

  const [ensName, setEnsName] = useState(
    user?.ensName ?? ""
  );

  const [ensExtension, setEnsExtension] = useState(
    user?.ensExtension ?? ".eth"
  );

  const [walletNickname, setWalletNickname] = useState(
    user?.walletNickname ?? ""
  );

  // AVATAR
  const [avatar, setAvatar] = useState(
    user?.avatar ?? ""
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  // SENHAS
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // MENSAGENS
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // USUÁRIO NÃO AUTENTICADO
  if (!user) {
    return (
      <main className="min-h-screen bg-[#140d0a] px-5 py-16 text-center font-mono text-[#f4e9d9]">
        <h1 className="mb-4 text-2xl font-bold">
          Acesse sua conta
        </h1>

        <p className="mb-6 text-[#b99b79]">
          Entre para visualizar seu perfil.
        </p>

        <Link to="/login" className="text-[#d9904b]">
          Fazer login
        </Link>
      </main>
    );
  }

  // ENCERRAR SESSÃO
  function handleLogout() {
    logout();
    void navigate({ to: "/login" });
  }

  // ALTERAR AVATAR
  function handleAvatar(file: File | undefined) {
    if (!file) return;

    setError("");
    setSuccess("");

    if (
      !["image/jpeg", "image/png", "image/webp"].includes(
        file.type
      )
    ) {
      setError("Selecione uma imagem JPG, PNG ou WEBP.");
      return;
    }

    if (file.size > 1024 * 1024) {
      setError("A imagem deve ter no máximo 1 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
      }
    };

    reader.onerror = () => {
      setError("Não foi possível carregar a imagem.");
    };

    reader.readAsDataURL(file);
  }

  // REMOVER AVATAR
  function handleRemoveAvatar() {
    setAvatar("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  // SALVAR PERFIL
  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (
      currentPassword ||
      newPassword ||
      confirmPassword
    ) {
      setError(
        "A alteração de senha ainda não está disponível na autenticação demonstrativa."
      );
      return;
    }

    try {
      const updatedUser = updateProfile({
        name: displayName.trim(),
        username: username.trim(),
        email: email.trim(),
        ensName: ensName.trim(),
        ensExtension,
        walletNickname: walletNickname.trim(),
        avatar,
      });

      setUser(updatedUser);
      setDisplayName(updatedUser.name);
      setEmail(updatedUser.email);
      setSuccess("Dados do perfil salvos com sucesso.");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Não foi possível salvar o perfil."
      );
    }
  }

  // ESTILOS
  const labelClass =
    "mb-3 block text-[13px] text-[#f4e9d9]";

  const inputClass =
    "h-10 w-full min-w-0 rounded-sm border border-[#493022] " +
    "bg-transparent px-3 text-[13px] text-[#f4e9d9] " +
    "outline-none transition-colors focus:border-[#d9904b]";

  const menuClass =
    "flex min-h-[45px] w-full items-center gap-3 " +
    "px-4 py-3 text-left text-[13px] text-[#d9904b] " +
    "transition-colors hover:bg-[#38251a]";

  const inactiveMenuClass =
    "flex min-h-[45px] w-full items-center gap-3 " +
    "px-4 py-3 text-left text-[13px] text-[#d9904b] " +
    "disabled:cursor-not-allowed";

  return (
    <main className="min-h-screen bg-[#140d0a] px-5 pb-20 pt-8 font-mono text-[#f4e9d9] sm:px-6">

      <div className="mx-auto grid max-w-[1200px] items-start gap-7 md:grid-cols-[310px_minmax(0,1fr)]">

        {/* MENU LATERAL */}
        <aside className="bg-[#241612]">

          <h1 className="px-3 pb-2 pt-4 text-[17px] font-bold">
            Meu perfil
          </h1>

          <nav aria-label="Menu do perfil">

            {/* DADOS DO PERFIL */}
            <Link
              to="/profile"
              aria-current="page"
              className={`${menuClass} border-l-[5px] border-[#d9904b] bg-[#38251a]/40 !pl-3`}
            >
              <UserRound size={17} strokeWidth={1.5} />
              Dados do perfil
            </Link>

            {/* CARTEIRAS */}
            <Link
              to="/wallets"
              className={menuClass}
            >
              <Wallet size={17} strokeWidth={1.5} />
              Carteiras
            </Link>

            {/* ATIVIDADE */}
            <button
              type="button"
              disabled
              title="Funcionalidade ainda não disponível"
              className={inactiveMenuClass}
            >
              <ShoppingCart size={17} strokeWidth={1.5} />
              Atividade
            </button>

            {/* LISTA DE INTERESSE */}
            <button
              type="button"
              disabled
              title="Funcionalidade ainda não disponível"
              className={inactiveMenuClass}
            >
              <Heart size={17} strokeWidth={1.5} />
              Lista de interesse
            </button>

            {/* OFERTAS */}
            <button
              type="button"
              disabled
              title="Funcionalidade ainda não disponível"
              className={inactiveMenuClass}
            >
              <SquareCheck size={17} strokeWidth={1.5} />
              Ofertas
            </button>

            {/* ARQUIVOS BAIXADOS */}
            <button
              type="button"
              disabled
              title="Funcionalidade ainda não disponível"
              className={inactiveMenuClass}
            >
              <Download size={17} strokeWidth={1.5} />
              Arquivos baixados
            </button>

            {/* SEGURANÇA */}
            <a
              href="#seguranca"
              className={menuClass}
            >
              <LockKeyhole size={17} strokeWidth={1.5} />
              Segurança
            </a>

            {/* SAIR */}
            <button
              type="button"
              onClick={handleLogout}
              className={`${menuClass} border-t border-[#493022]`}
            >
              <LogOut size={17} strokeWidth={1.5} />
              Sair
            </button>

          </nav>
        </aside>

        {/* PERFIL DO COLECIONADOR */}
        <section className="min-w-0">

          <h2 className="mb-8 text-[16px] font-semibold">
            Perfil do colecionador
          </h2>

          <form onSubmit={handleSave}>

            {/* DADOS PESSOAIS */}
            <div className="grid gap-x-7 gap-y-7 sm:grid-cols-2">

              {/* LINHA 1 - NOME DE EXIBIÇÃO */}
              <div>
                <label
                  htmlFor="displayName"
                  className={labelClass}
                >
                  Nome de exibição
                  <span className="text-[#d9904b]">*</span>
                </label>

                <input
                  id="displayName"
                  type="text"
                  required
                  maxLength={100}
                  value={displayName}
                  onChange={(event) =>
                    setDisplayName(event.target.value)
                  }
                  className={inputClass}
                />
              </div>

              {/* LINHA 1 - NOME DE USUÁRIO */}
              <div>
                <label
                  htmlFor="username"
                  className={labelClass}
                >
                  Nome de usuário
                  <span className="text-[#d9904b]">*</span>
                </label>

                <input
                  id="username"
                  type="text"
                  required
                  maxLength={50}
                  value={username}
                  onChange={(event) =>
                    setUsername(event.target.value)
                  }
                  className={inputClass}
                />
              </div>

              {/* LINHA 2 - E-MAIL */}
              <div>
                <label
                  htmlFor="profile-email"
                  className={labelClass}
                >
                  E-mail
                  <span className="text-[#d9904b]">*</span>
                </label>

                <input
                  id="profile-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  className={inputClass}
                />
              </div>

              {/* LINHA 2 - NOME ENS */}
              <div>
                <label
                  htmlFor="ensName"
                  className={labelClass}
                >
                  Nome ENS
                  <span className="text-[#d9904b]">*</span>
                </label>

                <div className="flex gap-3">

                  <select
                    aria-label="Extensão do nome ENS"
                    value={ensExtension}
                    onChange={(event) =>
                      setEnsExtension(event.target.value)
                    }
                    className="h-10 w-[78px] shrink-0 rounded-sm border border-[#493022] bg-[#140d0a] px-2 text-[13px] text-[#f4e9d9] outline-none focus:border-[#d9904b]"
                  >
                    <option value=".eth">.eth</option>
                    <option value=".poly">.poly</option>
                    <option value=".sola">.sola</option>
                  </select>

                  <input
                    id="ensName"
                    type="text"
                    required
                    value={ensName}
                    onChange={(event) =>
                      setEnsName(event.target.value)
                    }
                    className={inputClass}
                  />

                </div>
              </div>

              {/* LINHA 3 - APELIDO DA CARTEIRA */}
              <div>
                <label
                  htmlFor="walletNickname"
                  className={labelClass}
                >
                  Apelido da carteira
                  <span className="text-[#d9904b]">*</span>
                </label>

                <input
                  id="walletNickname"
                  type="text"
                  required
                  value={walletNickname}
                  onChange={(event) =>
                    setWalletNickname(event.target.value)
                  }
                  className={inputClass}
                />
              </div>

              {/* LINHA 3 - AVATAR */}
              <div>
                <p className={labelClass}>
                  Avatar
                </p>

                <div className="flex flex-wrap items-center gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#38251a] text-[#d9904b]">

                    {avatar ? (
                      <img
                        src={avatar}
                        alt="Avatar do colecionador"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ImagePlus
                        size={23}
                        strokeWidth={1.5}
                      />
                    )}

                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(event) =>
                      handleAvatar(event.target.files?.[0])
                    }
                  />

                  <button
                    type="button"
                    onClick={() =>
                      fileInputRef.current?.click()
                    }
                    className="h-10 rounded-sm bg-[#d9904b] px-5 text-[12px] font-bold text-[#140d0a] hover:bg-[#e9a869]"
                  >
                    Alterar
                  </button>

                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    className="text-[12px] text-[#f4e9d9] hover:text-[#d9904b]"
                  >
                    Remover
                  </button>

                </div>
              </div>

            </div>

            {/* ALTERAÇÃO DE SENHA */}
            <section
              id="seguranca"
              className="mt-8 scroll-mt-24"
            >

              <h3 className="mb-5 text-[15px] font-medium">
                Alterar senha
              </h3>

              <div className="grid gap-x-7 sm:grid-cols-2">

                <div className="space-y-5">

                  {/* SENHA ATUAL */}
                  <div>
                    <label
                      htmlFor="currentPassword"
                      className={labelClass}
                    >
                      Senha atual
                    </label>

                    <div className="relative">
                      <input
                        id="currentPassword"
                        type={
                          showCurrentPassword
                            ? "text"
                            : "password"
                        }
                        autoComplete="current-password"
                        value={currentPassword}
                        onChange={(event) =>
                          setCurrentPassword(event.target.value)
                        }
                        className={`${inputClass} pr-10`}
                      />

                      <button
                        type="button"
                        aria-label={
                          showCurrentPassword
                            ? "Ocultar senha atual"
                            : "Mostrar senha atual"
                        }
                        onClick={() =>
                          setShowCurrentPassword(
                            (value) => !value
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b99b79]"
                      >
                        {showCurrentPassword ? (
                          <Eye size={16} />
                        ) : (
                          <EyeOff size={16} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* NOVA SENHA */}
                  <div>
                    <label
                      htmlFor="newPassword"
                      className={labelClass}
                    >
                      Nova senha
                    </label>

                    <div className="relative">
                      <input
                        id="newPassword"
                        type={
                          showNewPassword
                            ? "text"
                            : "password"
                        }
                        autoComplete="new-password"
                        value={newPassword}
                        onChange={(event) =>
                          setNewPassword(event.target.value)
                        }
                        className={`${inputClass} pr-10`}
                      />

                      <button
                        type="button"
                        aria-label={
                          showNewPassword
                            ? "Ocultar nova senha"
                            : "Mostrar nova senha"
                        }
                        onClick={() =>
                          setShowNewPassword(
                            (value) => !value
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b99b79]"
                      >
                        {showNewPassword ? (
                          <Eye size={16} />
                        ) : (
                          <EyeOff size={16} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* CONFIRMAR NOVA SENHA */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className={labelClass}
                    >
                      Confirmar nova senha
                    </label>

                    <div className="relative">
                      <input
                        id="confirmPassword"
                        type={
                          showConfirmPassword
                            ? "text"
                            : "password"
                        }
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(event) =>
                          setConfirmPassword(event.target.value)
                        }
                        className={`${inputClass} pr-10`}
                      />

                      <button
                        type="button"
                        aria-label={
                          showConfirmPassword
                            ? "Ocultar confirmação da senha"
                            : "Mostrar confirmação da senha"
                        }
                        onClick={() =>
                          setShowConfirmPassword(
                            (value) => !value
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b99b79]"
                      >
                        {showConfirmPassword ? (
                          <Eye size={16} />
                        ) : (
                          <EyeOff size={16} />
                        )}
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              <p className="mt-3 text-[10px] text-[#957a61]">
                Alteração de senha indisponível nesta demonstração.
              </p>

            </section>

            {/* MENSAGENS */}
            {error && (
              <p
                role="alert"
                className="mt-5 text-[12px] text-red-400"
              >
                {error}
              </p>
            )}

            {success && (
              <p
                role="status"
                className="mt-5 text-[12px] text-green-400"
              >
                {success}
              </p>
            )}

            {/* BOTÃO SALVAR */}
            <button
              type="submit"
              className="mt-8 h-10 w-[130px] rounded-sm bg-[#d9904b] text-[13px] font-bold text-[#140d0a] transition-colors hover:bg-[#e9a869]"
            >
              Salvar
            </button>

          </form>
        </section>
      </div>
    </main>
  );
}
