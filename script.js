const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const hasWindow = typeof window !== 'undefined';
const prefersReducedMotion = hasWindow && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.section-label, .about-content, .section-heading, .expertise-card, .timeline-item, .workflow, .work-row, .contact-inner > div');

if (!prefersReducedMotion && hasWindow && 'IntersectionObserver' in window) {
  revealItems.forEach((item) => item.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px' });

  revealItems.forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
    revealObserver.observe(item);
  });
}

const navLinks = document.querySelectorAll('.navigation a[href^="#"]');
const sections = document.querySelectorAll('main section[id]');

if (hasWindow && 'IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-35% 0px -55%', threshold: 0 });

  sections.forEach((section) => sectionObserver.observe(section));
}

const agentLauncher = document.querySelector('.agent-launcher');
const agentPanel = document.querySelector('.agent-panel');
const agentClose = document.querySelector('.agent-close');
const agentForm = document.querySelector('.agent-form');
const agentInput = document.querySelector('#agent-input');
const agentMessages = document.querySelector('#agent-messages');

const portfolioAnswers = [
  { matches: ['help', 'service', 'work with', 'capabilit', 'need'], answer: 'Pradeep can help with cloud infrastructure, AWS/GCP production operations, Kubernetes, SRE and observability, Kubernetes operators, and agentic AIOps workflows.' },
  { matches: ['aiops', 'agent', 'langgraph', 'langchain', 'deep agent', 'llm'], answer: 'He builds agentic AIOps workflows for alert triage, investigation, and root-cause analysis using LangChain, LangGraph, Deep Agents, and multiple models. The workflows are designed for traceability, evaluation, and human oversight.' },
  { matches: ['langfuse', 'evaluat', 'trace', 'mlops'], answer: 'Pradeep maintains Langfuse to support agent tracing, workflow evaluation, and continuous quality improvement. His MLOps focus includes observable behavior, repeatable evaluations, and safe operational integration.' },
  { matches: ['kubernetes', 'operator', 'eks', 'gke', 'aks'], answer: 'He works with Kubernetes across cloud environments and builds operators for declarative platform automation, including reconciliation-based operational workflows.' },
  { matches: ['aws', 'gcp', 'azure', 'cloud', 'terraform', 'infrastructure'], answer: 'Pradeep supports multi-cloud infrastructure across AWS, GCP, and Azure, with experience in Terraform, Kubernetes, production support, and reliability engineering.' },
  { matches: ['incident', 'production', 'reliability', 'observability', 'sre', 'pagerduty'], answer: 'His SRE work focuses on production health, incident response, observability, operational automation, and building systems that teams can trust and support confidently.' },
  { matches: ['project', 'github', 'code', 'resource monitor'], answer: 'A good place to explore public work is GitHub. Highlighted projects include Resource Monitor and PagerDuty on-call tooling.', link: 'https://github.com/pradeep-kaloori', linkLabel: 'Explore GitHub →' },
  { matches: ['contact', 'connect', 'hire', 'linkedin', 'email', 'discuss'], answer: 'The best place to start a conversation is LinkedIn. Share the problem you are solving, your environment, and the support or collaboration you need.', link: 'https://www.linkedin.com/in/pradeep-k-2146a7159/', linkLabel: 'Connect on LinkedIn →' },
  { matches: ['experience', 'hpe', 'background', 'role', 'career'], answer: 'Pradeep is a Senior Site Reliability Engineer at HPE, supporting large multi-cloud Kubernetes environments across AWS, GCP, and Azure while building AIOps capabilities and operator-based automation.' },
];

function appendAgentMessage(text, sender, action) {
  const message = document.createElement('div');
  message.className = `agent-message agent-message-${sender}`;
  const author = document.createElement('span');
  author.textContent = sender === 'user' ? 'YOU' : 'PORTFOLIO ASSISTANT';
  const content = document.createElement('p');
  content.textContent = text;
  message.append(author, content);
  if (action) {
    const link = document.createElement('a');
    link.href = action.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = action.label;
    content.append(document.createElement('br'), link);
  }
  agentMessages.append(message);
  agentMessages.scrollTop = agentMessages.scrollHeight;
}

function answerPortfolioQuestion(question) {
  const normalized = question.toLowerCase();
  const result = portfolioAnswers.find((entry) => entry.matches.some((term) => normalized.includes(term)));
  if (result) {
    const action = result.link ? { url: result.link, label: result.linkLabel } : null;
    appendAgentMessage(result.answer, 'assistant', action);
    return;
  }
  appendAgentMessage('I can answer questions about Pradeep’s cloud infrastructure, SRE, Kubernetes, AIOps, agent evaluation, projects, and contact options. For a more specific conversation, connect with Pradeep on LinkedIn.', 'assistant', { url: 'https://www.linkedin.com/in/pradeep-k-2146a7159/', label: 'Start a conversation →' });
}

function setAgentOpen(open) {
  agentPanel.hidden = !open;
  agentLauncher.setAttribute('aria-expanded', String(open));
  if (open) agentInput.focus();
  else agentLauncher.focus();
}

if (agentLauncher && agentPanel && agentClose && agentForm && agentInput && agentMessages && typeof agentLauncher.addEventListener === 'function') {
  agentLauncher.addEventListener('click', () => setAgentOpen(agentPanel.hidden));
  agentClose.addEventListener('click', () => setAgentOpen(false));
  document.querySelectorAll('[data-question]').forEach((button) => {
    button.addEventListener('click', () => {
      const question = button.dataset.question;
      appendAgentMessage(question, 'user');
      answerPortfolioQuestion(question);
    });
  });
  agentForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = agentInput.value.trim();
    if (!question) return;
    appendAgentMessage(question, 'user');
    answerPortfolioQuestion(question);
    agentInput.value = '';
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !agentPanel.hidden) setAgentOpen(false);
  });
}