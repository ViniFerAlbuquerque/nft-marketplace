import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  UserRound,
  Wallet,
  ShoppingCart,
  Heart,
  BadgePercent,
  Download,
  Headphones,
  LogOut,
  Trash2,
} from "lucide-react";

import {
  getCurrentUser,
  logout,
} from "../features/auth/authService";

type SavedWallet = {
  id: string;
  name: string;
  address: string;
  displayName?: string;
  network?: string;
  profileName?: string;
  secondaryAddress?: string;
  walletType?: string;
  referralCode?: string;
  email?: string;
  ensName?: string;
  ensExtension?: string;
};

function readWallets(userId: string): SavedWallet[] {
  try {
    const raw = localStorage.getItem(
      `kurio_wallets_${userId}`
    );

    const data = raw ? JSON.parse(raw) : [];

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

const inputClass =
  "h-10 w-full min-w-0 rounded-sm border " +
  "border-[#493022] bg-transparent px-3 " +
  "text-[12px] text-[#f4e9d9] outline-none " +
  "placeholder:text-[#957a61] " +
  "focus:border-[#d9904b]";

const labelClass =
  "mb-2 block text-[12px] text-[#f4e9d9]";

const menuClass =
  "flex w-full items-center gap-3 px-4 py-3 " +
  "text-left text-[13px] text-[#d9904b] " +
  "transition-colors hover:bg-[#38251a]";

const buttonClass =
  "rounded-sm bg-[#d9904b] px-4 py-3 " +
  "text-[12px] font-bold text-[#140d0a] " +
  "transition-colors hover:bg-[#e9a869]";

export default function Wallets() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const [wallets, setWallets] = useState<SavedWallet[]>(
    () => (user ? readWallets(user.id) : [])
  );

  const [editingId, setEditingId] = useState(
    wallets[0]?.id ?? ""
  );

  const [displayName, setDisplayName] = useState(
    wallets[0]?.displayName ?? user?.name ?? ""
  );

  const [name, setName] = useState(
    wallets[0]?.name ?? ""
  );

  const [network, setNetwork] = useState(
    wallets[0]?.network ??
      (wallets[0] ? "ethereum" : "")
  );

  const [profileName, setProfileName] = useState(
    wallets[0]?.profileName ?? ""
  );

  const [address, setAddress] = useState(
    wallets[0]?.address ?? ""
  );

  const [secondaryAddress, setSecondaryAddress] =
    useState(wallets[0]?.secondaryAddress ?? "");

  const [walletType, setWalletType] = useState(
    wallets[0]?.walletType ?? ""
  );

  const [referralCode, setReferralCode] = useState(
    wallets[0]?.referralCode ?? ""
  );

  const [email, setEmail] = useState(
    wallets[0]?.email ?? user?.email ?? ""
  );

  const [ensName, setEnsName] = useState(
    wallets[0]?.ensName ?? ""
  );

  const [ensExtension, setEnsExtension] = useState(
    wallets[0]?.ensExtension ?? ".eth"
  );

  const [sameWallet, setSameWallet] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!user) {
    return (
      <main className="min-h-screen bg-[#140d0a] p-10 text-center text-[#f4e9d9]">
        <h1 className="mb-4 text-2xl font-bold">
          Faça login para acessar suas carteiras
        </h1>

        <Link
          to="/login"
          className="text-[#d9904b]"
        >
          Entrar
        </Link>
      </main>
    );
  }

  function save(next: SavedWallet[]) {
    if (!user) return;

    localStorage.setItem(
      `kurio_wallets_${user.id}`,
      JSON.stringify(next)
    );

    setWallets(next);
  }

  function handleLogout() {
    logout();
    void navigate({ to: "/login" });
  }

  function resetForm() {
    setEditingId("");
    setDisplayName(user?.name ?? "");
    setName("");
    setNetwork("");
    setProfileName("");
    setAddress("");
    setSecondaryAddress("");
    setWalletType("");
    setReferralCode("");
    setEmail(user?.email ?? "");
    setEnsName("");
    setEnsExtension(".eth");
    setError("");
    setSuccess("");
  }

  function handleEdit(wallet: SavedWallet) {
    setEditingId(wallet.id);
    setDisplayName(
      wallet.displayName ?? user?.name ?? ""
    );
    setName(wallet.name);
    setNetwork(wallet.network ?? "ethereum");
    setProfileName(wallet.profileName ?? "");
    setAddress(wallet.address);
    setSecondaryAddress(
      wallet.secondaryAddress ?? ""
    );
    setWalletType(wallet.walletType ?? "");
    setReferralCode(wallet.referralCode ?? "");
    setEmail(wallet.email ?? user?.email ?? "");
    setEnsName(wallet.ensName ?? "");
    setEnsExtension(wallet.ensExtension ?? ".eth");
    setError("");
    setSuccess("");
  }

  function handleRemove(id: string) {
    const next = wallets.filter(
      (wallet) => wallet.id !== id
    );

    save(next);

    if (editingId === id) {
      if (next[0]) {
        handleEdit(next[0]);
      } else {
        resetForm();
      }
    }

    setSuccess("Carteira removida com sucesso.");
  }

  function handleSave(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    const normalizedAddress = address.trim();

    const isValidAddress =
      network === "solana"
        ? /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(
            normalizedAddress
          )
        : /^0x[a-fA-F0-9]{40}$/.test(
            normalizedAddress
          );

    if (!isValidAddress) {
      setError(
        network === "solana"
          ? "Informe um endereço Solana válido."
          : "Informe um endereço Ethereum ou Polygon válido."
      );
      return;
    }

    const duplicated = wallets.some((wallet) => {
      if (
        wallet.id === editingId ||
        (wallet.network ?? "ethereum") !== network
      ) {
        return false;
      }

      return network === "solana"
        ? wallet.address === normalizedAddress
        : wallet.address.toLowerCase() ===
            normalizedAddress.toLowerCase();
    });

    if (duplicated) {
      setError("Esta carteira já está cadastrada.");
      return;
    }

    const newWallet: SavedWallet = {
      id: editingId || crypto.randomUUID(),
      name: name.trim(),
      address: normalizedAddress,
      displayName: displayName.trim(),
      network,
      profileName: profileName.trim(),
      secondaryAddress: secondaryAddress.trim(),
      walletType,
      referralCode: referralCode.trim(),
      email: email.trim(),
      ensName: ensName.trim(),
      ensExtension,
    };

    const next = editingId
      ? wallets.map((wallet) =>
          wallet.id === editingId
            ? newWallet
            : wallet
        )
      : [...wallets, newWallet];

    try {
      save(next);
      setEditingId(newWallet.id);
      setSuccess("Carteira salva com sucesso.");
    } catch {
      setError("Não foi possível salvar a carteira.");
    }
  }

  const mainWallet = wallets[0];
  const additionalWallets = wallets.slice(1);

  return (
    <main className="min-h-screen bg-[#140d0a] px-5 pb-20 pt-8 font-mono text-[#f4e9d9]">
      <div className="mx-auto grid max-w-[1200px] items-start gap-7 lg:grid-cols-[310px_minmax(0,1fr)]">

        {/* MENU LATERAL */}
        <aside className="h-fit bg-[#241612]">

          <h1 className="px-4 pb-3 pt-5 text-[16px] font-bold">
            Meu perfil
          </h1>

          <nav aria-label="Menu do colecionador">

            <Link
              to="/profile"
              className={menuClass}
            >
              <UserRound size={17} />
              Dados do perfil
            </Link>

            <Link
              to="/wallets"
              aria-current="page"
              className={`${menuClass} border-l-4 border-[#d9904b] bg-[#38251a]`}
            >
              <Wallet size={17} />
              Carteiras
            </Link>

            <button
              type="button"
              disabled
              className={`${menuClass} disabled:cursor-not-allowed`}
            >
              <ShoppingCart size={17} />
              Atividade
            </button>

            <button
              type="button"
              disabled
              className={`${menuClass} disabled:cursor-not-allowed`}
            >
              <Heart size={17} />
              Lista de interesse
            </button>

            <button
              type="button"
              disabled
              className={`${menuClass} disabled:cursor-not-allowed`}
            >
              <BadgePercent size={17} />
              Ofertas
            </button>

            <button
              type="button"
              disabled
              className={`${menuClass} disabled:cursor-not-allowed`}
            >
              <Download size={17} />
              Arquivos baixados
            </button>

            <button
              type="button"
              disabled
              className={`${menuClass} disabled:cursor-not-allowed`}
            >
              <Headphones size={17} />
              Suporte
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className={`${menuClass} border-t border-[#493022]`}
            >
              <LogOut size={17} />
              Sair
            </button>

          </nav>
        </aside>

        {/* CONTEÚDO PRINCIPAL */}
        <section className="min-w-0">

          {/* CABEÇALHO */}
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-[16px] font-bold">
                Carteira principal
              </h2>

              <p className="mt-1 text-[12px] leading-5 text-[#b99b79]">
                Cadastre suas carteiras para utilização
                demonstrativa no marketplace.
              </p>
            </div>

            <button
              type="button"
              onClick={resetForm}
              className="text-[13px] text-[#d9904b] hover:underline"
            >
              Adicionar
            </button>
          </div>

          {/* FORMULÁRIO */}
          <form onSubmit={handleSave}>

            <div className="grid gap-x-7 gap-y-7 sm:grid-cols-2">

              {/* LINHA 1 - ESQUERDA */}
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
                  value={displayName}
                  onChange={(event) =>
                    setDisplayName(event.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>

              {/* LINHA 1 - DIREITA */}
              <div>
                <label
                  htmlFor="walletName"
                  className={labelClass}
                >
                  Apelido da carteira
                  <span className="text-[#d9904b]">*</span>
                </label>

                <input
                  id="walletName"
                  value={name}
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>

              {/* LINHA 2 - ESQUERDA */}
              <div>
                <label
                  htmlFor="network"
                  className={labelClass}
                >
                  Rede
                  <span className="text-[#d9904b]">*</span>
                </label>

                <select
                  id="network"
                  value={network}
                  onChange={(event) =>
                    setNetwork(event.target.value)
                  }
                  required
                  className={`${inputClass} bg-[#140d0a]`}
                >
                  <option value="">
                    Selecione uma rede
                  </option>
                  <option value="ethereum">
                    Ethereum
                  </option>
                  <option value="polygon">
                    Polygon
                  </option>
                  <option value="solana">
                    Solana
                  </option>
                </select>
              </div>

              {/* LINHA 2 - DIREITA */}
              <div>
                <label
                  htmlFor="profileName"
                  className={labelClass}
                >
                  Nome do perfil
                  <span className="text-[#d9904b]">*</span>
                </label>

                <input
                  id="profileName"
                  value={profileName}
                  onChange={(event) =>
                    setProfileName(event.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>

              {/* LINHA 3 - ESQUERDA */}
              <div>
                <label
                  htmlFor="walletAddress"
                  className={labelClass}
                >
                  Endereço da carteira
                  <span className="text-[#d9904b]">*</span>
                </label>

                <input
                  id="walletAddress"
                  value={address}
                  onChange={(event) =>
                    setAddress(event.target.value)
                  }
                  placeholder={
                    network === "solana"
                      ? "Endereço Solana"
                      : "Endereço 0x da carteira"
                  }
                  required
                  className={inputClass}
                />
              </div>

              {/* LINHA 3 - DIREITA */}
              <div className="flex items-end">
                <input
                  aria-label="ENS ou carteira secundária"
                  value={secondaryAddress}
                  onChange={(event) =>
                    setSecondaryAddress(
                      event.target.value
                    )
                  }
                  placeholder="ENS ou carteira secundária (opcional)"
                  className={inputClass}
                />
              </div>

              {/* LINHA 4 - ESQUERDA */}
              <div>
                <label
                  htmlFor="walletType"
                  className={labelClass}
                >
                  Tipo de carteira
                  <span className="text-[#d9904b]">*</span>
                </label>

                <select
                  id="walletType"
                  value={walletType}
                  onChange={(event) =>
                    setWalletType(event.target.value)
                  }
                  required
                  className={`${inputClass} bg-[#140d0a]`}
                >
                  <option value="">
                    Selecione uma carteira
                  </option>
                  <option value="metamask">
                    MetaMask
                  </option>
                  <option value="walletconnect">
                    WalletConnect
                  </option>
                  <option value="coinbase">
                    Coinbase Wallet
                  </option>
                  <option value="trustwallet">
                    Trust Wallet
                  </option>
                  <option value="phantom">
                    Phantom
                  </option>
                  <option value="other">
                    Outra carteira
                  </option>
                </select>
              </div>

              {/* LINHA 4 - DIREITA */}
              <div>
                <label
                  htmlFor="referralCode"
                  className={labelClass}
                >
                  Código de indicação
                  <span className="text-[#d9904b]">*</span>
                </label>

                <input
                  id="referralCode"
                  value={referralCode}
                  onChange={(event) =>
                    setReferralCode(event.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>

              {/* LINHA 5 - ESQUERDA */}
              <div>
                <label
                  htmlFor="walletEmail"
                  className={labelClass}
                >
                  E-mail
                  <span className="text-[#d9904b]">*</span>
                </label>

                <input
                  id="walletEmail"
                  type="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  required
                  className={inputClass}
                />
              </div>

              {/* LINHA 5 - DIREITA */}
              <div>
                <label
                  htmlFor="ensName"
                  className={labelClass}
                >
                  Nome ENS
                  <span className="text-[#d9904b]">*</span>
                </label>

                <div className="flex gap-2">

                  <select
                    aria-label="Extensão do nome"
                    value={ensExtension}
                    onChange={(event) =>
                      setEnsExtension(event.target.value)
                    }
                    className={`${inputClass} w-[80px] shrink-0 bg-[#140d0a]`}
                  >
                    <option value=".eth">.eth</option>
                    <option value=".poly">.poly</option>
                    <option value=".sola">.sola</option>
                  </select>

                  <input
                    id="ensName"
                    value={ensName}
                    onChange={(event) =>
                      setEnsName(event.target.value)
                    }
                    required
                    className={inputClass}
                  />

                </div>
              </div>

            </div>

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
                className="mt-5 text-[12px] text-[#d9904b]"
              >
                {success}
              </p>
            )}

            {/* BOTÃO SALVAR */}
            <button
              type="submit"
              className={`mt-8 ${buttonClass}`}
            >
              Salvar carteira
            </button>

          </form>

          {/* CARTEIRA SECUNDÁRIA */}
          <section className="mt-8">

            <div className="flex flex-wrap items-center justify-between gap-4">

              <h2 className="text-[16px] font-bold">
                Carteira secundária
              </h2>

              <div className="flex flex-wrap items-center gap-3">

                <label className="flex cursor-pointer items-center gap-2 text-[12px]">
                  <input
                    type="checkbox"
                    checked={sameWallet}
                    disabled={!mainWallet}
                    onChange={(event) =>
                      setSameWallet(event.target.checked)
                    }
                    className="accent-[#d9904b]"
                  />

                  Igual à carteira principal
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setSameWallet(false);
                    resetForm();
                  }}
                  className="text-[13px] text-[#d9904b] hover:underline"
                >
                  Adicionar
                </button>

              </div>
            </div>

            {sameWallet && mainWallet ? (
              <p className="mt-3 text-[12px] text-[#b99b79]">
                Utilizando os dados da carteira principal:
                {" "}{mainWallet.name}.
              </p>
            ) : additionalWallets.length === 0 ? (
              <p className="mt-2 text-[12px] text-[#b99b79]">
                Você ainda não adicionou uma carteira
                secundária.
              </p>
            ) : (
              <div className="mt-4 space-y-3">

                {additionalWallets.map((wallet) => (
                  <article
                    key={wallet.id}
                    className="flex items-center gap-4 border border-[#493022] bg-[#241612] p-4"
                  >
                    <Wallet
                      size={20}
                      className="shrink-0 text-[#d9904b]"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="text-[13px] font-bold">
                        {wallet.name}
                      </h3>

                      <p className="mt-1 break-all text-[11px] text-[#b99b79]">
                        {wallet.address}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleEdit(wallet)}
                      className="text-[12px] text-[#d9904b] hover:underline"
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleRemove(wallet.id)
                      }
                      aria-label={`Remover ${wallet.name}`}
                      className="text-[#b99b79] hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </article>
                ))}

              </div>
            )}

          </section>

          {/* CARTEIRA PRINCIPAL SALVA */}
          {mainWallet && (
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#493022] pt-4 text-[12px]">

              <span className="text-[#b99b79]">
                Carteira principal: {mainWallet.name}
              </span>

              <button
                type="button"
                onClick={() => handleEdit(mainWallet)}
                className="text-[#d9904b] hover:underline"
              >
                Editar
              </button>

              <button
                type="button"
                onClick={() =>
                  handleRemove(mainWallet.id)
                }
                className="text-[#b99b79] hover:text-red-400"
              >
                Remover
              </button>

            </div>
          )}

          <p className="mt-8 text-[10px] leading-5 text-[#957a61]">
            Ambiente demonstrativo. Nenhuma carteira real
            será conectada e nenhuma transação blockchain
            será realizada.
          </p>

        </section>
      </div>
    </main>
  );
}