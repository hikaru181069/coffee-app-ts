import {
  findUserByEmail,
  createUser,
  updateUser,
  findUserById,
  deleteUser,
} from "./users.ts";
import { hashPassword, verifyPassword } from "../lib/password.ts";
import {
  createSession,
  findSessionWithUser,
  deleteSession,
  deleteSessionsByUserId,
} from "./sessions.ts";
import { createSessionId } from "../lib/session.ts";

const SESSION_DAYS = 30;

type RegisterResult =
  | { ok: true; user: { id: number; email: string; name: string } }
  | { ok: false; error: "email_taken" };

// 会員登録をする。同じメールがすでにあれば、失敗として返す。
export async function register(input: {
  email: string;
  password: string;
  name: string;
}): Promise<RegisterResult> {
  const existing = await findUserByEmail(input.email);

  if (existing !== undefined) {
    return { ok: false, error: "email_taken" };
  }

  const passwordHash = await hashPassword(input.password);
  const user = await createUser({
    email: input.email,
    passwordHash: passwordHash,
    name: input.name,
  });

  return {
    ok: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
  };
}

type LoginResult =
  | {
      ok: true;
      sessionId: string;
      expireAt: Date;
      user: { id: number; email: string; name: string };
    }
  | { ok: false; error: "invalid_credentials" };

// メールとパスワードを確かめて、合っていれば入館証を発行する。
export async function login(input: {
  email: string;
  password: string;
}): Promise<LoginResult> {
  const user = await findUserByEmail(input.email);

  if (user === undefined) {
    return { ok: false, error: "invalid_credentials" };
  }

  const valid = await verifyPassword(user.passwordHash, input.password);

  if (valid === false) {
    return { ok: false, error: "invalid_credentials" };
  }

  const session = await createSession({
    id: createSessionId(),
    userId: user.id,
    expireAt: new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000),
  });

  return {
    ok: true,
    sessionId: session.id,
    expireAt: session.expireAt,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
  };
}

export type CurrentUser = { id: number; email: string; name: string; isDemo: boolean };

// 入館証の合言葉から、ログイン中の会員を返す。使えない・期限切れなら null。
export async function getCurrentUser(
  sessionId: string,
): Promise<CurrentUser | null> {
  const found = await findSessionWithUser(sessionId);

  if (found === undefined) {
    return null;
  }

  if (found.session.expireAt < new Date()) {
    await deleteSession(sessionId);
    return null;
  }

  const user = found.user;

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    isDemo: user.isDemo,
  };
}

// 入館証を消して、ログアウトする。
export async function logout(sessionId: string): Promise<void> {
  await deleteSession(sessionId);
}

// 会員の名前を変える。
export async function changeName(
  userId: number,
  name: string,
): Promise<CurrentUser> {
  const user = await updateUser(userId, { name: name });

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    isDemo: user.isDemo,
  };
}

type ProfileResult =
  { ok: true } | { ok: false; error: "demo_user" | "wrong_password" };

// 今のパスワードを確かめて、新しいパスワードに変える。
export async function changePassword(
  userId: number,
  input: {
    currentPassword: string;
    newPassword: string;
  },
): Promise<ProfileResult> {
  const user = await findUserById(userId);
  if (user === undefined) {
    throw new Error("user not found");
  }

  if (user.isDemo === true) {
    return { ok: false, error: "demo_user" };
  }

  const valid = await verifyPassword(user.passwordHash, input.currentPassword);

  if (valid === false) {
    return { ok: false, error: "wrong_password" };
  }

  const passwordHash = await hashPassword(input.newPassword);

  await updateUser(userId, { passwordHash: passwordHash });

  await deleteSessionsByUserId(userId);
  return { ok: true };
}

// パスワードを確かめて、会員を退会させる。
export async function deleteAccount(
  userId: number,
  password: string,
): Promise<ProfileResult> {
  const user = await findUserById(userId);
  if (user === undefined) {
    throw new Error("user not found");
  }

  if (user.isDemo === true) {
    return { ok: false, error: "demo_user" };
  }

  const valid = await verifyPassword(user.passwordHash, password);

  if (valid === false) {
    return { ok: false, error: "wrong_password" };
  }

  await deleteUser(userId);
  return { ok: true };
}
