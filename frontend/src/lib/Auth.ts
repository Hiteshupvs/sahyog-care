export type AppUser = {
  id: string;
  name: string;
  email: string;
};

const USERS_KEY = 'sahyog_users';
const SESSION_KEY = 'sahyog_session';

type StoredUser = AppUser & { password: string };

function readUsers(): StoredUser[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getSession(): AppUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const { id } = JSON.parse(raw) as AppUser;
    const user = readUsers().find((u) => u.id === id);
    if (!user) return null;
    return { id: user.id, name: user.name, email: user.email };
  } catch {
    return null;
  }
}

export function signUp(name: string, email: string, password: string): AppUser {
  const users = readUsers();
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) throw new Error('An account with this email already exists. Try logging in.');

  const user: StoredUser = {
  id: Date.now().toString() + Math.random().toString(36).substring(2),
  name,
  email,
  password,
};
  users.push(user);
  writeUsers(users);

  const session: AppUser = { id: user.id, name: user.name, email: user.email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function signIn(email: string, password: string): AppUser {
  const user = readUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.password !== password) {
    throw new Error('Incorrect email or password. Please try again.');
  }
  const session: AppUser = { id: user.id, name: user.name, email: user.email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function signOut() {
  localStorage.removeItem(SESSION_KEY);
}
