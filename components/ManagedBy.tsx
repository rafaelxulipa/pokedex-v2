import React from 'react';

const ManagedBy: React.FC = () => (
  <a
    href="https://orlamtech.or.app.br/"
    target="_blank"
    rel="noopener"
    className="inline-flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
  >
    Gerenciado por
    <img src="/brand/orlam-tech-horizontal-sem-assinatura-color.svg" alt="Orlam Tech" width={631} height={196} className="h-7 w-auto dark:hidden" />
    <img src="/brand/orlam-tech-horizontal-sem-assinatura-color-light.svg" alt="Orlam Tech" width={631} height={196} className="h-7 w-auto hidden dark:block" />
  </a>
);

export default ManagedBy;
