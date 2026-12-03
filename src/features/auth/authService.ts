export type User = {
  id: string;
  name: string;
  email: string;
  username?: string;
  ensName?: string;
  ensExtension?: string;
  walletNickname?: string;
  avatar?: string;
};

const USERS_KEY = "kurio_demo_users_v2";
const SESSION_KEY = "kurio_session_v1";
const LEGACY_USERS_KEY = "kurio_users_v1";

function readUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const data: unknown = raw ? JSON.parse(raw) : [];

    if (!Array.isArray(data)) return [];

    return data.filter(
      (item): item is User =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.email === "string"
    ).map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
      ensName: user.ensName,
      ensExtension: user.ensExtension,
      walletNickname: user.walletNickname,
      avatar: user.avatar,
    }));
  } catch {
    return [];
  }
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function saveSession(user: User) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getCurrentUser(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);

    if (!raw) return null;

    const data: unknown = JSON.parse(raw);

    if (
      typeof data !== "object" ||
      data === null ||
      !("id" in data) ||
      !("name" in data) ||
      !("email" in data) ||
      typeof data.id !== "string" ||
      typeof data.name !== "string" ||
      typeof data.email !== "string"
    ) {
      return null;
    }

    return {
      id: data.id,
      name: data.name,
      email: data.email,
      username:
        "username" in data && typeof data.username === "string"
          ? data.username
          : undefined,
      ensName:
        "ensName" in data && typeof data.ensName === "string"
          ? data.ensName
          : undefined,
      ensExtension:
        "ensExtension" in data && typeof data.ensExtension === "string"
          ? data.ensExtension
          : undefined,
      walletNickname:
        "walletNickname" in data && typeof data.walletNickname === "string"
          ? data.walletNickname
          : undefined,
      avatar:
        "avatar" in data && typeof data.avatar === "string"
          ? data.avatar
          : undefined,
    };
  } catch {
    return null;
  }
}

export function register(
  name: string,
  email: string,
  password: string
): User {
  const normalizedEmail = email.trim().toLowerCase();

  if (
    !name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
    password.length < 8
  ) {
    throw new Error(
      "Preencha os dados e use uma senha de pelo menos 8 caracteres."
    );
  }

  const users = readUsers();

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error("Este e-mail já está cadastrado.");
  }

  const user: User = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
  };

  saveUsers([...users, user]);
  saveSession(user);

  return user;
}

export function login(email: string, password: string): User {
  const normalizedEmail = email.trim().toLowerCase();

  // Demonstração: a senha não é armazenada nem verificada.
  // Este mecanismo NÃO autentica a identidade do usuário.
  const user = readUsers().find(
    (item) => item.email === normalizedEmail
  );

  if (!user || !password) {
    throw new Error("E-mail ou senha inválidos.");
  }

  saveSession(user);

  return user;
}


export function updateProfile(
  updates: Partial<Omit<User, "id">>
): User {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    throw new Error("Usuário não autenticado.");
  }

  const users = readUsers();

  if (!users.some((user) => user.id === currentUser.id)) {
    throw new Error("Usuário não encontrado.");
  }

  const updatedUser: User = {
    ...currentUser,
    ...updates,
    id: currentUser.id,
  };

  updatedUser.name = updatedUser.name.trim();
  updatedUser.email = updatedUser.email.trim().toLowerCase();

  if (
    !updatedUser.name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updatedUser.email)
  ) {
    throw new Error("Informe um nome e um e-mail válidos.");
  }

  if (
    users.some(
      (user) =>
        user.id !== currentUser.id &&
        user.email === updatedUser.email
    )
  ) {
    throw new Error("Este e-mail já está cadastrado.");
  }

  saveUsers(
    users.map((user) =>
      user.id === currentUser.id ? updatedUser : user
    )
  );

  saveSession(updatedUser);

  return updatedUser;
}


export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

// Remove registros antigos que continham senhas em texto puro.
// Executado quando este módulo é carregado no navegador.
if (typeof localStorage !== "undefined") {
  localStorage.removeItem(LEGACY_USERS_KEY);
}
