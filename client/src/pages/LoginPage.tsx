import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

export function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const body = await res.json();
      setError(body.error.code);
      return;
    }
    navigate("/home");
  }

  async function handleDemo() {
    await fetch("/api/auth/demo", { method: "POST" });
    navigate("/records");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-sm flex-col gap-4"
    >
      <h1 className="text-2xl font-bold">{t("pages.login")}</h1>
      <label>
        {t("login.email")}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label>
        {t("login.password")}
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {error && <p className="text-red-400">{t(`errors.${error}`)}</p>}
      <button
        type="submit"
        className="rounded bg-blue-600 px-4 py-2 hover:bg-blue-500"
      >
        {t("login.submit")}
      </button>
      <button
        type="button"
        onClick={handleDemo}
        className="rounded border border-neutral-700 px-4 py-2 hover:bg-neutral-900"
      >
        {t("login.demo")}
      </button>
      <Link to="/register" className="text-center text-blue-400">
        {t("login.toRegister")}
      </Link>
    </form>
  );
}
