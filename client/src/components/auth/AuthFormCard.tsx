import type { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

export const AuthFormCard: React.FC<Props> = ({ title, children, footer }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-indigo-600 p-6">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8">
        <h1 className="text-2xl font-extrabold text-gray-900 text-center mb-6">{title}</h1>
        <div>{children}</div>
        {footer && <div className="mt-6 text-center text-sm text-gray-600">{footer}</div>}
      </div>
    </div>
  );
}