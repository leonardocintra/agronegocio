import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-12 mt-auto border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="container mx-auto px-6 text-center space-y-4">
        <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
          Dados fornecidos pela simulação do agronegócio • 2026
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Desenvolvido por{' '}
          <a
            href="https://leonardocintra.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-coffee-latte hover:underline transition-all"
          >
            Leonardo Cintra
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
