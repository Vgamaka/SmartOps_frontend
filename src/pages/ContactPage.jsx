import { useState } from "react";
import { SectionPanel } from "../components/inner/SectionPanel";
import styles from "../components/inner/InnerPage.module.css";
import { PageShell } from "../components/common/PageShell";

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(values) {
  const nextErrors = {};

  if (!values.name.trim()) nextErrors.name = "Please enter your name.";
  if (!values.email.trim()) nextErrors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Please enter a valid email address.";
  if (!values.subject.trim()) nextErrors.subject = "Please add a subject.";
  if (!values.message.trim()) nextErrors.message = "Please include a short message.";
  else if (values.message.trim().length < 20) nextErrors.message = "Please provide a little more detail so the team can respond meaningfully.";

  return nextErrors;
}

export function ContactPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setSubmitError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      setSubmitError("");
      return;
    }

    setErrors({});
    setSubmitError("");

    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

    if (!endpoint) {
      setSubmitted(false);
      setSubmitError("Contact form is not configured yet. Please set VITE_CONTACT_FORM_ENDPOINT.");
      return;
    }

    setSubmitted(false);
    setSubmitting(true);

    try {
      const trimmedValues = {
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...trimmedValues,
          _replyto: trimmedValues.email,
          _subject: `SmartOps Website Contact: ${trimmedValues.subject}`,
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setSubmitted(true);
      setValues(initialValues);
    } catch {
      setSubmitted(false);
      setSubmitError("Sorry, the message could not be sent. Please try again or email vgamaka@gmail.com directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PageShell
      eyebrow="Contact"
      title="Connect with the SmartOps project team"
      intro="This page provides a clear and professional channel for project-related enquiries, academic correspondence, and publication follow-up."
      aside={
        <div className={styles.stack}>
          <div className={styles.contactCard}>
            <span className={styles.cardEyebrow}>General contact</span>
            <strong>Project enquiries</strong>
            <span className={styles.contactNote}>A shared contact channel is available for SmartOps discussions, academic enquiries, and review follow-up.</span>
            <a className={styles.ghostLink} href="mailto:vgamaka@gmail.com">
              Email contact
            </a>
          </div>
        </div>
      }
    >
      <div className={styles.stack}>
        <SectionPanel
          eyebrow="Contact Options"
          title="Tasteful contact access"
          intro="Contact information is presented through clear, structured channels suited to academic review and professional outreach."
        >
          <div className={styles.contactGrid}>
            <article className={styles.contactCard}>
              <span className={styles.cardEyebrow}>Academic enquiries</span>
              <strong>Research communication</strong>
              <span className={styles.contactNote}>Use the form for project-related questions, collaboration requests, or publication follow-up.</span>
            </article>
          </div>
        </SectionPanel>

        <SectionPanel
          eyebrow="Contact Form"
          title="Send a project message"
          intro="Use this form to send messages to the SmartOps project contact channel for research enquiries, collaboration, and review follow-up."
        >
          {submitted ? (
            <div className={styles.successCard}>
              <h2>Message sent successfully</h2>
              <p>Thank you for your interest in SmartOps. Your message has been sent to the project contact channel.</p>
            </div>
          ) : null}

          {submitError ? (
            <div className={styles.errorCard} role="alert">
              <h2>Unable to send message</h2>
              <p>{submitError}</p>
            </div>
          ) : null}

          <form className={styles.formShell} onSubmit={handleSubmit} noValidate>
            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name ? <span id="name-error" className={styles.fieldError}>{errors.name}</span> : null}
              </div>

              <div className={styles.field}>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email ? <span id="email-error" className={styles.fieldError}>{errors.email}</span> : null}
              </div>

              <div className={styles.fieldWide}>
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                />
                {errors.subject ? <span id="subject-error" className={styles.fieldError}>{errors.subject}</span> : null}
              </div>

              <div className={styles.fieldWide}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message ? <span id="message-error" className={styles.fieldError}>{errors.message}</span> : null}
              </div>
            </div>

            <div className={styles.formActions}>
              <button type="submit" className={styles.submitButton} disabled={submitting}>
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </SectionPanel>
      </div>
    </PageShell>
  );
}
