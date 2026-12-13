import { PageHero } from '@/components/ui/PageHero';
import { contactPage } from '@/content/contactPage';
import { ContactChannels } from './ContactChannels';
import { ContactForm } from './ContactForm';

export default function ContatoPage() {
  return (
    <>
      <PageHero {...contactPage.hero} />

      <section className="bg-[var(--bg-alt)] py-16 md:py-20">
        <div className="wf-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ContactChannels />
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
