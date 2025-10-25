import ContactForm from "../ContactForm";

export default function ContactFormExample() {
  return (
    <div className="max-w-2xl">
      <ContactForm onSubmit={(data) => console.log("Form submitted:", data)} />
    </div>
  );
}
