// ============================================================
//  lib/data.ts — Centralized content data
// ============================================================

export const services = [
  {
    id: 'playwright',
    icon: 'fas fa-code',
    color: '#6c63ff',
    badge: 'Most Popular',
    title: 'Playwright Framework from Scratch',
    short: 'Complete TypeScript-based Playwright framework with POM, parallel execution, reporting, screenshots & videos.',
    description:
      'We build a production-ready, fully scalable Playwright + TypeScript framework from day one — including Page Object Model, fixtures, parallel execution across browsers, Allure reporting, environment configs, and CI/CD-ready scripts.',
    features: [
      'TypeScript + Playwright Setup',
      'Page Object Model (POM)',
      'HTML & Allure Reports',
      'Parallel Cross-browser Execution',
      'Environment Config Management',
      'Screenshot & Video on Failure',
      'Custom Fixtures & Hooks',
      'API Testing Layer',
    ],
  },
  {
    id: 'migration',
    icon: 'fas fa-exchange-alt',
    color: '#00d4ff',
    badge: '',
    title: 'Selenium → Playwright Migration',
    short: 'Seamlessly migrate legacy Selenium test suites to modern Playwright with TypeScript — faster, more reliable.',
    description:
      'We perform a comprehensive audit of your existing Selenium codebase and migrate it to Playwright with TypeScript. No test coverage loss, improved execution speed, and full modernization of your test architecture.',
    features: [
      'Full Codebase Analysis',
      'Automated Migration Strategy',
      'Zero Test Coverage Loss',
      'Performance Benchmarking',
      'Selector Modernization',
      'Flaky Test Elimination',
      'Cross-browser Matrix Setup',
      'Post-Migration 3-Month Support',
    ],
  },
  {
    id: 'cicd',
    icon: 'fas fa-infinity',
    color: '#ff6b9d',
    badge: '',
    title: 'CI/CD Pipeline Setup',
    short: 'Full DevOps integration with GitHub Actions, Jenkins, GitLab CI, or Azure DevOps.',
    description:
      'We integrate your automation suite into your CI/CD pipeline so tests run automatically on every commit, PR, or deployment — with Slack/email notifications, test reports published to dashboards, and Docker containerization.',
    features: [
      'GitHub Actions / Jenkins / GitLab',
      'Automated Test Triggers on Push/PR',
      'Slack & Email Notifications',
      'Docker Containerization',
      'Parallel Pipeline Execution',
      'Test Results Dashboard',
      'Retry on Failure Logic',
      'Branch-based Test Strategies',
    ],
  },
  {
    id: 'utils',
    icon: 'fas fa-tools',
    color: '#ffbe0b',
    badge: '',
    title: 'Custom Utilities & Helpers',
    short: 'Bespoke test utilities, reusable helpers, custom commands, and library components for your architecture.',
    description:
      'Every application is unique. We build custom utilities tailored to your specific tech stack — API wrappers, database helpers, test data generators, smart wait mechanisms, and reusable UI action libraries.',
    features: [
      'Custom Page Object Libraries',
      'API Utility Wrappers',
      'Test Data Generators (Faker)',
      'Database Query Helpers',
      'Smart Wait Mechanisms',
      'Auth Token Management',
      'File Upload / Download Helpers',
      'Visual Regression Utilities',
    ],
  },
  {
    id: 'mobile',
    icon: 'fas fa-mobile-alt',
    color: '#06ffa5',
    badge: '',
    title: 'Mobile Automation — Appium + WebdriverIO',
    short: 'Native and hybrid mobile automation for iOS & Android using Appium with WebdriverIO.',
    description:
      'We set up complete mobile automation frameworks for iOS and Android using Appium + WebdriverIO. Covers real device testing, emulator/simulator support, gesture automation, and BrowserStack/Sauce Labs cloud integration.',
    features: [
      'Appium + WebdriverIO Setup',
      'iOS & Android Coverage',
      'Real Device & Emulator Testing',
      'Gestures & Multi-touch',
      'BrowserStack / Sauce Labs',
      'Native & Hybrid App Support',
      'Deep Link Testing',
      'App Performance Profiling',
    ],
  },
  {
    id: 'performance',
    icon: 'fas fa-tachometer-alt',
    color: '#ff8c42',
    badge: '',
    title: 'Performance Testing — JMeter & k6',
    short: 'Load, stress, spike, and soak testing with JMeter and k6 — identify bottlenecks before users do.',
    description:
      'We design and execute comprehensive performance testing strategies using Apache JMeter and k6. Includes load tests, stress tests, spike tests, and soak tests — all visualized in Grafana dashboards with actionable reports.',
    features: [
      'JMeter & k6 Frameworks',
      'Load & Stress Testing',
      'Spike & Soak Testing',
      'Grafana + InfluxDB Dashboards',
      'API Endpoint Performance',
      'Virtual User Simulation (500+ VUs)',
      'Threshold Assertions',
      'Bottleneck Analysis Reports',
    ],
  },
];

export const pricingPlans = [
  {
    id: 'starter',
    icon: 'fas fa-rocket',
    name: 'Starter',
    tagline: 'Perfect for small teams getting started',
    price: '25,000',
    currency: '₹',
    unit: '50 Test Cases',
    featured: false,
    features: [
      { label: 'Playwright Framework Setup',   yes: true },
      { label: '50 Automated Test Cases',      yes: true },
      { label: 'Basic CI/CD Integration',      yes: true },
      { label: 'HTML Test Reports',            yes: true },
      { label: '1 Month Support',              yes: true },
      { label: 'Custom Utilities',             yes: false },
      { label: 'Team Training Sessions',       yes: false },
      { label: 'Advanced Reporting (Allure)',  yes: false },
    ],
    cta: 'Get Started',
  },
  {
    id: 'professional',
    icon: 'fas fa-crown',
    name: 'Professional',
    tagline: 'Complete automation solution',
    price: '50,000',
    currency: '₹',
    unit: '100 Test Cases — Complete Framework from Scratch',
    featured: true,
    features: [
      { label: 'Full Playwright TS Framework',       yes: true },
      { label: '100 Automated Test Cases',           yes: true },
      { label: 'Complete CI/CD Pipeline',            yes: true },
      { label: 'Custom Utilities & Helpers',         yes: true },
      { label: 'Advanced Allure Reporting',          yes: true },
      { label: 'QA Team Training Included',          yes: true },
      { label: '3 Months Priority Support',          yes: true },
      { label: 'Free Post-Delivery Health Check',    yes: true },
    ],
    cta: 'Get Complete Framework',
  },
  {
    id: 'enterprise',
    icon: 'fas fa-building',
    name: 'Enterprise',
    tagline: 'For large-scale organizations',
    price: 'Custom',
    currency: '',
    unit: 'Unlimited Scope',
    featured: false,
    features: [
      { label: 'Multi-Framework (Web+Mobile+Perf)', yes: true },
      { label: 'Unlimited Test Cases',              yes: true },
      { label: 'Dedicated QA Engineer',             yes: true },
      { label: 'Priority 24/7 Support',             yes: true },
      { label: 'Quarterly Workshops',               yes: true },
      { label: 'On-site / Remote Options',          yes: true },
      { label: '12 Months Support',                 yes: true },
      { label: 'SLA Agreement',                     yes: true },
    ],
    cta: 'Contact Sales',
  },
];

export const whyUsReasons = [
  {
    icon: 'fas fa-medal',
    color: '#ffbe0b',
    title: '7+ Years of Mastery',
    desc: 'Our engineers are battle-hardened professionals with deep expertise in every major automation tool. No juniors — only veterans who have shipped production-grade frameworks.',
  },
  {
    icon: 'fas fa-bolt',
    color: '#6c63ff',
    title: 'Playwright & Cypress Experts',
    desc: 'We are among the top specialists in both Playwright and Cypress — ensuring your team gets frameworks that are blazing fast, stable, and fully future-proof.',
  },
  {
    icon: 'fas fa-rupee-sign',
    color: '#06ffa5',
    title: 'Unbeatable Pricing',
    desc: '₹50,000 for a complete 100 test-case framework including CI/CD, custom utilities, and team training. Pure value, zero hidden costs, maximum ROI for your organization.',
  },
  {
    icon: 'fas fa-graduation-cap',
    color: '#00d4ff',
    title: 'Comprehensive Training',
    desc: "We don't just deliver a framework — we empower your QA team to own it. Hands-on training sessions, video recordings, documentation, and ongoing mentorship.",
  },
  {
    icon: 'fas fa-mobile-alt',
    color: '#ff6b9d',
    title: 'Full-Stack QA Coverage',
    desc: 'Web automation, mobile (Appium + WebdriverIO), and performance (JMeter/k6) — we cover every dimension of software quality from one place.',
  },
  {
    icon: 'fas fa-headset',
    color: '#ff8c42',
    title: 'Post-Delivery Support',
    desc: 'Our relationship never ends at delivery. Dedicated support, bug fixes, framework updates, and quarterly health checks are included in every plan.',
  },
];

export const techStack = [
  { name: 'Playwright',      tag: 'Web Automation',    color: '#6c63ff', abbr: 'PW',    icon: '' },
  { name: 'Cypress',         tag: 'E2E Testing',        color: '#06ffa5', abbr: '',     icon: 'fas fa-leaf' },
  { name: 'TypeScript',      tag: 'Type-Safe Code',     color: '#0096ff', abbr: 'TS',   icon: '' },
  { name: 'Selenium',        tag: 'Legacy Migration',   color: '#ff8c42', abbr: '',     icon: 'fas fa-spider' },
  { name: 'Appium',          tag: 'Mobile Testing',     color: '#00d4ff', abbr: '',     icon: 'fas fa-mobile-alt' },
  { name: 'WebdriverIO',     tag: 'Mobile Framework',   color: '#ffbe0b', abbr: 'WD',   icon: '' },
  { name: 'JMeter',          tag: 'Performance',        color: '#ff4141', abbr: '',     icon: 'fas fa-tachometer-alt' },
  { name: 'k6',              tag: 'Load Testing',       color: '#ff6b9d', abbr: 'k6',   icon: '' },
  { name: 'Docker',          tag: 'Containerization',   color: '#00d4ff', abbr: '',     icon: 'fab fa-docker' },
  { name: 'GitHub Actions',  tag: 'CI/CD',              color: '#ccc',    abbr: '',     icon: 'fab fa-github' },
  { name: 'Jenkins',         tag: 'CI/CD',              color: '#cd853f', abbr: '',     icon: 'fab fa-jenkins' },
  { name: 'Allure Reports',  tag: 'Reporting',          color: '#a855f7', abbr: '',     icon: 'fas fa-chart-bar' },
];

export const trainingModules = [
  {
    num: '01',
    title: 'Playwright Fundamentals',
    desc: 'Setup, locators, assertions, and best practices with TypeScript',
  },
  {
    num: '02',
    title: 'Page Object Model & Architecture',
    desc: 'Scalable framework design patterns for large-scale projects',
  },
  {
    num: '03',
    title: 'CI/CD & DevOps Integration',
    desc: 'GitHub Actions, Jenkins, Docker, and automated pipelines',
  },
  {
    num: '04',
    title: 'API & Mobile Testing',
    desc: 'REST API testing and Appium mobile automation hands-on',
  },
  {
    num: '05',
    title: 'Performance Testing with k6',
    desc: 'Load scripts, thresholds, and performance metrics analysis',
  },
];

export const stats = [
  { icon: 'fas fa-trophy',      num: 7,   suffix: '+', label: 'Years of Expertise' },
  { icon: 'fas fa-layer-group', num: 150, suffix: '+', label: 'Projects Delivered'  },
  { icon: 'fas fa-users',       num: 500, suffix: '+', label: 'QAs Trained'         },
  { icon: 'fas fa-star',        num: 98,  suffix: '%', label: 'Client Satisfaction' },
];
