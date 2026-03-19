import { useState } from "react";

type LoginGateProps = {
  onSuccess: () => void;
};

const CORRECT_USERNAME = "Malak";
const CORRECT_PASSWORD = "0000";

export const LoginGate = ({ onSuccess }: LoginGateProps) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      username.trim() === CORRECT_USERNAME &&
      password === CORRECT_PASSWORD
    ) {
      setError("");
      onSuccess();
    } else {
      setError("اسم المستخدم أو الباسورد غلط");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.12),transparent_45%)]" />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md rounded-2xl border border-pink-500/30 bg-black/70 p-6 shadow-[0_0_40px_rgba(236,72,153,0.18)] backdrop-blur-md"
      >
        <h2 className="mb-2 text-center text-3xl font-bold text-pink-400">
          Secret Login
        </h2>

        <p className="mb-6 text-center text-sm text-white/60">
          اكتب اليوزر نيم والباسورد عشان تدخل
        </p>

        <div className="mb-4">
          <label className="mb-2 block text-sm text-white/70">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter user name"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-500/30"
          />
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-sm text-white/70">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Password"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-500/30"
          />
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-pink-500 px-4 py-3 font-semibold text-white transition hover:bg-pink-600"
        >
          دخول
        </button>
      </form>
    </div>
  );
};
