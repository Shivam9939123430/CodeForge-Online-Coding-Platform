import { FormEvent, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { UserProfile } from '../types';

type Props = {
  user: UserProfile | null;
  onAuth: (email: string, name: string) => void;
};

export function ProfilePanel({ user, onAuth }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!email || password.length < 6) return;
    onAuth(email, name || email.split('@')[0]);
  };

  if (user) {
    return (
      <section className="profile-panel glass">
        <div className="avatar">{user.name.slice(0, 1).toUpperCase()}</div>
        <h2>{user.name}</h2>
        <p>{user.email}</p>
        <div className="profile-meta">
          <ShieldCheck size={18} />
          Local account created {new Date(user.createdAt).toLocaleDateString()}
        </div>
      </section>
    );
  }

  return (
    <form className="profile-panel glass" onSubmit={submit}>
      <h2>Create local account</h2>
      <p>Email/password auth is stored locally and can later be swapped for Supabase or Firebase.</p>
      <label>
        Name
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Ada Lovelace" />
      </label>
      <label>
        Email
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ada@example.com" required />
      </label>
      <label>
        Password
        <input
          type="password"
          minLength={6}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="6+ characters"
          required
        />
      </label>
      <button className="run-button" type="submit">Continue</button>
    </form>
  );
}
