import { SUPPORT_KNOWLEDGE } from '../lib/knowledgeBase';
import { SupportChat } from './SupportChat';

export default function Home() {
  return (
    <main className="container">
      <header className="hero">
        <span className="eyebrow">
          EMEKATECH SOLUTIONS · IT SERVICE DESK
        </span>
        <h1>IT Support Assistant</h1>
        <p className="subtitle">
          Get guided assistance with common IT problems. Our AI assistant
          searches a documented troubleshooting knowledge base to help
          you understand and resolve technical issues.
        </p>
      </header>

      <section className="assistant-card">
        <h2>How can we help you today?</h2>
        <p>
          Describe the technical issue you are experiencing. The assistant
          will search our support knowledge base and guide you through
          relevant troubleshooting steps.
        </p>
        <SupportChat />
      </section>

      <section className="knowledge-section">
        <h2>Supported IT issues</h2>
        <p className="subtitle">
          Documented troubleshooting guidance currently available.
        </p>

        <div className="issue-grid">
          {SUPPORT_KNOWLEDGE.map((issue) => (
            <article className="issue-card" key={issue.id}>
              <span className="eyebrow">
                {issue.category} · {issue.id}
              </span>
              <h3>{issue.title}</h3>
              <p>{issue.symptoms[0]}</p>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <p>EmekaTech Solutions · AI Connect IT Support Demonstration</p>
        <p>
          This assistant provides guided troubleshooting information.
          It does not directly access or modify user devices or accounts.
        </p>
      </footer>
    </main>
  );
}
