import { contact } from '@/content/contact';
import { PlaceholderText } from './Placeholder';

/** Área de atuação e endereço, exibidos no rodapé e nas páginas Sobre e Contato. */
export function CompanyLocation({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <div className="space-y-1.5">
      <p>
        <span className="font-semibold">Atuação: </span>
        {contact.coverage}
      </p>
      <p>
        <span className="font-semibold">Escritório de atuação: </span>
        {contact.office}
      </p>
      <p>
        <span className="font-semibold">Endereço: </span>
        <PlaceholderText text={contact.address} tone={tone} />
      </p>
    </div>
  );
}
