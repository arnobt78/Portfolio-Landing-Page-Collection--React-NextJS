import {Metadata} from 'next';
import ContactClient from "@/components/contact/ContactClient";
import {Metacontact} from "@/lib/metaData";

// Page-level SEO; overrides root layout metadata for this route
export const metadata: Metadata = Metacontact

/** Contact route: renders a demo form with optional Formspree configuration. */
const ContactPage = () => {
  return <ContactClient />;
};

export default ContactPage;
