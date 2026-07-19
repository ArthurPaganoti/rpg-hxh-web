import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearToken, getUserEmail } from '../lib/auth';

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const email = getUserEmail();
  const initial = email?.charAt(0).toUpperCase() ?? '?';

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  function handleLogout() {
    clearToken();
    navigate('/login');
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label="Menu do usuário"
        aria-expanded={open}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-nen-600 font-medium text-white transition-colors hover:bg-nen-500"
      >
        {initial}
      </button>

      {open && (
        <div className="absolute right-0 top-11 z-10 w-56 rounded-md border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          {email && (
            <p className="truncate border-b border-slate-200 px-4 py-2 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
              {email}
            </p>
          )}
          <button
            type="button"
            disabled
            title="Em desenvolvimento"
            className="block w-full cursor-not-allowed px-4 py-2 text-left text-sm text-slate-400 dark:text-slate-500"
          >
            Editar conta
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="block w-full px-4 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Sair
          </button>
        </div>
      )}
    </div>
  );
}