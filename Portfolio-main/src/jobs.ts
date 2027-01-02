// What each per-job view (?for=<slug>) adds to its entry in content.ts: the role in a few words for the
// greeting, three of their posting's requirements quoted word for word beside the proof from this site,
// and two questions for the AI. For a new job, add its entry here by hand: the quote must be copied
// exactly from the posting, and the proof may only restate facts already in content.ts or deep.ts.
import type { Tailored } from './content'

export const jobs: Record<string, Pick<Tailored, 'short' | 'matches' | 'questions'>> = {
	harvey: {
		short: 'New Grad Software Engineer',
		questions: ['How did he build the law-firm workflow?', 'Has he built RAG over documents?'],
		matches: [
			{
				asked: "build the AI-powered systems that serve the world's leading law firms",
				did: 'Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'retrieval over large document collections',
				did: "Built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: 'architecture-rag-agent',
			},
			{
				asked: "You've built something start to finish",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: 'shopify-visual-search',
			},
		],
	},
	'sierra-agent': {
		short: 'Agent Software Engineer',
		questions: ['What voice agents has he built?', 'Has he worked directly with customers?'],
		matches: [
			{
				asked: 'building or deploying AI/LLM systems in production',
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'Experience building and scaling end-to-end production systems',
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Comfort working directly with customers to understand their needs and solve real-world problems',
				did: 'Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
		],
	},
	'sierra-apx': {
		short: 'APX New Grad',
		questions: ['What has he built for clients?', 'Has he used React and TypeScript?'],
		matches: [
			{
				asked: 'Build and ship AI agents with Sierra’s customers in a fast-paced, production environment',
				did: "Built and shipped a voice AI agent that answers guest calls at Hotel Jaro's front desk: 1,000+ calls, 80% handled with no staff.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'Professional experience in software engineering or product management, especially with customer-facing responsibilities',
				did: 'Built AI tools end to end for 4 business clients, including a document workflow now used by 10+ immigration law firms.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Expertise in React, TypeScript, Python, Go, and other modern programming languages',
				did: "Wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
		],
	},
	'sierra-intern': {
		short: 'Agent Software Engineer Intern',
		questions: ['How does AgentGym measure agents?', 'What voice agents has he built?'],
		matches: [
			{
				asked: 'building or deploying AI/LLM systems in production',
				did: "Built Hotel Jaro's front-desk voice agent with Whisper, ElevenLabs and Twilio; it has handled 1,000+ guest calls, 80% with no staff.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'eval frameworks, agent tooling, RAG pipelines, and prompt engineering',
				did: 'Built AgentGym, a self-improving agent framework that scores each run and learns from failures, raising task success 38% across 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'find creative ways to overcome obstacles and ship',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	'netic-fde': {
		short: 'Forward Deployed Engineer',
		questions: ['How does the hotel voice agent work?', 'Has he worked directly with customers?'],
		matches: [
			{
				asked: 'Hands-on experience with LLM, TTS and speech APIs',
				did: "Built Hotel Jaro's front-desk voice agent with Whisper for speech to text, ElevenLabs for the voice and Twilio for calls: 1,000+ guest calls handled.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'Work directly with enterprise stakeholders to map workflows and deploy our product',
				did: 'Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Build reliable systems that support thousands of concurrent interactions with strong performance',
				did: "Took Shop App's photo search to 20M+ users, searching 55M+ images in under 3 seconds with image embeddings and vector search.",
				item: 'shopify-visual-search',
			},
		],
	},
	'netic-platform': {
		short: 'Agent Platform Software Engineer',
		questions: ['How does AgentGym improve agents?', 'Has he used FastAPI and asyncio?'],
		matches: [
			{
				asked: 'eval loops agents use to test and validate their own outputs',
				did: 'Built AgentGym, which logs every step of every agent run, scores each run and turns failures into training data, raising task success 38%.',
				item: 'agentgym',
			},
			{
				asked: 'Comfort with Python (asyncio, FastAPI) and TypeScript (Node, React)',
				did: 'Wrote Python services with FastAPI and asyncio and a multilingual React questionnaire app for a form workflow used by 10+ immigration law firms.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'LLM APIs, eval frameworks, RAG, or agent frameworks (LangChain, MCP, or similar)',
				did: "Built the agent harness for Cherry Blossom's AI agent on LangChain and CrewAI, with GraphRAG and vector search over Pinecone; 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
		],
	},
	decagon: {
		short: 'Engineering Intern',
		questions: ['What voice agents has he built?', 'How did AI agents speed up photo search?'],
		matches: [
			{
				asked: 'deploys mission-critical AI agents to our customers',
				did: "Built a voice AI agent that answers guest calls at Hotel Jaro's front desk; it has handled 1,000+ calls, 80% with no staff involved.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'Experience using AI coding agents as part of development',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight, hitting the speed target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience with distributed systems, data pipelines, or production infrastructure',
				did: "Moved Shopify's internal services from HTTP/1 to gRPC, cutting internal request latency 10x, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: 'shopify-infra-security',
			},
		],
	},
	'domino-fde': {
		short: 'Forward Deployed Engineer',
		questions: ['What has he built for clients?', 'Has he built RAG pipelines?'],
		matches: [
			{
				asked: 'move quickly from an ambiguous customer problem to a real solution',
				did: 'Scoped a building-code agent with an architecture firm in a design doc, then built it with RAG to answer in under 1 second.',
				item: 'architecture-rag-agent',
			},
			{
				asked: "a software solution that automates a customer's internal processes",
				did: 'Built a workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'building applied AI systems such as RAG pipelines, agentic workflows, or model evaluation',
				did: 'Built AgentGym, an agent framework that scores every run and learns from failures; measured on 24,000 traces, task success rose 38% over the base agent.',
				item: 'agentgym',
			},
		],
	},
	'domino-swe': {
		short: 'New Grad Software Engineer',
		questions: ['Has he used gRPC?', 'What back-end work has he done at scale?'],
		matches: [
			{
				asked: 'Python, Go, TypeScript, React, GraphQL, Kubernetes, Docker, Postgres, Redis, Kafka',
				did: "Took Shop App's photo search to 20M+ users on a stack of Rails, GraphQL, Postgres, Docker and Kubernetes, matching 55M+ images in under 3 seconds.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'from backend services and APIs, to frontend features',
				did: 'Built AgentGym end to end: a FastAPI proxy and API, Celery workers on Postgres and Redis Streams, and a Next.js dashboard.',
				item: 'agentgym',
			},
			{
				asked: 'contributing to scalable enterprise systems',
				did: "Moved Shopify's internal services from HTTP/1 to gRPC, cutting internal request latency 10x, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: 'shopify-infra-security',
			},
		],
	},
	vercel: {
		short: 'Software Engineering Intern',
		questions: ['What has he built in TypeScript?', 'What did he merge into Redpanda?'],
		matches: [
			{
				asked: 'Built and shipped at least one project in JavaScript or TypeScript',
				did: "Wrote Cherry Blossom's TypeScript backend on Convex; its AI agent designs circuit boards from plain English for 2,000+ monthly users, with 10,000+ boards built.",
				item: 'cherry-blossom',
			},
			{
				asked: 'can explain and debug every line you ship',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
			{
				asked: 'Have contributed a merged pull request to an open-source project',
				did: "Got a security-feature pull request merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
		],
	},
	palantir: {
		short: 'Query Engines Software Engineer',
		questions: ['What did he contribute to Redpanda?', 'How does FlightO find the cheapest trip?'],
		matches: [
			{
				asked: 'Contributions to open-source projects',
				did: "Got a security-feature pull request merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Proficiency in at least one language such as Java, Rust, Scala, C++, or C',
				did: 'Wrote FlightO in C++17: an exact Held-Karp dynamic-programming search that plans 8 cities over a 90-day window in about 20 ms.',
				item: 'flighto',
			},
			{
				asked: 'A practical approach to performance, grounded in measurement rather than intuition',
				did: 'He ran AI agents overnight to test photo-search approaches, hitting the under-3-second target over 55M+ images in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	atlassian: {
		short: 'Graduate Software Engineer',
		questions: ['What did he ship at Shopify?', 'Has he built agentic AI systems?'],
		matches: [
			{
				asked: 'Take ownership of features from design through deployment',
				did: "Took Shop App's photo search from design docs to launch in 6 weeks, rolled out behind feature flags and an A/B test to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Tackle challenging issues related to distributed systems, data processing',
				did: "Moved Shopify's internal services from HTTP/1 to gRPC, cutting internal request latency 10x, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Exposure to agentic AI systems, autonomous agents',
				did: "Built the agent harness for Cherry Blossom's AI agent on LangChain and CrewAI; it designs circuit boards from plain English for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
		],
	},
	'atlassian-intern': {
		short: 'Software Engineer Intern',
		questions: ['What did he ship at Shopify?', 'Has he built an MCP server?'],
		matches: [
			{
				asked: 'dream up and code new features that can be shipped straight into our products',
				did: "His Shopify hackathon win became Shop App's photo search, shipped in 6 weeks and rolled out to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Proficiency in Java, Python, C, C++, or other object-oriented programming languages',
				did: "Cut iA Financial Group's payroll processing time 87% for 17,000+ weekly salaries with an automated pipeline in Python and C#.",
				item: 'ia-financial',
			},
			{
				asked: 'emerging AI technologies (MCP, agentic AI)',
				did: 'Built an MCP server for Linea that combines GraphRAG and vector search over 500K+ building-code and permit nodes.',
				item: 'linea',
			},
		],
	},
	cibc: {
		short: 'AI Developer Co-op',
		questions: ['Has he connected AI to business workflows?', 'What AI tools has he built?'],
		matches: [
			{
				asked: 'experience connecting AI solutions to business workflows',
				did: 'Wrote the Python services and the Gemini step that explains and auto-fills each immigration form field, in a workflow used by 10+ law firms.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Support the design, development, and improvement of artificial intelligence tools, prompts, and personas',
				did: "Built AgentGym, which learns from an agent's failures and either retrains its model or gives it a better system prompt, raising task success 38%.",
				item: 'agentgym',
			},
			{
				asked: 'test new ideas, gather feedback, and continuously refine tools and processes',
				did: 'Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
		],
	},
	otter: {
		short: 'Front-End Engineer',
		questions: ['What has he built in React?', 'How did he review code at Scale AI?'],
		matches: [
			{
				asked: 'experience developing single-page web apps using a JavaScript framework',
				did: 'Wrote a multilingual React and TypeScript questionnaire app for an immigration form workflow now used by 10+ law firms.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'writing clean, reusable, optimized HTML/CSS, Typescript and JavaScript',
				did: 'Built the Used-Car Deal Finder, now at 2,000+ users, including its HTML, CSS and JavaScript dashboard on Cloudflare Pages.',
				item: 'used-car-deal-finder',
			},
			{
				asked: 'lead code review sessions to maintain high-quality code',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, including JavaScript/React, catching bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
		],
	},
	freeform: {
		short: 'New Grad Software Engineer',
		questions: ['What hardware work has he done?', 'Where has he written C++?'],
		matches: [
			{
				asked: 'programming with C/C++ or Rust',
				did: "During his Shopify internship he got a security-feature pull request merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'hardware that operates with the physical world',
				did: "Extended open-source KiCad review scripts into Cherry Blossom's board agent, which edits, simulates and checks a circuit board before it is ordered.",
				item: 'cherry-hardware-agent',
			},
			{
				asked: 'Implement processes for converting customer part geometries into machine print instructions',
				did: 'Cherry Blossom, his AI circuit-board design tool, exports each board as Gerbers, drill files and pick-and-place files ready for any board house.',
				item: 'cherry-blossom',
			},
		],
	},
	'lyft-backend': {
		short: 'Backend Intern',
		questions: ['Has he used gRPC?', 'What back-end work has he done at scale?'],
		matches: [
			{
				asked: 'Experience solving real-time technology problems',
				did: "Took Shop App's photo search to 20M+ users, finding similar products across 55M+ images in under 3 seconds.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Contributions to open source projects',
				did: "Got a security-feature pull request merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Experience working with databases',
				did: "Rebuilt iA Financial Group's payroll processing as a Python/C# pipeline on SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.",
				item: 'ia-financial',
			},
		],
	},
	'lyft-ml': {
		short: 'Machine Learning Intern',
		questions: ['What ML models has he built?', 'How does AgentGym improve agents?'],
		matches: [
			{
				asked: 'Write production-level code to convert ML models into working pipelines',
				did: "Built the image-matching engine and AI query step for Shop App's photo search: image embeddings and vector search over 55M+ images in under 3 seconds.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Proven ability to effectively turn research ML papers into working code',
				did: "Built AgentGym on Hindsight Experience Replay and DPO: it learns from an agent's failures, raising task success 38% across 24,000 traces.",
				item: 'agentgym',
			},
			{
				asked: 'knowledge of ML libraries like scikit-learn, Tensorflow, PyTorch',
				did: "Built NeuroVision's multimodal PyTorch pipeline, which turns video and audio into 20,000+ neural response signals per second.",
				item: 'neurovision',
			},
		],
	},
	'nintendo-devops': {
		short: 'DevOps Intern',
		questions: ['Has he done monitoring and on-call?', 'Has he built CI/CD pipelines?'],
		matches: [
			{
				asked: 'Experience with Continuous Integration & Continuous Delivery services',
				did: 'At iA Financial Group he built CI/CD pipelines with Buildkite and Yarn, so changes were built, tested and shipped automatically.',
				item: 'ia-financial',
			},
			{
				asked: 'CI infrastructure revolving around automation, observability & metrics',
				did: 'At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals through Prometheus, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience with Terraform, CDK, or equivalent infrastructure deployment language',
				did: "Wrote Terraform to manage infrastructure as code on Shopify's Infrastructure Security team and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: 'shopify-infra-security',
			},
		],
	},
	'nintendo-multimedia': {
		short: 'Multimedia Intern',
		questions: ['Has he worked with computer vision?', 'What has he built with video?'],
		matches: [
			{
				asked: 'Familiarity with Computer Vision',
				did: "Built the image-matching engine for Shop App's photo search: each photo becomes an image embedding, matched across 55M+ images in under 3 seconds.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Strong knowledge of software engineering fundamentals',
				did: 'Wrote FlightO in C++17: an exact Held-Karp dynamic-programming search that plans 8 cities over a 90-day window in about 20 ms.',
				item: 'flighto',
			},
			{
				asked: 'An effective communicator with strong writing skills',
				did: 'Taught 1,500+ students AI tools in hands-on workshops at 10+ universities and hackathons, across his Intel and Adobe ambassador roles.',
				item: 'intel-ambassador',
			},
		],
	},
	'nintendo-it': {
		short: 'IT Software Engineer Intern',
		questions: ['What web apps has he built?', 'Has he worked in a DevOps setup?'],
		matches: [
			{
				asked: 'develop, design and implement internal/external web-based application features',
				did: 'Wrote the TypeScript backend on Convex and designed the data schema for Cherry Blossom, a web app with 2,000+ monthly users.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Preferred programming languages include Java, Python, JavaScript, and TypeScript',
				did: 'At Scale AI he reviewed AI-written code in Python, JavaScript/React, Java and C++, catching bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
			{
				asked: 'Partner closely with the team in a DevOps environment',
				did: 'At iA Financial Group he built CI/CD pipelines with Buildkite and an automated Python/C# payroll pipeline that cut processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
		],
	},
	sonos: {
		short: 'Junior CI/CD Engineer',
		questions: ['Has he built CI/CD pipelines?', 'Has he done monitoring and on-call?'],
		matches: [
			{
				asked: 'Hands-on experience with CI/CD tools such as Jenkins or GitHub Actions',
				did: 'At iA Financial Group he built CI/CD pipelines with Buildkite and Yarn, so changes were built, tested and shipped automatically.',
				item: 'ia-financial',
			},
			{
				asked: 'Monitoring, dashboards and data visualization of test and performance metrics',
				did: "Built 9 Grafana dashboards and 50+ alerts from 300+ telemetry signals for Shop App's photo search, with runbooks for on-call engineers.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Basic programming experience with Python and/or Bash',
				did: 'At Shopify he worked day to day in Linux and Bash, writing scripts and using kubectl to get into Kubernetes pods, and wrote Terraform.',
				item: 'shopify-infra-security',
			},
		],
	},
	'amazon-cupertino': {
		short: 'Software Development Engineer',
		questions: ['Where has he written C++?', 'What hardware work has he done?'],
		matches: [
			{
				asked: 'Write clean, maintainable code (C, C++, Python, or Rust)',
				did: "During his Shopify internship he got a security-feature pull request merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'leverage GenAI tools to enhance development productivity',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target over 55M+ images in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'hardware-adjacent development',
				did: 'He built Cherry Blossom, an AI circuit-board design tool with 2,000+ monthly users that checks every AI edit before export, and 94% of its boards work on the first manufacturing run.',
				item: 'cherry-blossom',
			},
		],
	},
	'amd-collectives': {
		short: 'Distributed Systems Engineer',
		questions: ['What did he contribute to Redpanda?', 'What performance work has he done?'],
		matches: [
			{
				asked: 'work with internal teams and open-source communities to get changes reviewed and integrated',
				did: "During his Shopify internship he got a security-feature pull request merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'comfortable profiling and debugging performance issues',
				did: 'To get photo search under 3 seconds across 55M+ images, his team accepted a 5% drop in matching precision and split the image library by category and color.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Proficiency in C++ and Python, with experience in debugging, profiling and writing tests',
				did: 'Wrote FlightO in C++17, built with CMake and tested with CTest; its exact Held-Karp search plans 8 cities over a 90-day window in about 20 ms and 9 MB.',
				item: 'flighto',
			},
		],
	},
	'axon-intern': {
		short: 'Software Engineering Intern',
		questions: ['What did he ship at Shopify with PMs and designers?', 'What database work has he done?'],
		matches: [
			{
				asked: 'Owning and driving end-to-end features with Product and Design',
				did: "He took Shop App's photo search from his hackathon win to 20M+ users, working with PMs, designers and 10 experienced engineers.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Ensuring that your code hits a high bar for quality and performance',
				did: 'At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Working knowledge of database technology such as SQL or NoSQL',
				did: "At iA Financial Group he worked with SQL and MongoDB data in an automated payroll pipeline, and caught a critical privacy flaw in a database review that protected 10,000+ clients' data.",
				item: 'ia-financial',
			},
		],
	},
	'blackberry-qnx': {
		short: 'Application Engineering Student',
		questions: ['What hardware work has he done?', 'Where has he written C++?'],
		matches: [
			{
				asked: 'Build a hardware prototype that uses the software your team has developed',
				did: "He extended open-source KiCad review scripts into Cherry Blossom's board agent, which edits, simulates and checks a circuit board before it is ordered, drawing on 15,000 past circuits.",
				item: 'cherry-hardware-agent',
			},
			{
				asked: 'Comfortable working with Linux and Windows development environments',
				did: 'At Shopify he worked day to day in Linux and Bash, writing scripts and using kubectl to get into Kubernetes pods.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Strong communication skills',
				did: 'He taught 1,500+ students AI tools in hands-on workshops at 10+ universities and hackathons, across his Intel and Adobe ambassador roles.',
				item: 'intel-ambassador',
			},
		],
	},
	'boston-scientific': {
		short: 'AI Solutions Engineering Intern',
		questions: ['Has he built RAG over documents?', 'What has he built for engineers?'],
		matches: [
			{
				asked: 'Work with the team to find and implement engineering solutions for information retrieval, documentation review, or test automation.',
				did: 'Wrote the form-reading and auto-fill code for an immigration form workflow used by 10+ law firms, where an AI step checks each uploaded document such as a passport and pre-fills the answers; 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Assist in developing and building tools that support engineering workflows leveraging AI and machine learning tools.',
				did: "Extended open-source KiCad review scripts into Cherry Blossom's board agent, which edits, simulates and checks a circuit board before it is ordered, drawing on 15,000 past circuits.",
				item: 'cherry-hardware-agent',
			},
			{
				asked: 'Collaborate with engineers to analyze requirements and design effective AI-assisted engineering solutions.',
				did: 'Scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and built it with RAG to answer in under 1 second.',
				item: 'architecture-rag-agent',
			},
		],
	},
	'disney-animation': {
		short: 'Full Stack Web Development Intern',
		questions: ['How did he build monitoring at Shopify?', 'Has he used React and TypeScript?'],
		matches: [
			{
				asked: 'Familiarity with web application fundamentals and how systems log and trace errors',
				did: 'At Shopify he wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience with modern web frameworks (e.g., React) and typed languages like TypeScript',
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Knowledge of DevOps practices, CI/CD pipelines',
				did: 'At iA Financial Group he built CI/CD pipelines with Buildkite and Yarn, so changes were built, tested and shipped automatically.',
				item: 'ia-financial',
			},
		],
	},
	draftkings: {
		short: 'New Grad Software Engineer',
		questions: ['What back-end work has he done at scale?', 'Has he worked with Swift and Kotlin?'],
		matches: [
			{
				asked: 'Develop APIs and backend services',
				did: 'He wrote Python services with FastAPI and asyncio for a form workflow used by 10+ immigration law firms, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'at least one object-oriented language (e.g. TypeScript, C#, Java, Swift, Kotlin)',
				did: "At Shopify he worked in Swift and Kotlin on Shop App's photo search, which shipped on iOS and Android to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Debug and triage production issues',
				did: "On Shopify's Infrastructure Security team he diagnosed and fixed a major Google Cloud firewall misconfiguration affecting 75+ resources.",
				item: 'shopify-infra-security',
			},
		],
	},
	exelixis: {
		short: 'AI and Agentic Engineer',
		questions: ['What workflow automations has he built?', 'How does he use AI coding tools?'],
		matches: [
			{
				asked: 'Assist in building simple AI-enabled prototypes, internal tools, and workflow automations.',
				did: 'Built a workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Support prompt engineering, basic agent workflows, retrieval-assisted use cases, and API integrations.',
				did: 'Built an AI agent for an architecture firm that uses RAG over tens of thousands of building-code rules and answers in under 1 second.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Use approved AI-assisted development tools, such as coding copilots or agentic coding tools',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	'gm-av': {
		short: 'AI/ML Engineer Intern',
		questions: ['Has he used gRPC, Kubernetes and Linux?', 'How does he use AI coding agents?'],
		matches: [
			{
				asked: 'Experience writing Go or other languages commonly used for production services',
				did: 'He built the Used-Car Deal Finder (2,000+ users) at Hack the North 2026, then rebuilt it as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers.',
				item: 'used-car-deal-finder',
			},
			{
				asked: 'Understanding of Unix/Linux, SSH, and networking fundamentals',
				did: 'At Shopify he worked day to day in Linux and Bash, used kubectl to get into Kubernetes pods, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Hands-on experience utilizing agentic developer tools',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of the expected 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	golden: {
		short: 'Software Engineer Intern',
		questions: ['How does he use AI coding agents?', 'What has he built in React and TypeScript?'],
		matches: [
			{
				asked: 'Hands-on experience building with AI coding tools (Claude Code, Cursor, Copilot, etc.)',
				did: 'At Shopify he built with Claude Code and ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience building with JavaScript or TypeScript and React',
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'the best code is the code that delivers the most customer value',
				did: 'He built a document workflow now used by 10+ immigration law firms, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
		],
	},
	kla: {
		short: 'Software Engineer Intern',
		questions: ['What image work has he done?', 'Has he built tools for other engineers?'],
		matches: [
			{
				asked: 'identify opportunities to improve performance, execution time, reliability, and engineering productivity',
				did: 'At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries by rebuilding it as an automated Python/C# pipeline.',
				item: 'ia-financial',
			},
			{
				asked: 'Work on projects involving image processing and engineering data analysis',
				did: "Built the image-matching engine behind Shop App's photo search: image embeddings and vector search find similar products across 55M+ images in under 3 seconds.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Develop scripts and engineering tools for automation, data analysis, visualization, and debugging',
				did: 'Wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts across 10 Shop App products, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
		],
	},
	morningstar: {
		short: 'Associate Software Engineer',
		questions: ['What AI tools has he built for business users?', 'How does he use AI coding tools?'],
		matches: [
			{
				asked: 'Design, build, and enhance AI-enabled solutions, leveraging modern AI tools, frameworks, and programming languages such as Python.',
				did: 'Wrote the Python form-reading and filling services, with FastAPI and asyncio, for an immigration form workflow used by 10+ law firms that saves about 8 hours per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Experience using AI tools, platforms, or frameworks (e.g., generative AI tools, machine learning libraries, or AI-assisted development workflows)',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Demonstrated ability to work independently as a self-starter, taking initiative and ownership of projects.',
				did: 'Built the first Used-Car Deal Finder solo at Hack the North 2026; it reached 2,000+ users, and he then rebuilt it as a Go crawler and a Rust price engine on Cloudflare.',
				item: 'used-car-deal-finder',
			},
		],
	},
	'nvidia-ai-systems': {
		short: 'AI Systems Engineering Intern',
		questions: ['How does AgentGym measure agents?', 'How did AI agents speed up photo search?'],
		matches: [
			{
				asked: 'Experience building AI agents, LLM applications, evaluation systems, coding workflows, or developer tools',
				did: 'Built AgentGym, whose proxy logs every step of every agent run and turns failures into training data, raising task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'Ability to design experiments, analyze results, investigate technical problems, and communicate findings clearly',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target over 55M+ images in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'projects that measure runtime, compile time, resource use, code quality, or developer productivity',
				did: 'Wrote FlightO in C++17, built with CMake and tested with CTest; its exact Held-Karp search plans 8 cities over a 90-day window in about 20 ms and 9 MB.',
				item: 'flighto',
			},
		],
	},
	'path-robotics': {
		short: 'ML & Robotics Intern',
		questions: ['What has he built with reinforcement learning?', 'How strong is his C++?'],
		matches: [
			{
				asked: 'machine learning (computer vision, deep learning, reinforcement learning)',
				did: 'He built AgentGym, a self-improving agent framework on Hindsight Experience Replay and DPO that raised task success 38% over the base agent, measured on 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'vision-based perception',
				did: "At Shopify he built the image-matching engine behind Shop App's photo search, using image embeddings and vector search to search 55M+ images in under 3 seconds.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Strong programming skills in C++ and/or Python.',
				did: "He got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
		],
	},
	pure: {
		short: 'iOS / UI Engineer',
		questions: ['What did he build for iOS at Shopify?', 'Has he used React and TypeScript?'],
		matches: [
			{
				asked: 'Own UI features from design handoff through production',
				did: "He worked with PMs, designers and 10 experienced engineers to ship Shop App's photo search on iOS and Android, behind feature flags with an A/B test, to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'TypeScript, React Native, SQL, and AWS are relevant to what we build',
				did: 'He built Cherry Blossom on React and TypeScript, with a TypeScript backend on Convex, SQL and AWS; it has 2,000+ monthly users.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Ability to adapt very quickly and learn fast',
				did: 'He built the Used-Car Deal Finder solo at Hack the North 2026 (2,000+ users), then rebuilt it as a Go crawler and a Rust pricing engine on Cloudflare.',
				item: 'used-car-deal-finder',
			},
		],
	},
	'soti-xsight': {
		short: 'Software Developer Intern',
		questions: ['What C++ has he written?', 'Has he worked with SQL databases?'],
		matches: [
			{
				asked: 'Knowledge of algorithms, data structures, and database fundamentals',
				did: 'His C++17 planner FlightO finds the cheapest multi-city trip exactly with Held-Karp dynamic programming, in about 20 ms for 8 cities over a 90-day window.',
				item: 'flighto',
			},
			{
				asked: 'Basic knowledge of programming in one or more of the following programming languages',
				did: "At Shopify he got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Most importantly, curiosity, a desire to learn, and being part of a team',
				did: "He worked with PMs, designers and 10 experienced engineers to take Shop App's photo search from his hackathon win to 20M+ users.",
				item: 'shopify-visual-search',
			},
		],
	},
	startree: {
		short: 'Software Engineer I',
		questions: ['What did he contribute to Redpanda?', 'How does he use AI tools when he builds?'],
		matches: [
			{
				asked: 'able to take an idea from concept through implementation and deliver it to production',
				did: "His Shopify hackathon win became Shop App's photo search, shipped in 6 weeks behind feature flags with an A/B test and rolled out to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Strong distributed systems fundamentals and experience solving problems at scale',
				did: "On Shopify's Infrastructure Security team he moved internal services from HTTP/1 to gRPC, cutting internal request latency 10x, and got a security feature merged into the open-source C++ code of Redpanda, a data-streaming tool.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'a strong focus on reliability, observability, performance, and ease of use',
				did: 'At Shopify he wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
		],
	},
	abbvie: {
		short: 'AI Engineer',
		questions: ['Has he built RAG pipelines?', 'How does he evaluate AI agents?'],
		matches: [
			{
				asked: 'basic RAG pipelines (chunking, embeddings, vector search)',
				did: 'He built an AI agent for an architecture firm that uses RAG over tens of thousands of building-code rules and answers in under 1 second.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Serve models and AI services through RESTAPIs and containers',
				did: 'He wrote the Python services, with FastAPI and asyncio, for an AI form workflow used by 10+ immigration law firms, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Agents: tool use, multi-step workflows, basic evaluation, and guardrails',
				did: 'He built AgentGym, which logs every step of every agent run, scores each run and raised task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
		],
	},
	'amazon-db': {
		short: 'Database Software Engineer',
		questions: ['What database work has he done?', 'How does he debug production issues?'],
		matches: [
			{
				asked: 'Database systems (SQL and NoSQL)',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline working with SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
			{
				asked: 'Debugging and troubleshooting complex systems',
				did: "On Shopify's Infrastructure Security team he diagnosed and fixed a major Google Cloud firewall misconfiguration affecting 75+ resources.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'critically validate, verify, and integrate AI-generated code',
				did: 'At Scale AI he audited AI-written code in Python, JavaScript/React, Java and C++, flagging bugs, code quality, tests and Git issues.',
				item: 'scale-ai',
			},
		],
	},
	'amazon-intern': {
		short: 'Software Development Engineer',
		questions: ['Where has he written C++?', 'What performance work has he done?'],
		matches: [
			{
				asked: 'Write clean, maintainable code (C, C++, Python, or Rust)',
				did: "During his Shopify internship he got a security-feature pull request merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Familiarity with modern C++ (17, 20, etc.)',
				did: 'He built FlightO, a C++17 command line program built with CMake and tested with CTest, whose exact search plans 8 cities over a 90-day window in about 20 ms and 9 MB.',
				item: 'flighto',
			},
			{
				asked: 'leverage GenAI tools to enhance development productivity',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target over 55M+ images in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	'amazon-ml-intern': {
		short: 'Software Development Engineer Intern',
		questions: ['How does he check AI-written code?', 'What ML has he built?'],
		matches: [
			{
				asked: 'critically validate, verify, and integrate AI-generated code',
				did: 'At Scale AI he audited AI-written code in Python, JavaScript/React, Java and C++, flagging bugs, code quality, tests and Git issues.',
				item: 'scale-ai',
			},
			{
				asked: 'optimizing machine learning models',
				did: 'He built AgentGym, which logs every step of every agent run and trains models on their own failures with DPO, raising task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'contributing to open-source projects',
				did: "During his Shopify internship he got a security-feature pull request merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
		],
	},
	blackline: {
		short: 'Associate Software Engineer',
		questions: ['What back-end work has he done at scale?', 'Has he automated finance work?'],
		matches: [
			{
				asked: 'research, test, benchmark and evaluate new technologies',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, which hit the under-3-second target over 55M+ images in 1 week instead of the expected 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'optimize existing features while writing clean code',
				did: "On Shopify's Infrastructure Security team he moved internal services from HTTP/1 to gRPC, which cut internal request latency 10x.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'delivering high quality releases to our customers',
				did: 'At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline, and built CI/CD with Buildkite and Yarn so changes were built, tested and shipped automatically.',
				item: 'ia-financial',
			},
		],
	},
	botpress: {
		short: 'Software Developer Intern',
		questions: ['Has he built a customer support agent?', 'What has he shipped in React and TypeScript?'],
		matches: [
			{
				asked: 'Develop and maintain customer-impacting features using React & Node.js (Typescript)',
				did: "At Shopify he took Shop App's photo search, built with React, TypeScript and Node.js, from his hackathon win to 20M+ users in 6 weeks.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience with chatbots, AI, or related technologies is a plus',
				did: "He built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, about 80% of them with no staff involved.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'Add tracking and monitoring to capture user journeys',
				did: 'He shipped photo search behind feature flags with an A/B test and built its observability: 300+ telemetry signals wired into 9 Grafana dashboards and 50+ alerts.',
				item: 'shopify-visual-search',
			},
		],
	},
	braze: {
		short: 'Software Engineering Intern',
		questions: ['How does he use AI tools to ship faster?', 'What has he built with clients?'],
		matches: [
			{
				asked: 'Leverage the latest AI tools to accelerate learning, discovery and delivery in our production codebase',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of the expected 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Team up with business leaders and key stakeholders to accomplish project objectives',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Work on individual and group projects focused on the full project lifecycle',
				did: 'He built the Used-Car Deal Finder solo at Hack the North 2026, took it to 2,000+ users, then rebuilt it as a Go crawler and a Rust price engine on Cloudflare.',
				item: 'used-car-deal-finder',
			},
		],
	},
	built: {
		short: 'Innovation Software Engineer',
		questions: ['What has he built for construction?', 'How does he work with customers?'],
		matches: [
			{
				asked: 'help build AI-powered features, including document extraction, data validation, agent-driven workflows, and automation',
				did: 'He wrote the form-reading and filling code for an AI app that fills official immigration PDF forms; 10+ law firms use it, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Participate in customer discovery conversations, observe how people use the products',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Experience using AI coding tools or experimenting with LLMs to build something',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	clio: {
		short: 'Software Developer Co-op',
		questions: ['What has he built for law firms?', 'How does he use AI to write code?'],
		matches: [
			{
				asked: 'Drive the implementation of new features and deliver timely software solutions for customer-impacting issues',
				did: 'He built an app that reads and fills Canadian and Quebec immigration forms for law firms; 10+ firms use it, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'A keen interest in improving your craft by using AI.',
				did: "He used Claude Code on Shop App's photo search and ran a team of AI agents that tested approaches overnight, hitting the under-3-second target in 1 week instead of 3.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Participate in thorough code reviews',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues, and built 200+ coding tasks as AI training data.',
				item: 'scale-ai',
			},
		],
	},
	cna: {
		short: 'AI Engineering Intern',
		questions: ['What AI work has he shipped?', 'Has he automated infrastructure?'],
		matches: [
			{
				asked: 'work experience in Artificial Intelligence or Machine Learning',
				did: "At Shopify he built the image-matching engine and the AI query step for Shop App's photo search, which reached 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Participate in designing and building IT automation capabilities',
				did: 'At Shopify he wrote Terraform to manage infrastructure as code, and fixed a Google Cloud firewall misconfiguration affecting 75+ resources.',
				item: 'shopify-infra-security',
			},
			{
				asked: '1+ years of coding proficiency in at least one programming language (Python, R, SQL)',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline working with SQL data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
		],
	},
	datacor: {
		short: 'AI Engineer Intern',
		questions: ['What has he built for real clients?', 'Has he fine-tuned LLMs?'],
		matches: [
			{
				asked: 'Iterate from problem framing to prototyping and deploying production-grade solutions',
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks, shipping it behind feature flags with an A/B test to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Collaborate with stakeholders to identify new AI opportunities and create intelligent AI applications',
				did: 'Built AI tools end to end for 4 business clients, including an app that fills immigration forms for 10+ law firms, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Proven expertise in implementing and fine-tuning generative AI LLMs',
				did: 'Built AgentGym, where failed runs become a better and a worse answer that self-hosted models train on with DPO, raising task success 38% over the base agent.',
				item: 'agentgym',
			},
		],
	},
	ema: {
		short: 'AI Resident',
		questions: ['How does AgentGym improve agents?', 'How did he measure AgentGym?'],
		matches: [
			{
				asked: 'post-training (SFT/DPO/GRPO-family RL)',
				did: 'Built AgentGym, where a hindsight step turns failed runs into a better and a worse answer that self-hosted models then train on with DPO; task success rose 38% over the base agent.',
				item: 'agentgym',
			},
			{
				asked: 'Honest measurement as a habit',
				did: "To get Shop App's photo search under 3 seconds over 55M+ images, the team accepted a 5% drop in matching precision, then shipped it behind feature flags with an A/B test.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'agent and tool-use systems',
				did: "Built the agent harness for Cherry Blossom's AI agent on LangChain and CrewAI, with a research step that searches Pinecone embeddings; 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
		],
	},
	google: {
		short: 'Software Engineer II',
		questions: ['What did he ship at Shopify?', 'What search and ML work has he done?'],
		matches: [
			{
				asked: 'Machine Learning or AI, Information Retrieval',
				did: "He took Shop App's photo search to 20M+ users, finding similar products across 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM writing 7 search queries per photo.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience developing infrastructure, distributed systems or networks',
				did: 'At Shopify he moved internal services from HTTP/1 to gRPC, cutting internal request latency 10x, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Experience utilizing AI productivity tools to streamline business or development workflows',
				did: 'He built an app that uses Google Gemini to explain each immigration form field and pre-fill answers; 10+ law firms use it, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
		],
	},
	'hp-aiml': {
		short: 'AIML Platform Intern',
		questions: ['How did he fine-tune models in AgentGym?', 'Has he built agent workflows with LangChain?'],
		matches: [
			{
				asked: 'orchestration frameworks (LangGraph, LangChain)',
				did: "He built the agent harness for Cherry Blossom's AI agent with LangChain and CrewAI, and the tool has 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Participate in model customization and fine-tuning',
				did: "He built AgentGym, where self-hosted models train with DPO on the agent's own failures, raising task success 38% over the base agent across 24,000 traces.",
				item: 'agentgym',
			},
			{
				asked: 'evaluate technical tradeoffs, and make reasonable decisions when multiple approaches are viable',
				did: 'To search 55M+ images in under 3 seconds at Shopify, he had AI agents test approaches overnight, and the team accepted a 5% drop in matching precision for speed.',
				item: 'shopify-visual-search',
			},
		],
	},
	instead: {
		short: 'Software Engineering Intern',
		questions: ['How did he automate the law firm forms?', 'How does he use Claude Code?'],
		matches: [
			{
				asked: 'Build and test AI-powered components including inference pipelines and prompt engineering',
				did: 'He built an app that reads official immigration PDF forms, has Gemini explain and pre-fill each field, then fills the forms automatically; 10+ law firms use it, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Fix bugs and make product improvements based on real customer feedback',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'You already use AI tools in your coding workflow and understand how they change the way software gets built',
				did: 'At Shopify he built with Claude Code and ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	intel: {
		short: 'Software Application Engineer',
		questions: ['Has he worked with end users on requirements?', 'What did he do as an Intel ambassador?'],
		matches: [
			{
				asked: 'Modern programming languages such as Python, C#',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated pipeline written in Python and C#, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
			{
				asked: 'Interact with end users to gather requirements and propose necessary modifications.',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Automate builds, deployments, and testing processes to streamline development workflows.',
				did: "He shipped Shop App's photo search in 6 weeks through Buildkite CI/CD and canary deployments, behind feature flags with an A/B test, rolling it out to millions of users step by step.",
				item: 'shopify-visual-search',
			},
		],
	},
	intuitive: {
		short: 'AI/ML Engineer Intern',
		questions: ['Has he built LLM pipelines over documents?', 'How does his similarity search work?'],
		matches: [
			{
				asked: 'integrating additional large language model (LLM) workflows',
				did: 'He built an app that reads official immigration PDF forms, has an AI model explain every field, and fills them; 10+ law firms use it, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Experience with NLP techniques such as vector embeddings and semantic similarity.',
				did: 'At Shopify he built photo search that finds the most similar products across 55M+ images in under 3 seconds, using image embeddings and vector search.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'including prompt engineering and structured outputs',
				did: 'He built Linea, which turns plain-language requests into structured output 98% of the time, with an MCP server that searches 500K+ building-code and permit nodes.',
				item: 'linea',
			},
		],
	},
	'kla-ai': {
		short: 'AI/ML Software Engineer Intern',
		questions: ['Has he trained classic ML models like XGBoost?', 'What C++ work has he done?'],
		matches: [
			{
				asked: 'machine learning model training and inference solutions',
				did: "He built the image-matching engine behind Shop App's photo search, which searches 55M+ images in under 3 seconds with image embeddings and vector search for 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Traditional machine learning using Random Forest, XG Boost, Logistic Regression.',
				did: 'He built a Valorant predictor that trains one XGBoost model per map, tuned with Optuna and scored by log-loss against a most-common-site baseline.',
				item: 'valorant-spike-predictor',
			},
			{
				asked: 'development in Python, C++, C# or Java',
				did: 'At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.',
				item: 'ia-financial',
			},
		],
	},
	'labcorp-agentic': {
		short: 'Agentic AI Developer Co-op',
		questions: ['Has he built RAG or agents?', 'How does AgentGym trace agent runs?'],
		matches: [
			{
				asked: 'agentic frameworks (LangChain, LangGraph, CrewAI, AutoGen, or custom orchestration layers)',
				did: "He built the agent harness for Cherry Blossom's AI agent on LangChain and CrewAI, with GraphRAG and vector search over Pinecone; it has 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Contribute to observability and tracing infrastructure for agent execution',
				did: 'He built AgentGym, whose proxy logs every step of every agent run and scores each run, turning failures into training data that raised task success 38%.',
				item: 'agentgym',
			},
			{
				asked: 'retrieval augmented generation (RAG) pipelines with vector databases',
				did: "He built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: 'architecture-rag-agent',
			},
		],
	},
	'labcorp-fullstack': {
		short: 'Full-Stack Engineer Co-op',
		questions: ['What has he built for law firms?', 'How does he check AI output before it ships?'],
		matches: [
			{
				asked: 'familiarity with Python and/or Node.js for backend development',
				did: 'He wrote the form-reading and filling services in Python with FastAPI and asyncio for an app used by 10+ immigration law firms, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'building observability, logging, and alerting into API surfaces',
				did: 'At Shopify he wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts across 10 Shop App products, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Help implement architectural guardrails',
				did: "Cherry Blossom's AI agent designs circuit boards from plain English, and a verification step checks every AI edit before a board goes to manufacturing; it has 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
		],
	},
	'micron-ai': {
		short: 'AI Engineering Intern',
		questions: ['What AI tools has he built for clients?', 'Has he built RAG or MCP servers?'],
		matches: [
			{
				asked: 'Retrieval-Augmented Generation (RAG), vector databases, embeddings, Model Context Protocol (MCP)',
				did: 'He built an MCP server for Linea that searches 500K+ building-code and permit nodes with GraphRAG and vector search.',
				item: 'linea',
			},
			{
				asked: 'translate business requirements into scalable technical solutions',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office, and built it to answer from tens of thousands of rules in under 1 second.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Demonstrated experience using AI-enabled tools and large language models (LLMs)',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	'microsoft-coreai': {
		short: 'CoreAI Engineering Intern',
		questions: ['How does he use AI coding tools?', 'What AI has he shipped to real users?'],
		matches: [
			{
				asked: 'implementing AI solutions in real-world applications',
				did: "He took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Familiarity with AI frameworks and libraries like TensorFlow, PyTorch, or scikit-learn',
				did: 'He built AgentGym, a self-improving agent framework where self-hosted models train on their own failures with DPO in PyTorch, raising task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'with an understanding of their strengths and limitations',
				did: 'At Scale AI he reviewed AI-written code in Python, JavaScript/React, Java and C++, catching bugs, test gaps and Git issues, and built 200+ coding tasks as AI training data.',
				item: 'scale-ai',
			},
		],
	},
	'microsoft-intern': {
		short: 'Software Engineer Intern',
		questions: ['What has he shipped end to end?', 'Has he built mobile apps?'],
		matches: [
			{
				asked: 'Coursework, projects, or prior experience building end-to-end applications',
				did: 'He built Cherry Blossom on the open-source tscircuit stack, writing its TypeScript backend on Convex for a React app where an AI agent designs circuit boards for 2,000+ monthly users.',
				item: 'cherry-blossom',
			},
			{
				asked: 'collaborate with engineers, designers, and product managers',
				did: "He worked with PMs, designers and 10 experienced engineers to take Shop App's photo search from his hackathon win to 20M+ users on iOS and Android.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'improve the availability, reliability, efficiency, observability, and performance of products',
				did: 'At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.',
				item: 'shopify-infra-security',
			},
		],
	},
	'microsoft-vancouver': {
		short: 'Software Engineer',
		questions: ['Has he built data pipelines?', 'What has he done with C# and SQL?'],
		matches: [
			{
				asked: 'Familiarity with data connectivity, APIs, databases, or data integration technologies',
				did: 'For the Used-Car Deal Finder he built a Go crawler that reads new car ads every 5 minutes and a Rust Cloudflare Worker that stores every car and price change in D1.',
				item: 'used-car-deal-finder',
			},
			{
				asked: 'source control, code reviews, automated testing, and continuous integration',
				did: 'At Scale AI he reviewed AI-written code in 4 languages for bugs, test gaps and Git issues, and built 200+ coding tasks as AI training data.',
				item: 'scale-ai',
			},
			{
				asked: 'Experience or familiarity with technologies such as C#, .NET, TypeScript, SQL, Azure',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline working with SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
		],
	},
	mitel: {
		short: 'Junior Full Stack Developer',
		questions: ['Has he built web apps in TypeScript?', 'How does he use Claude Code?'],
		matches: [
			{
				asked: 'Writing code in Typescript in Node.js to support front-end features',
				did: "He wrote Cherry Blossom's backend logic in TypeScript on Convex for its React web app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Using agentic coding tools (e.g. Claude Code, GitHub Copilot) to accelerate development',
				did: "He used Claude Code while building Shop App's photo search and ran a team of AI agents that tested approaches overnight, hitting the under-3-second target in 1 week instead of 3.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Basic understanding of CI/CD pipelines, ideally on AWS',
				did: "On Shopify's Infrastructure Security team he worked with Buildkite CI/CD, Terraform and AWS Lambda, and cut internal request latency 10x by moving services to gRPC.",
				item: 'shopify-infra-security',
			},
		],
	},
	mitre: {
		short: 'Trustworthy AI Intern',
		questions: ['How does he check AI outputs?', 'Has he built RAG or agents?'],
		matches: [
			{
				asked: 'Prototype AI and/or LLM-based tools to meet operational needs',
				did: 'Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and built it to answer in under 1 second with RAG over tens of thousands of rules.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Experience using AI coding assistants like Codex',
				did: 'At Shopify he used Claude Code while building photo search and ran a team of AI agents that tested search approaches overnight, hitting the speed target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Familiarity with PyTorch, Tensorflow, and/or LangChain frameworks',
				did: "Built the agent harness for Cherry Blossom's AI agent on LangChain and CrewAI, with a step that checks every AI edit before a board goes to manufacturing; 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
		],
	},
	nebius: {
		short: 'ML Solutions Architect Intern',
		questions: ['Has he optimized model inference?', 'What multimodal work has he done?'],
		matches: [
			{
				asked: 'including multimodal models (text, vision, audio)',
				did: "Built NeuroVision's multimodal PyTorch pipeline, which turns a video's picture and sound into 20,000+ neural response signals per second on a 48GB VRAM GPU.",
				item: 'neurovision',
			},
			{
				asked: 'Run performance and quality experiments to support proof-of-concept work',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight; accepting a 5% drop in matching precision hit the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Knowledge of model architectures and fine-tuning approaches',
				did: 'Built AgentGym, where failed runs become a better and a worse answer that self-hosted models train on with DPO, raising task success 38% over the base agent.',
				item: 'agentgym',
			},
		],
	},
	nyt: {
		short: 'Backend Engineering Intern',
		questions: ['Has he built CI/CD pipelines?', 'How has he cut latency?'],
		matches: [
			{
				asked: 'Experience working with CI/CD workflows, especially for automating quality checks and code deployment',
				did: 'At iA Financial Group he built CI/CD pipelines with Buildkite and Yarn, so changes were built, tested and shipped automatically.',
				item: 'ia-financial',
			},
			{
				asked: 'Experience or project work focused on web application performance optimization or latency reduction',
				did: 'At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Experience working with AI tools and agents like Claude Code',
				did: 'At Shopify he built with Claude Code and ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	olg: {
		short: 'Front End Developer Student',
		questions: ['What has he built in React?', 'Has he worked with designers and clients?'],
		matches: [
			{
				asked: 'JavaScript, CSS, HTML, Node.js, React/Vue.js, RESTful API',
				did: "At Shopify he built Shop App's photo search with React, TypeScript and Node.js, and shipped it on iOS, Android and the shop.com front page to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Sound interest in designing and developing user interfaces and Single Page Apps',
				did: 'He built Cherry Blossom, a React and TypeScript web app where an AI agent designs circuit boards from plain English, now with 2,000+ monthly users.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Gather business requirements from lab team.',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
		],
	},
	patreon: {
		short: 'Software Engineering Intern',
		questions: ['What did he ship at Shopify?', 'What has he built for creators?'],
		matches: [
			{
				asked: 'working closely with engineers, product managers, designers, and data scientists to bring your project to life',
				did: "He worked with PMs, designers and 10 experienced engineers to take Shop App's photo search from his hackathon win to 20M+ users on iOS and Android in 6 weeks.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Proficiency in one or more programming languages such as Python, Swift, Kotlin, or TypeScript.',
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Genuine passion for Patreon’s mission and supporting the creator economy.',
				did: 'He built NeuroVision, a web app for content creators that predicts how viewers respond to a short video and suggests what to change.',
				item: 'neurovision',
			},
		],
	},
	'pratt-whitney': {
		short: 'Business Intelligence Intern',
		questions: ['Has he built dashboards and reports?', 'What processes has he automated?'],
		matches: [
			{
				asked: 'Data visualization tools (e.g., Power BI, Tableau, or similar)',
				did: 'At Shopify he built 9 Grafana dashboards and 50+ alerts from 300+ telemetry signals, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Assist in improving digital workflows and automation processes.',
				did: 'At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.',
				item: 'ia-financial',
			},
			{
				asked: 'Ability to translate business requirements into technical solutions.',
				did: 'He built an app for immigration law firms that reads the official PDF forms and fills them, now used by 10+ firms with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
		],
	},
	'qualtrics-data': {
		short: 'Software Development Engineer I',
		questions: ['What LLM and agent features has he shipped?', 'Has he used Java?'],
		matches: [
			{
				asked: 'Build and ship features that leverage LLMs and agentic systems',
				did: "He built the agent harness for Cherry Blossom's AI agent with LangChain and CrewAI, with a research step using vector search and GraphRAG, for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'A track record of shipping features or projects',
				did: "He took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Writes clean, well-tested code and understands the importance of code reviews',
				did: 'At Scale AI he audited AI-written code in Python, JavaScript/React, Java and C++, flagging bugs, code quality, tests and Git issues.',
				item: 'scale-ai',
			},
		],
	},
	'qualtrics-xmd': {
		short: 'Software Engineer I',
		questions: ['Has he used Elasticsearch and Redis?', 'How does he ship and test code?'],
		matches: [
			{
				asked: 'Exposure to web infrastructure and distributed systems',
				did: "At Shopify he moved internal services from HTTP/1 to gRPC, cutting internal request latency 10x, and got a security feature merged into Redpanda's open-source C++ data-streaming code.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Familiarity or experience with modern developer tools, git, unit testing, and continuous deployment concepts',
				did: "He shipped Shop App's photo search in 6 weeks through Buildkite CI/CD and canary deployments, behind feature flags with an A/B test, rolling it out to millions of users step by step.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'review your own and AI-assisted work carefully',
				did: 'At Scale AI he audited AI-written code in Python, JavaScript/React, Java and C++, flagging bugs, code quality, tests and Git issues.',
				item: 'scale-ai',
			},
		],
	},
	revvity: {
		short: 'Full-stack AI Developer Intern',
		questions: ['What AI tools has he built for businesses?', 'How does he measure if an AI tool works?'],
		matches: [
			{
				asked: 'AI-powered features that can boost employee productivity',
				did: 'He built an AI app that fills immigration forms for law firms; 10+ firms use it, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Build relationships across various departments to understand their unique challenges and AI opportunities',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'evaluating and benchmarking AI performance against business KPIs',
				did: 'AgentGym scores every agent run; against the base agent, task success rose 38% on 24,000 traces and compute cost fell 98%.',
				item: 'agentgym',
			},
		],
	},
	rhoda: {
		short: 'Platform Software Engineer Intern',
		questions: ['Has he worked on networking or gRPC?', 'What hardware has he built software for?'],
		matches: [
			{
				asked: 'Familiarity with networking, IPC, or communication protocols',
				did: 'At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Work on telemetry and observability systems that give the team real-time visibility',
				did: 'At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Prior work on prototype or pre-production hardware',
				did: "He extended Cherry Blossom's board agent to simulate and check a circuit board before it is ordered, drawing on 15,000 past circuits.",
				item: 'cherry-hardware-agent',
			},
		],
	},
	salesforce: {
		short: 'AI Labs Intern',
		questions: ['What has he built with AI agents?', 'Has he worked directly with customers?'],
		matches: [
			{
				asked: 'experience using modern AI development tools to accelerate experimentation',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Portfolio evidence of building, deploying, or open-sourcing software or AI applications',
				did: 'Built Cherry Blossom, an AI agent that designs circuit boards from plain English, now live with 2,000+ monthly users and 10,000+ boards built.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Experience working across engineering, product, design, or customer-facing teams',
				did: 'Built AI tools end to end for 4 business clients, including an app that fills immigration forms for 10+ law firms, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
		],
	},
	sambanova: {
		short: 'New Grad ML Engineer',
		questions: ['How does AgentGym use DPO?', 'How does he evaluate AI agents?'],
		matches: [
			{
				asked: 'Familiarity with reinforcement learning or preference optimization (RLHF, DPO, GRPO, reward modeling)',
				did: "AgentGym turns an agent's useful failures into better and worse answer pairs and trains self-hosted models on them with DPO, raising task success 38% over the base agent across 24,000 traces.",
				item: 'agentgym',
			},
			{
				asked: 'Build and evaluate agentic systems: tool calling, multi-step planning, retrieval',
				did: 'He built an MCP server that lets AI agents search 500K+ building-code and permit nodes with GraphRAG and vector search.',
				item: 'linea',
			},
			{
				asked: 'quantify the trade-offs between model quality, latency, and resource efficiency',
				did: 'To search 55M+ images in under 3 seconds, the Shop App photo search team accepted a 5% drop in matching precision and split the image library by category and color with a first AI pass.',
				item: 'shopify-visual-search',
			},
		],
	},
	'samsung-agentic': {
		short: 'Agentic AI Intern',
		questions: ['What voice agents has he built?', 'How does AgentGym improve agents?'],
		matches: [
			{
				asked: 'Develop Intelligent systems that use the LLM backed agentic framework',
				did: "Built Hotel Jaro's front-desk voice AI agent with Whisper, ElevenLabs and Twilio; it has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'Set up processes to monitor and continually improve efficiency and performance of models',
				did: 'Built AgentGym, which logs every step of every agent run, scores each run and turns failures into training data, raising task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'Participate in new product concepts and create proof-of-concept prototypes',
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks, with help from 10 experienced engineers, and it reached 20M+ users on iOS and Android.",
				item: 'shopify-visual-search',
			},
		],
	},
	shopback: {
		short: 'Software Engineer Intern',
		questions: ['What has he built with AI agents?', 'How does he check AI-written code?'],
		matches: [
			{
				asked: 'You use coding agents to move fast, and you learn to review, test, and verify what they produce.',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues, and built 200+ coding tasks as AI training data.',
				item: 'scale-ai',
			},
			{
				asked: 'a boring task you automated end to end',
				did: 'He built an app that reads and fills Canadian and Quebec immigration forms for 10+ law firms: 10,000+ documents processed, about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'You write evals and tests so you can prove that your AI-powered work is good.',
				did: 'He built AgentGym, which scores every agent run; measured against the base agent across 24,000 traces, task success rose 38%.',
				item: 'agentgym',
			},
		],
	},
	solink: {
		short: 'Software Engineer Co-op',
		questions: ['What AI agents has he built?', 'Has he shipped React and TypeScript?'],
		matches: [
			{
				asked: 'You have proficiency in TypeScript, or similar languages (TypeScript preferred)',
				did: "He wrote Cherry Blossom's backend logic in TypeScript on Convex and built its AI agent's harness, for 2,000+ monthly users and 10,000+ boards built.",
				item: 'cherry-blossom',
			},
			{
				asked: 'collaborating with cross-functional teams, including product managers, to translate requirements into technical solutions',
				did: 'At Shopify he worked with PMs, designers and 10 experienced engineers and wrote the design docs, taking photo search from his hackathon win to 20M+ users in 6 weeks.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'You have experience in high-velocity startup or AI-first environments',
				did: "He built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, about 80% of them with no staff involved.",
				item: 'hotel-jaro-voice',
			},
		],
	},
	'stripe-ml': {
		short: 'Machine Learning Engineer Intern',
		questions: ['What ML models has he trained?', 'How did he measure AgentGym?'],
		matches: [
			{
				asked: 'Develop and deploy large-scale machine learning systems',
				did: "He took Shop App's photo search to 20M+ users, matching each photo across 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Engage in the end-to-end process of designing, training, improving, and launching machine learning models',
				did: 'AgentGym logs every agent run, turns useful failures into training pairs and trains self-hosted models on them with DPO, raising task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'libraries such as Pandas, NumPy, and Scikit-learn',
				did: 'He built the Valorant Spike Predictor in Python with XGBoost, scikit-learn, pandas and NumPy, training one model per map and tuning them with Optuna on log-loss.',
				item: 'valorant-spike-predictor',
			},
		],
	},
	'tesla-apps': {
		short: 'Fullstack Engineer Intern',
		questions: ['What infrastructure has he worked on?', 'What internal tools has he built?'],
		matches: [
			{
				asked: 'Experience with building and/or maintaining infrastructure and services',
				did: "He moved Shopify's internal services from HTTP/1 to gRPC, cutting internal request latency 10x, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'designs and implements a diverse set of services and tools that power our internal software and processes',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python/C# pipeline, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
			{
				asked: 'Excellent grasp of fundamental computer science concepts and ability to write well-organized code',
				did: 'He built FlightO, a C++17 program that uses Held-Karp dynamic programming to find the cheapest multi-city trip, planning 8 cities over 90 days in about 20 ms.',
				item: 'flighto',
			},
		],
	},
	'tesla-backend-infra': {
		short: 'Backend Engineer Intern',
		questions: ['Has he used gRPC?', 'What back-end work has he done at scale?'],
		matches: [
			{
				asked: 'Experience with REST/gRPC APIs, messaging queues, or distributed systems',
				did: "He moved Shopify's internal services from HTTP/1 to gRPC, cutting internal request latency 10x, and shipped a security feature into Redpanda's open-source C++ data-streaming code.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Exposure to testing, observability, or performance tuning',
				did: 'At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, and helped get photo search over 55M+ images under 3 seconds.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Solid grasp of CS fundamentals (data structures, algorithms, complexity)',
				did: 'He built FlightO, a C++17 program that uses Held-Karp dynamic programming to find the cheapest multi-city trip, planning 8 cities over 90 days in about 20 ms.',
				item: 'flighto',
			},
		],
	},
	'tesla-fleetnet': {
		short: 'Fullstack Engineer Intern',
		questions: ['What has he shipped with React and Rails?', 'Has he moved systems to faster designs?'],
		matches: [
			{
				asked: 'Experience with Rails, React, Ruby or Webpack',
				did: "He took Shop App's photo search to 20M+ users on React, Ruby on Rails and GraphQL, releasing it behind feature flags with an A/B test.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Migrate systems to designs with improved maintainability and performance',
				did: "He moved Shopify's internal services from HTTP/1 to gRPC, which cut internal request latency 10x.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Experience with gathering and building requirements from multiple stakeholders',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
		],
	},
	'tesla-ml-factory': {
		short: 'ML Engineer Intern',
		questions: ['How does his image search work?', 'Has he trained models himself?'],
		matches: [
			{
				asked: 'large batches of images for machine vision projects',
				did: 'At Shopify he built the image-matching engine that searches 55M+ images in under 3 seconds, after the team split the image library by category and color with a first AI pass.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'model training, iteration, and retraining, as well as model accuracy improvement',
				did: "He built AgentGym, which turns AI agents' failed runs into training pairs and trains models on them with DPO, raising task success 38% over the base agent across 24,000 traces.",
				item: 'agentgym',
			},
			{
				asked: 'They utilize natural language processing to do question answering',
				did: "He built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: 'architecture-rag-agent',
			},
		],
	},
	'tesla-si-tooling': {
		short: 'Fullstack Engineer Intern',
		questions: ['What web tools has he built in React?', 'Has he built tooling for machine learning work?'],
		matches: [
			{
				asked: 'Experience building modern web applications using React',
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Build metrics and monitor performance + reliability of our systems',
				did: 'At Shopify he wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts across 10 Shop App products, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Work with controls, planning, and machine learning engineers to build tooling tailored to their workflows',
				did: 'He built AgentGym, a tool that logs every step of every AI agent run, scores each run and turns failures into training data, raising task success 38% over the base agent.',
				item: 'agentgym',
			},
		],
	},
	tesla: {
		short: 'Software Engineering Intern',
		questions: ['What web apps has he shipped end to end?', 'How does he work with the people who use his tools?'],
		matches: [
			{
				asked: 'scope, design, build, and deliver with the people who will use it',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Monitor what you launch and iterate rapidly',
				did: "He shipped Shop App's photo search behind feature flags with an A/B test, rolling it out step by step, with 50+ alerts and 9 Grafana dashboards built from 300+ telemetry signals.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience with JavaScript/TypeScript and a frontend framework such as React/Vue/Svelte',
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
		],
	},
	'tiktok-fullstack': {
		short: 'Fullstack Engineer Intern',
		questions: ['What did he ship at Shopify?', 'How does he use AI coding tools?'],
		matches: [
			{
				asked: 'Contribute to both frontend and backend development',
				did: "He took Shop App's photo search to 20M+ users on iOS and Android, working across SwiftUI and React clients and a Rails, GraphQL and Postgres back end.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Learn and apply AI-assisted development practices',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'AI-enabled product features, workflow automation',
				did: 'He built an AI workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
		],
	},
	'tiktok-visual-search': {
		short: 'ML Engineer Intern',
		questions: ['How did he make photo search fast?', 'Has he trained ML models himself?'],
		matches: [
			{
				asked: 'Experience with search, recommendation, machine learning, information retrieval',
				did: "He built the matching engine behind Shop App's photo search: image embeddings and vector search over 55M+ images in under 3 seconds, for 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Work with large-scale data, logs, metrics, or experiments',
				did: 'He launched photo search behind feature flags with an A/B test, and built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience using data to investigate product, user, or system problems',
				did: 'He built AgentGym, which logs and scores every agent run and trains on the failures, raising task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
		],
	},
	tmobile: {
		short: 'Software Engineering Intern',
		questions: ['Has he built frontend and backend features?', 'What did he ship at Shopify?'],
		matches: [
			{
				asked: 'Build, test, and maintain features across frontend applications and backend services',
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Investigate issues and identify improvements that raise software quality and reliability',
				did: 'At Shopify he diagnosed and fixed a Google Cloud firewall misconfiguration affecting 75+ resources, and cut internal request latency 10x by moving services to gRPC.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Clear communication, a collaborative mindset, and the initiative to take ownership',
				did: "He and another intern worked with PMs, designers and 10 experienced engineers, taking Shop App's photo search from his hackathon win to 20M+ users in 6 weeks.",
				item: 'shopify-visual-search',
			},
		],
	},
	toshiba: {
		short: 'AI Software Engineering Intern',
		questions: ['How does he use AI coding tools?', 'What AI features has he shipped?'],
		matches: [
			{
				asked: 'Use AI coding assistants such as Claude or Codex as a core part of your daily workflow',
				did: "He used Claude Code while building Shop App's photo search and ran a team of AI agents that tested approaches overnight, hitting the under-3-second target in 1 week instead of 3.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'natural-language search, smart form validation, intelligent data entry, and automated data extraction',
				did: 'He wrote the AI step that explains every field of the official immigration forms and auto-fills them; 10+ law firms use the app, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Understanding of large language models (LLMs), including how they work, prompt engineering',
				did: 'At Scale AI he built 200+ coding tasks as AI training data, writing problems and ranking model answers, and reviewed AI-written code in 4 languages.',
				item: 'scale-ai',
			},
		],
	},
	tribalscale: {
		short: 'Software Engineer Co-op',
		questions: ['What has he built for clients?', 'What voice agents has he built?'],
		matches: [
			{
				asked: 'Work on real client projects across a variety of industries',
				did: 'He built AI tools end to end for 4 business clients, from immigration law firms to an architecture firm and Hotel Jaro.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Design and build agentic workflows where AI systems',
				did: "He built the harness for Sakura, Cherry Blossom's AI agent, with LangChain and CrewAI, plus a research step that searches embeddings in Pinecone; Cherry Blossom has 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Collaborate with engineers through pair programming and AI-assisted development',
				did: 'At Shopify he used Claude Code and ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	trimble: {
		short: 'AI Developer Intern',
		questions: ['What AI automations has he built for businesses?', 'Has he built RAG over building codes?'],
		matches: [
			{
				asked: 'evaluate intelligent prototypes, agentic workflows, and automated pipelines',
				did: 'He built an app that reads official immigration PDF forms, has an AI model explain every field, and fills them; 10+ law firms use it, saving about 8 hours per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'turn complex workflow requirements into functional AI-driven automations',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office, and built it to answer from tens of thousands of rules in under 1 second.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Conduct rapid prototyping and sandbox testing to evaluate model performance, test technical hypotheses',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	unity: {
		short: 'New Grad Software Developer',
		questions: ['What C++ work has he done?', 'What has he built that people use?'],
		matches: [
			{
				asked: 'a contribution to an open source project',
				did: "He got a security-feature PR merged into Redpanda's open-source C++ code, which unblocked Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'a university project you took further than the assignment required',
				did: 'FlightO began as a university C++ project that planned bus trips across Quebec City; he rebuilt it as a C++17 flight finder that plans 8 cities over a 90-day window in about 20 ms.',
				item: 'flighto',
			},
			{
				asked: 'how they think when they do not know the answer',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, which hit the under-3-second target in 1 week instead of the expected 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	verizon: {
		short: 'GenAI Systems Engineer',
		questions: ['What voice agents has he built?', 'Has he built multi-agent systems?'],
		matches: [
			{
				asked: 'Exposure to voice recognition',
				did: "Built Hotel Jaro's front-desk voice AI agent: Twilio connects the call, Whisper turns the guest's speech into text, and it has handled 1,000+ calls, 80% with no staff.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'building multi-agent AI systems with LangChain',
				did: "Built the agent harness for Cherry Blossom's AI agent on LangChain and CrewAI, with GraphRAG and vector search over Pinecone; 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Hands-on experience with Graph Databases (Neo4j)',
				did: "Built Linea's MCP server, which combines GraphRAG and vector search over 500K+ building-code and permit nodes, and checks plans against a Neo4j graph of code clauses.",
				item: 'linea',
			},
		],
	},
	verkada: {
		short: 'Backend Software Engineer',
		questions: ['Has he built low-latency services?', 'What computer vision work has he shipped?'],
		matches: [
			{
				asked: 'Define and improve low-latency, high-throughput, high-reliability microservice architectures',
				did: 'At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Design and develop features incorporating cutting edge computer vision',
				did: "He built the image-matching engine behind Shop App's photo search, which finds similar products across 55M+ images in under 3 seconds with image embeddings and vector search.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Design clean APIs and implement them using Python and/or Go',
				did: 'He wrote Python services with FastAPI and asyncio for a form workflow used by 10+ immigration law firms, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
		],
	},
	vsp: {
		short: 'Agentic AI and ML Intern',
		questions: ['Has he built RAG or agents?', 'What ML models has he trained?'],
		matches: [
			{
				asked: 'Develop, test, and optimize AI agents, prompts, workflows',
				did: 'Built AgentGym, which logs every step of every agent run, scores each run and turns failures into training data, raising task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'Build, train, and evaluate ML models for tasks such as classification',
				did: 'Built Valorant Spike Predictor: one XGBoost model per map, tuned with Optuna and scored with accuracy and log-loss against a most-common-site baseline.',
				item: 'valorant-spike-predictor',
			},
			{
				asked: 'Collaborate with cross-functional stakeholders to design and deliver AI and machine learning solutions that address business needs',
				did: 'Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and built it to answer in under 1 second with RAG over tens of thousands of rules.',
				item: 'architecture-rag-agent',
			},
		],
	},
	zebra: {
		short: 'Software/AI Engineer Intern',
		questions: ['Has he built Android apps with the camera?', 'Has he built AI agents that read documents?'],
		matches: [
			{
				asked: 'integrating RFID, Vision AI, Barcode Scanner, and Camera into Android applications',
				did: "He shipped Shop App's photo search on iOS and Android, where a shopper snaps a photo and sees similar products, to 20M+ Shop App users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'LLM-powered agents to automate workflow parsing, extract system insights from unstructured data',
				did: 'He built an app that reads official immigration PDF forms, has an AI model explain every field, and fills them; 10+ law firms use it, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'data logging pipelines to compile structured datasets for machine learning training',
				did: 'He built AgentGym, whose proxy logs every step of every agent run and turns useful failures into training pairs, raising task success 38% across 24,000 traces.',
				item: 'agentgym',
			},
		],
	},
	zus: {
		short: 'Platform Engineering Co-op',
		questions: ['What data systems has he worked on?', 'Has he handled sensitive data?'],
		matches: [
			{
				asked: 'a strong desire to ensure that patient data is secure and used appropriately',
				did: 'At iA Financial Group he found a critical privacy flaw in a database review and helped fix it, protecting the data of 10,000+ clients.',
				item: 'ia-financial',
			},
			{
				asked: 'curious about both high and low-level technical details of data stores and pipelines',
				did: "He shipped a security feature into Redpanda's open-source C++ code, a data-streaming tool, which unblocked Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'improve the usability, scalability, and performance of the platform',
				did: 'At Shopify he built search that finds the closest match for a photo across 55M+ images in under 3 seconds, for 20M+ Shop App users.',
				item: 'shopify-visual-search',
			},
		],
	},
	alarm: {
		short: 'Software Rotation Associate',
		questions: ['Has he built anything that touches hardware?', 'Has he worked directly with customers?'],
		matches: [
			{
				asked: 'Experience or coursework in machine learning, computer vision, or AI-adjacent domains',
				did: "He took Shop App's photo search from his hackathon win to 20M+ users, searching 55M+ images in under 3 seconds with image embeddings and vector search.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Genuine curiosity about AI, IoT, and the intersection of software and hardware',
				did: 'He built Cherry Blossom, an AI agent that designs circuit boards from plain English and flags mistakes before manufacturing; it has 2,000+ monthly users.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Experience working on or directly adjacent to customer-facing features, products, or support',
				did: "He built a voice AI agent that answers guest calls at Hotel Jaro's front desk: 1,000+ calls handled, 80% of them with no staff involved.",
				item: 'hotel-jaro-voice',
			},
		],
	},
	'amat-tpm': {
		short: 'Program Management Intern',
		questions: ['Has he built dashboards for key metrics?', 'What has he automated?'],
		matches: [
			{
				asked: 'dashboards and automated reports to monitor key metrics',
				did: 'Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'identify opportunities for process improvement, automation and data driven optimization',
				did: 'At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.',
				item: 'ia-financial',
			},
			{
				asked: 'Quick learner and able to solve problems creatively and analytically.',
				did: 'Built Cherry Blossom, an AI agent that designs circuit boards from plain English for 2,000+ monthly users, and 94% of its boards work on the first manufacturing run.',
				item: 'cherry-blossom',
			},
		],
	},
	amfam: {
		short: 'GenAI and ML Intern',
		questions: ['What AI has he built for real clients?', 'Has he worked with financial data?'],
		matches: [
			{
				asked: 'Build and develop ML applications to address business problems.',
				did: "He built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'Demonstrated experience providing customer-driven solutions, support, or service.',
				did: 'He built an AI workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Assist with data cleaning, preparation, and analysis.',
				did: 'The Used-Car Deal Finder compares each car with similar local listings to find its usual price and flags the ones 15% or more under it, and it has 2,000+ users.',
				item: 'used-car-deal-finder',
			},
		],
	},
	'asml-bsai': {
		short: 'Business Systems AI Intern',
		questions: ['What workflows has he automated with AI?', 'Has he taught teams to use AI tools?'],
		matches: [
			{
				asked: 'Identify and map high-value, repetitive workflows that are candidates for agentic automation',
				did: 'He built an AI workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Engage stakeholders to identify knowledge gaps and pain points for AI adoption',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Ability to document and communicate complex concepts to audiences without expertise in the subject.',
				did: 'As an Intel and Adobe ambassador he taught 1,500+ students AI tools in hands-on workshops at 10+ universities and hackathons.',
				item: 'intel-ambassador',
			},
		],
	},
	'asml-euv': {
		short: 'Machine Learning Intern',
		questions: ['What image analysis has he done?', 'How does he check that a metric holds up?'],
		matches: [
			{
				asked: 'Familiar with ML/AI-based image analysis methods.',
				did: "He built the image-matching engine behind Shop App's photo search, where image embeddings and vector search find similar products across 55M+ images in under 3 seconds.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Knowledge or experience using Python for data analysis.',
				did: 'He built the Valorant Spike Predictor in Python with pandas and XGBoost, turning every round into a row and scoring one model per map against a most-common-site baseline.',
				item: 'valorant-spike-predictor',
			},
			{
				asked: 'Ability to analyze technical data and communicate findings and recommendations.',
				did: 'NeuroVision turns a video into 20,000+ neural response signals per second, maps them into heatmaps and writes a plain-English report with suggested fixes.',
				item: 'neurovision',
			},
		],
	},
	blackhawk: {
		short: 'Associate Product Manager',
		questions: ['How has he automated manual work?', 'Has he written product requirements?'],
		matches: [
			{
				asked: 'Explore and leverage AI technologies, workflow automation, and self-service capabilities to reduce manual effort',
				did: 'He built an app that reads and fills Canadian and Quebec immigration forms for law firms; 10+ firms use it, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Work with cross-functional teams to define product requirements',
				did: 'At Shopify he worked with PMs, designers and 10 experienced engineers, wrote the design docs at the start, and shipped photo search in 6 weeks behind feature flags with an A/B test.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Analyze complex business workflows and identify opportunities to simplify onboarding, improve operational efficiency',
				did: 'At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.',
				item: 'ia-financial',
			},
		],
	},
	bmo: {
		short: 'Software Developer Co-op',
		questions: ['What has he shipped at Shopify?', 'Has he worked at a financial company?'],
		matches: [
			{
				asked: 'Translates user needs into technical specifications',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Ensures that code/configurations adhere to the security, logging, error handling, and performance standards',
				did: "On Shopify's Infrastructure Security team he cut internal request latency 10x by moving services to gRPC and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Performs preventative and corrective maintenance, troubleshooting and fault rectification',
				did: 'At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
		],
	},
	'boston-sci': {
		short: 'Software Engineering Co-op',
		questions: ['Has he built software for physical products?', 'What C++ work has he done?'],
		matches: [
			{
				asked: 'Experience using at least one programming language, such as C, C++, C# or Python, in a professional setting',
				did: "At Shopify he got a security-feature PR merged into Redpanda's open-source C++ code, which unblocked Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'software development tools, such as Claude Code, Codex and GitHub Copilot',
				did: "He used Claude Code while building Shop App's photo search and ran a team of AI agents that tested approaches overnight, hitting the under-3-second target in 1 week instead of 3.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Contribute to the development of new product concepts, software designs and processes',
				did: 'He built Cherry Blossom, where an AI agent designs circuit boards from plain English and every AI edit is checked before manufacturing; 94% of the boards work on the first manufacturing run.',
				item: 'cherry-blossom',
			},
		],
	},
	candid: {
		short: 'Deployment New Grad',
		questions: ['Has he worked directly with customers?', 'What workflows has he automated with AI?'],
		matches: [
			{
				asked: 'iterating on prompts for agent phone calls to navigate payer IVRs',
				did: "He built Hotel Jaro's front-desk voice agent with Whisper, ElevenLabs and Twilio; it has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'Lead end-to-end implementations for new customers',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'your instinct is to fix the system, not work around it',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
		],
	},
	ciena: {
		short: 'Software Developer Co-op',
		questions: ['Has he built data pipelines at work?', 'How strong is he in statistics?'],
		matches: [
			{
				asked: 'Develop pipelines for data transformation and presentation.',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline over SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
			{
				asked: 'Skills in statistics.',
				did: 'He was a teaching assistant at Laval in Probability & Statistics, helping 500+ students and grading 1,000+ assignments.',
				item: 'laval-ta',
			},
			{
				asked: 'Collaborate closely with validation engineers to understand needs and define optimum solutions.',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
		],
	},
	cisco: {
		short: 'Full Stack Software Engineer',
		questions: ['What observability has he built?', 'What has he shipped with React?'],
		matches: [
			{
				asked: 'Application Performance Monitoring (APM), distributed tracing, cloud telemetry, or metrics platforms',
				did: 'At Shopify he wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts across 10 Shop App products, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Hands-on experience building interactive web applications and user interfaces using React',
				did: "He wrote the TypeScript backend on Convex for Cherry Blossom's React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Demonstrated experience developing backend services and applications using Java (or Python / Go)',
				did: 'He rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.',
				item: 'used-car-deal-finder',
			},
		],
	},
	'constellation-fullstack': {
		short: 'Full Stack Intern',
		questions: ['What has he built with React?', 'What hackathons has he won?'],
		matches: [
			{
				asked: 'Have you participated in a hackathon?',
				did: "His Shopify hackathon prototype became Shop App's photo search, which he built with PMs, designers and 10 experienced engineers and shipped to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Develop new features for our web using React',
				did: 'He built Cherry Blossom, a React and TypeScript web app where an AI agent designs circuit boards from plain English, used by 2,000+ people a month.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Create or update JavaScript and Python APIs',
				did: 'He wrote the form-reading and filling code for an immigration law-firm workflow, with FastAPI and asyncio for the services; 10+ law firms use it, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
		],
	},
	constellation: {
		short: 'AI and Automation Intern',
		questions: ['How has he taught people to use AI tools?', 'How does he test whether an AI tool works?'],
		matches: [
			{
				asked: 'Help develop and refine enablement materials such as quick-start guides, FAQs, office-hours content',
				did: 'He taught 1,500+ students AI tools in hands-on workshops at 10+ universities and hackathons, across his Intel and Adobe ambassador roles.',
				item: 'intel-ambassador',
			},
			{
				asked: 'Contribute to lightweight testing of AI solutions and workflows',
				did: 'At Scale AI he wrote coding problems, ranked the answers AI models gave, and reviewed AI-written code in 4 languages for bugs and test gaps.',
				item: 'scale-ai',
			},
			{
				asked: 'simple time-saved or quality proxy measures',
				did: 'He built a document workflow for immigration law firms that 10+ firms use, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
		],
	},
	datavisor: {
		short: 'Software Engineer Intern',
		questions: ['Has he worked with streaming systems like Kafka?', 'How does he design for scale?'],
		matches: [
			{
				asked: 'Experience with messaging systems (Kafka or similar).',
				did: "His security-feature PR was merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Basic system design skills (scalability, reliability, performance).',
				did: "He took Shop App's photo search to 20M+ users, searching 55M+ images in under 3 seconds, with 50+ alerts and 9 Grafana dashboards watching it.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Strong CS fundamentals (data structures, algorithms, OS, networking).',
				did: 'He built FlightO in C++17, an exact Held-Karp dynamic-programming search that plans 8 cities over a 90-day window in about 20 ms and 9 MB.',
				item: 'flighto',
			},
		],
	},
	dimensional: {
		short: 'Software Engineer Intern',
		questions: ['What infrastructure work has he done?', 'Has he worked in financial services?'],
		matches: [
			{
				asked: 'Experience writing automated tests and using version control.',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
			{
				asked: 'Familiarity with one or more of the following areas: DevOps, database platforms, server infrastructure, or cybersecurity.',
				did: "On Shopify's Infrastructure Security team he cut internal request latency 10x by moving services to gRPC and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Experience writing applications in one or more programing languages.',
				did: 'At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.',
				item: 'ia-financial',
			},
		],
	},
	empower: {
		short: 'Full Stack Software Engineer',
		questions: ['Has he used React and TypeScript in production?', 'How does he check AI-written code?'],
		matches: [
			{
				asked: 'using approved AI-assisted coding and testing tools with human review',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues, and built 200+ coding tasks as AI training data.',
				item: 'scale-ai',
			},
			{
				asked: 'Foundational knowledge of full stack development, API design, and microservices',
				did: "He took Shop App's photo search from his hackathon win to 20M+ users, with React and TypeScript on the front end and Ruby on Rails, GraphQL and Node.js on the back end.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'follow company requirements for data protection and responsible AI use',
				did: 'At iA Financial Group he found a critical privacy flaw in a database review and helped fix it, protecting the data of 10,000+ clients.',
				item: 'ia-financial',
			},
		],
	},
	endeavor: {
		short: 'Forward Deployed Engineer',
		questions: ['What has he built for clients?', 'How does he work with customers on site?'],
		matches: [
			{
				asked: 'work side by side with our customers, rapidly understanding their toughest issues',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'own the end-to-end execution and implementation of high-stakes projects',
				did: 'He built an AI workflow end to end that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'built inside their own stack, in production in weeks',
				did: "He took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: 'shopify-visual-search',
			},
		],
	},
	enfos: {
		short: 'Software Engineer Intern',
		questions: ['Has he built AI that reads documents?', 'Has he worked with financial data?'],
		matches: [
			{
				asked: 'projects involving document intelligence, natural-language interfaces, automation',
				did: 'He built an app that reads official immigration PDF forms, uses AI to explain every field and fills them; 10+ law firms use it, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Interest in using AI-assisted development tools effectively as part of the software development process',
				did: "While building Shop App's photo search he ran a team of AI agents that tested approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of the expected 3.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'processing, validating, transforming, and presenting complex environmental, financial, and transactional data',
				did: 'At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline working with SQL and MongoDB data.',
				item: 'ia-financial',
			},
		],
	},
	'engramme-fullstack': {
		short: 'Full-Stack Co-op',
		questions: ['What has he built in React and TypeScript?', 'Has he shipped AI features to users?'],
		matches: [
			{
				asked: 'Proficiency in React, TypeScript, and modern JavaScript (ES6+)',
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Integrate with AI/ML services and handle complex data visualization',
				did: 'At Shopify he built the image-matching engine and the AI query step for photo search, and wired 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Strong understanding of database design and SQL',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline over SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
		],
	},
	'engramme-ml': {
		short: 'Machine Learning Co-op',
		questions: ['How does AgentGym measure agents?', 'Has he built retrieval or vector search?'],
		matches: [
			{
				asked: 'Background in eval pipelines, model testing, or benchmarking.',
				did: 'He built AgentGym, which logs every step of every agent run, scores each run, and raised task success 38% over the base agent, measured on 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'Understanding of LLMs, embeddings, or retrieval systems.',
				did: 'At Shopify he built photo search with image embeddings and vector search across 55M+ images in under 3 seconds, plus a self-hosted LLM writing 7 search queries per photo.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Analyze model behavior, surface failure modes, and define quality metrics.',
				did: 'At Scale AI he built 200+ coding tasks as AI training data, ranking model answers, and reviewed AI-written code in 4 languages for bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
		],
	},
	equitable: {
		short: 'Product Management Intern',
		questions: ['Has he run an A/B test?', 'How does he gather customer insights?'],
		matches: [
			{
				asked: 'Analyze product metrics, funnels and experiment (A/B test) results',
				did: "Shipped Shop App's photo search behind feature flags with an A/B test, rolling it out to millions of users step by step while watching for problems.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Gather and synthesize customer insights from feedback, app reviews, support contacts and user research',
				did: 'Scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Partner with customer-facing teams (e.g., Customer Service)',
				did: "Built a voice AI agent for Hotel Jaro's front desk that handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: 'hotel-jaro-voice',
			},
		],
	},
	'extra-space': {
		short: 'Associate Software Engineer',
		questions: ['Has he written C# and SQL at work?', 'Has he trained people on a tool he built?'],
		matches: [
			{
				asked: 'Proficiency in at least two of the following: C#, VB.NET, ASP.NET, Salesforce APEX, PHP, T-SQL',
				did: 'At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline working with SQL data.',
				item: 'ia-financial',
			},
			{
				asked: 'Ability to present technical concepts clearly to non-technical audiences',
				did: 'He taught 1,500+ students AI tools in hands-on workshops at 10+ universities and hackathons, across his Intel and Adobe ambassador roles.',
				item: 'intel-ambassador',
			},
			{
				asked: 'partners with business teams to understand requirements and deliver technology',
				did: 'He built a document workflow for immigration law firms end to end: 10+ firms use it, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
		],
	},
	firework: {
		short: 'Data Engineer Intern',
		questions: ['What data pipelines has he built?', 'Has he worked with video or commerce data?'],
		matches: [
			{
				asked: 'Write and optimize SQL queries and Python scripts to support data processing, reporting, and analysis',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline over SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
			{
				asked: 'Help build and maintain data tools and dashboards that provide actionable insights',
				did: 'At Shopify he wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts across 10 Shop App products, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Support the development of ETL/ELT processes to collect, transform, and organize data from various sources',
				did: 'He built the Used-Car Deal Finder, which prices each listing against similar local listings and flags cars 15% or more under market; it has 2,000+ users.',
				item: 'used-car-deal-finder',
			},
		],
	},
	'first-citizens': {
		short: 'Applied AI Intern',
		questions: ['How does he know an AI model works?', 'Has he built retrieval over documents?'],
		matches: [
			{
				asked: 'Help create evaluation datasets and run evaluations',
				did: 'At Scale AI he built 200+ coding tasks as AI training data, writing coding problems and ranking the answers AI models gave to them.',
				item: 'scale-ai',
			},
			{
				asked: 'Some exposure to model evaluation and test design',
				did: 'He measured AgentGym against the base agent without its learning loop: task success rose 38% on computer-use and repeated tasks, measured on 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'Genuine interest in both conventional machine learning and generative AI',
				did: 'He trained one XGBoost model per map to predict where Valorant attackers plant, scored with accuracy and log-loss against a most-common-site baseline.',
				item: 'valorant-spike-predictor',
			},
		],
	},
	gaig: {
		short: 'DevOps Developer Intern',
		questions: ['How does he use AI to ship faster?', 'Has he worked in large codebases?'],
		matches: [
			{
				asked: 'Utilize AI to improve software quality, performance and delivery time',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of the expected 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Ability to dive into a large polyglot codebase and contribute as you learn.',
				did: "He got a security-feature PR merged into Redpanda's open-source C++ code, which unblocked Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'developer experience, code quality and technical debt',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, Python, JavaScript/React, Java and C++, catching bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
		],
	},
	'global-relay': {
		short: 'Java Developer Co-op',
		questions: ['Has he worked with Java?', 'How does he compare design options?'],
		matches: [
			{
				asked: 'Course work or work experience with Java',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, including Java, catching bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
			{
				asked: 'research different implementation options',
				did: "For Shop App's photo search he wrote the design docs, then ran a team of AI agents that tested approaches overnight, hitting the under-3-second target in 1 week instead of 3.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Continuous integration systems',
				did: 'At iA Financial Group he built CI/CD pipelines with Buildkite and Yarn, so changes were built, tested and shipped automatically.',
				item: 'ia-financial',
			},
		],
	},
	'gm-labeling': {
		short: 'Software Systems Engineer',
		questions: ['How has he worked with AI training data?', 'How does he use AI tools when he codes?'],
		matches: [
			{
				asked: 'create reliable training data at scale',
				did: 'At Scale AI he built 200+ coding tasks as AI training data, writing coding problems and ranking the answers AI models gave to them.',
				item: 'scale-ai',
			},
			{
				asked: 'Collaborate with ML engineers to design and integrate ML',
				did: "He built AgentGym, where a hindsight step turns agents' failed runs into better and worse answers and self-hosted models train on those pairs with DPO, raising task success 38% over the base agent across 24,000 traces.",
				item: 'agentgym',
			},
			{
				asked: 'Hands-on experience leveraging AI tools',
				did: "He used Claude Code while building Shop App's photo search and ran a team of AI agents that tested approaches overnight, hitting the under-3-second target in 1 week instead of 3.",
				item: 'shopify-visual-search',
			},
		],
	},
	'greatamerica-platform': {
		short: 'Platform Engineering Intern',
		questions: ['What infrastructure has he worked on?', 'Has he written SQL at work?'],
		matches: [
			{
				asked: 'Write SQL queries and assist in optimizing database interactions in support of platform data and reporting needs.',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline working with SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
			{
				asked: 'Assist with automation and CI/CD pipeline exposure (Azure DevOps, GitHub) and help troubleshoot and resolve platform issues.',
				did: 'At Shopify he fixed a firewall misconfiguration affecting 75+ Google Cloud resources and wrote Terraform to manage infrastructure as code.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Document technical processes, configuration standards',
				did: 'At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
		],
	},
	'greatamerica-swe': {
		short: 'Software Engineer Intern',
		questions: ['Has he used C# and SQL at work?', 'What did he ship at Shopify?'],
		matches: [
			{
				asked: 'asp.NET, SQL',
				did: 'At iA Financial Group he built an automated payroll pipeline in Python and C# working with SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
			{
				asked: 'Familiarity with software development lifecycle fundamentals',
				did: "He took Shop App's photo search from design docs to launch in 6 weeks, rolled out behind feature flags and an A/B test to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'passion for software/application development and a working knowledge of development fundamentals',
				did: "He wrote Cherry Blossom's TypeScript backend on Convex; its AI agent designs circuit boards from plain English for 2,000+ monthly users, with 10,000+ boards built.",
				item: 'cherry-blossom',
			},
		],
	},
	guidewire: {
		short: 'Software Engineer',
		questions: ['What data pipelines has he built?', 'What did he do at iA Financial Group?'],
		matches: [
			{
				asked: 'Demonstrated ability to embrace AI and apply it to your current role',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience with Big Data and distributed systems',
				did: "He shipped a security feature into Redpanda's open-source C++ code, a data-streaming tool, which unblocked Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Experience in the insurance or SaaS industry',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline over SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
		],
	},
	hearst: {
		short: 'Editorial AI Intern',
		questions: ['What AI prototypes has he built?', 'How does he test and evaluate AI output?'],
		matches: [
			{
				asked: 'Experience with AI tooling and a proven track record of building prototypes with AI.',
				did: 'At Shopify he ran a team of AI agents that tested photo-search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Familiarity with prompt design, evaluation workflows or AI product prototyping.',
				did: 'At Scale AI he built 200+ coding tasks as AI training data, writing problems and ranking model answers.',
				item: 'scale-ai',
			},
			{
				asked: 'Contribute to internal tooling that makes our workflows and development processes more repeatable and scalable.',
				did: 'He built a workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
		],
	},
	highmark: {
		short: 'AI Platforms Intern',
		questions: ['Has he built RAG or agent backends?', 'Has he shipped Python services with FastAPI?'],
		matches: [
			{
				asked: 'Experience with backend frameworks such as FastAPI, Flask, Django',
				did: 'He wrote the form-reading and filling services of an immigration-forms app with FastAPI and asyncio; 10+ law firms use it, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'building backend capabilities for RAG and AI agent solutions',
				did: 'He built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect in under 1 second, with the retrieval layer written in Rust.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'improving system performance and observability',
				did: 'At Shopify he wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts for photo search, which matches 55M+ images in under 3 seconds.',
				item: 'shopify-visual-search',
			},
		],
	},
	indeed: {
		short: 'Machine Learning Engineer Intern',
		questions: ['What models has he fine-tuned?', 'How does he evaluate a model?'],
		matches: [
			{
				asked: 'Significant domain knowledge with training, fine-tuning, and evaluating machine learning models.',
				did: "AgentGym trains self-hosted models with DPO on pairs built from the agents' own failed runs, raising task success 38% over the base agent across 24,000 traces.",
				item: 'agentgym',
			},
			{
				asked: 'Develop a variety of models from prototype to production.',
				did: "He took Shop App's photo search from his hackathon win to 20M+ users, shipping it behind feature flags with an A/B test.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'practical experience working on ML/LLM/Deep Learning models (e.g., Torch, Tensorflow, Huggingface, XGBoost).',
				did: 'For the Valorant Spike Predictor he trained one XGBoost model per map and tuned them with Optuna on log-loss against a most-common-site baseline.',
				item: 'valorant-spike-predictor',
			},
		],
	},
	'intel-compiler': {
		short: 'Compiler Engineer',
		questions: ['What C++ has he written?', 'What did he do as Intel oneAPI ambassador?'],
		matches: [
			{
				asked: 'C/C++, SYCL, CUDA, DSLs programming, object-oriented design principles, and complex data structures',
				did: 'He built FlightO in C++17, an exact Held-Karp dynamic program over cities and days that plans 8 cities over a 90-day window in about 20 ms and 9 MB.',
				item: 'flighto',
			},
			{
				asked: 'Collaborate with internal engineering teams and open-source communities',
				did: "He shipped a security feature into Redpanda's open-source C++ code, which unblocked Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Knowledge of performance analysis, optimization, and debugging techniques',
				did: 'At Shopify his team accepted a 5% drop in matching precision and split the image library by category and color to search 55M+ images in under 3 seconds.',
				item: 'shopify-visual-search',
			},
		],
	},
	jerry: {
		short: 'Product Manager in Training',
		questions: ['What products has he built himself?', 'How fast does he ship?'],
		matches: [
			{
				asked: 'work on building or scaling one of our new product verticals',
				did: 'He built the Used-Car Deal Finder at Hack the North 2026: it finds underpriced used cars by pricing each listing against similar local ones, and it has 2,000+ users.',
				item: 'used-car-deal-finder',
			},
			{
				asked: 'You have a strong bias for action',
				did: "He took Shop App's photo search from his hackathon win to launch in 6 weeks, and ran AI agents overnight to hit the under-3-second target in 1 week instead of 3.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'You act like your name is on the door',
				did: 'He built Cherry Blossom, an AI agent that designs circuit boards from plain English; it has 2,000+ monthly users and 10,000+ boards built.',
				item: 'cherry-blossom',
			},
		],
	},
	jmfamily: {
		short: 'AI COE Intern',
		questions: ['How does he use AI coding agents?', 'How does AgentGym evaluate agents?'],
		matches: [
			{
				asked: 'experimenting with agentic workflows, AI coding agents, development harnesses, Model Context Protocol (MCP)',
				did: 'At Shopify he ran a team of AI agents that tested approaches overnight in a sandbox, which hit the under-3-second target for photo search in 1 week instead of the expected 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Conduct AI model and agent evaluations through hands-on experimentation, benchmarking, testing',
				did: 'He built AgentGym, which logs every step of every agent run, scores each run, and raised task success 38% over the base agent, measured on 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'support technical workshops, demonstrations, innovation events',
				did: 'He taught 1,500+ students AI tools in hands-on workshops at 10+ universities and hackathons, across his Intel and Adobe ambassador roles.',
				item: 'intel-ambassador',
			},
		],
	},
	'kla-algorithm': {
		short: 'Algorithm Engineering Intern',
		questions: ['What image work has he done?', 'How does he cut compute cost?'],
		matches: [
			{
				asked: 'Experiment with new and novel techniques to improve results or reduce compute cost',
				did: 'AgentGym pairs Hindsight Experience Replay with DPO to train agents on their own failures, raising task success 38% over the base agent while compute cost fell 98%.',
				item: 'agentgym',
			},
			{
				asked: 'Build signal/image processing and analysis tools for more efficient experimentation.',
				did: 'He ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target over 55M+ images in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Develop software tools and solutions processing and analyzing measurements and images',
				did: 'NeuroVision splits each video into chunks with ffmpeg and runs a multimodal PyTorch pipeline that turns video and audio into 20,000+ neural response signals per second.',
				item: 'neurovision',
			},
		],
	},
	lexisnexis: {
		short: 'Software Engineer I',
		questions: ['Has he worked with sensitive client data?', 'How does he review code?'],
		matches: [
			{
				asked: 'Collaborating with stakeholders to gather and analyze requirements',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Implementing successful development processes, coding best practices, and code reviews',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, Python, JavaScript/React, Java and C++, catching bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
			{
				asked: 'upholding the highest standards of security and privacy',
				did: 'At iA Financial Group he found a critical privacy flaw in a database review and helped fix it, protecting the data of 10,000+ clients.',
				item: 'ia-financial',
			},
		],
	},
	longitude: {
		short: 'Deployment Strategist',
		questions: ['What AI training data has he built?', 'How does he find where models fail?'],
		matches: [
			{
				asked: 'Own data labeling programs end to end',
				did: 'At Scale AI he built 200+ coding tasks as AI training data, writing problems and ranking model answers, and reviewed AI-written code in 4 languages.',
				item: 'scale-ai',
			},
			{
				asked: 'Translate messy, expert-level workflows into labeling tasks',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and built it to search tens of thousands of rules in under 1 second.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Hunt down model failure modes and quality gaps',
				did: "He built AgentGym, which logs every step of an agent's runs and turns useful failures into better training pairs, raising task success 38% over the base agent across 24,000 traces.",
				item: 'agentgym',
			},
		],
	},
	'meta-tpm': {
		short: 'Technical Program Manager Intern',
		questions: ['What has he built for hardware manufacturing?', 'How does he use AI to speed up delivery?'],
		matches: [
			{
				asked: 'first-pass and last-pass yield',
				did: 'Built Cherry Blossom, where 94% of the boards designed with it work on the first manufacturing run, for 2,000+ monthly users.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Experience using AI tools, such as workflow automation or scripting, to speed up program delivery or improve operations',
				did: "Ran a team of AI agents that tested approaches overnight, which hit Shop App photo search's under-3-second target in 1 week instead of the expected 3.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Communication skills, including the ability to turn complex engineering data into clear recommendations',
				did: 'Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
		],
	},
	'microsoft-redmond': {
		short: 'Software Engineer',
		questions: ['What production issues has he debugged?', 'What data pipelines has he built?'],
		matches: [
			{
				asked: 'Developing data ingestion and processing features',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline over SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
			{
				asked: 'Troubleshooting production issues',
				did: "On Shopify's Infrastructure Security team he diagnosed and fixed a Google Cloud firewall misconfiguration affecting 75+ resources.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Building and operating cloud services',
				did: "He shipped Shop App's photo search to 20M+ users on Google Cloud with Kubernetes, and built its 50+ alerts, 9 Grafana dashboards and on-call runbooks.",
				item: 'shopify-visual-search',
			},
		],
	},
	mtb: {
		short: 'Software Engineer',
		questions: ['What mobile app work has he shipped?', 'Has he worked at a financial company?'],
		matches: [
			{
				asked: 'customer-facing mobile and online banking applications',
				did: "He took Shop App's photo search from his hackathon win to 20M+ users, shipping it on iOS and Android and on the shop.com front page.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'platform engineering, production reliability',
				did: 'At Shopify he fixed a firewall misconfiguration affecting 75+ Google Cloud resources and cut internal request latency 10x by moving services from HTTP/1 to gRPC.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Experience from technology internships',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
		],
	},
	'myriad360': {
		short: 'AI and Automation Engineer',
		questions: ['What automations has he built for clients?', 'Has he built RAG or worked with MCP?'],
		matches: [
			{
				asked: 'reviewing outputs for accuracy and usefulness',
				did: 'At Scale AI he built 200+ coding tasks as AI training data, writing problems and ranking model answers, and reviewed AI-written code in 4 languages.',
				item: 'scale-ai',
			},
			{
				asked: 'Build and update workflow automations, scripts, and integrations',
				did: 'He built an app that reads immigration PDF forms, uses Google Gemini to explain and pre-fill each field, and fills the forms with Puppeteer; 10+ law firms use it.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Participate in discovery sessions, capture requirements',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
		],
	},
	nex: {
		short: 'Game Development Intern',
		questions: ['Has he built games or used Unity?', 'What did he ship at Shopify?'],
		matches: [
			{
				asked: 'Passion for games and curiosity about what makes them fun.',
				did: 'He built Valorant Spike Predictor, which guesses where attackers will plant from round history, agents and economy, with one XGBoost model per map.',
				item: 'valorant-spike-predictor',
			},
			{
				asked: 'Brainstorm, prototype, and evaluate new game ideas in close collaboration with designers and fellow engineers.',
				did: "His Shopify hackathon prototype became Shop App's photo search, which he built with PMs, designers and 10 experienced engineers and shipped to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Solid foundation in software development and algorithms.',
				did: 'He wrote FlightO in C++17: an exact Held-Karp dynamic-programming search that plans 8 cities over a 90-day window in about 20 ms.',
				item: 'flighto',
			},
		],
	},
	nooks: {
		short: 'Software Engineer',
		questions: ['What voice agents has he built?', 'How does AgentGym evaluate agents?'],
		matches: [
			{
				asked: 'Build low-latency voice AI on live calls that power live coaching and voice agents',
				did: "He built Hotel Jaro's front-desk voice agent with Whisper, ElevenLabs and Twilio; it has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'from agent-building to simulations and evals to monitoring and feedback loops',
				did: 'He built AgentGym, which logs every step of every agent run, scores each run and learns from the failures, raising task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'Own projects from initial idea through deployment, monitoring, and iteration',
				did: "He took Shop App's photo search from his hackathon win to 20M+ users in 6 weeks, rolled it out behind feature flags with an A/B test, and built its 50+ alerts and 9 Grafana dashboards.",
				item: 'shopify-visual-search',
			},
		],
	},
	'nyt-pm': {
		short: 'Product Management Intern',
		questions: ['How does he learn what users need?', 'How did he launch the photo search?'],
		matches: [
			{
				asked: 'learn how they work, where the friction is, and what a better workflow looks like',
				did: 'Scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'contribute to active product work alongside product, design, and engineering',
				did: "Worked with PMs, designers and 10 experienced engineers to take Shop App's photo search from his hackathon win to 20M+ users in 6 weeks.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'including the ability to explain complex ideas simply',
				did: 'Taught 1,500+ students AI tools in hands-on workshops at 10+ universities and hackathons, across his Intel and Adobe ambassador roles.',
				item: 'intel-ambassador',
			},
		],
	},
	paccar: {
		short: 'Data Engineer Intern',
		questions: ['Has he built data pipelines?', 'What computer vision work has he done?'],
		matches: [
			{
				asked: 'Design and implement AI vision solutions for image-based data processing and analytics.',
				did: 'At Shopify he built photo search over 55M+ images in under 3 seconds, with image embeddings, vector search and a self-hosted LLM writing 7 search queries per photo.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Build and support automated data pipelines from a wide range of data sources',
				did: 'His Used-Car Deal Finder reads new ads from several car sites every 5 minutes and a Rust price engine compares each car with similar local listings; it has 2,000+ users.',
				item: 'used-car-deal-finder',
			},
			{
				asked: 'Basic proficiency with SQL and Python for data manipulation, query writing, and script development',
				did: 'At iA Financial Group he built an automated payroll pipeline in Python and C# working with SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
		],
	},
	parallel: {
		short: 'Product Management Intern',
		questions: ['How does he turn user interviews into requirements?', 'What has he built for physical products?'],
		matches: [
			{
				asked: 'interviewing operators, rail partners, and internal teams to understand workflows and pain points',
				did: 'Scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'working with engineering and design to scope, prioritize, build, and launch a feature',
				did: "Worked with PMs, designers and 10 experienced engineers, wrote the design docs, and shipped Shop App's photo search in 6 weeks behind feature flags with an A/B test.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Excitement about working in a hard-tech environment where software meets physical vehicles and real operations',
				did: 'Built Cherry Blossom, an AI agent that designs circuit boards from plain English for 2,000+ monthly users, and 94% of its boards work on the first manufacturing run.',
				item: 'cherry-blossom',
			},
		],
	},
	'paypal-ml': {
		short: 'Machine Learning Engineer Intern',
		questions: ['What ML models has he trained?', 'How did he measure AgentGym?'],
		matches: [
			{
				asked: 'Run experiments and evaluate model performance using appropriate methods and metrics',
				did: "He measured AgentGym against the base agent across 24,000 traces, and training on the agents' own failed runs with DPO raised task success 38%.",
				item: 'agentgym',
			},
			{
				asked: 'support scalable ML pipelines and the deployment and monitoring of models in production',
				did: "He took Shop App's photo search to 20M+ users, matching each photo across 55M+ images in under 3 seconds, and built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Exposure machine learning frameworks or tools such as scikit-learn, TensorFlow, or similar',
				did: 'He built the Valorant Spike Predictor in Python with XGBoost, scikit-learn, pandas and NumPy, training one model per map and tuning them with Optuna on log-loss.',
				item: 'valorant-spike-predictor',
			},
		],
	},
	'paypal-mobile': {
		short: 'Mobile Engineer Intern',
		questions: ['What mobile apps has he built?', 'Has he shipped to iOS and Android?'],
		matches: [
			{
				asked: 'Proficiency in Swift or Objective-C.',
				did: "Shop App's photo search, which he co-built, shipped on iOS and Android to 20M+ users, built with SwiftUI, Xcode and Android Studio.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience with Android development.',
				did: 'He rebuilt Translator-AI as an Android app in Kotlin, with Jetpack Compose screens, CameraX and on-device ML Kit that translates the text in a photo.',
				item: 'translator-ai',
			},
			{
				asked: 'Knowledge of cloud platforms (AWS, GCP, Azure).',
				did: 'Cherry Blossom, his circuit-board design app with 2,000+ monthly users, runs on Vercel, Convex Cloud, AWS and Azure.',
				item: 'cherry-blossom',
			},
		],
	},
	'paypal-swe': {
		short: 'Software Engineer Intern',
		questions: ['What did he ship at Shopify?', 'Has he built REST APIs and React apps?'],
		matches: [
			{
				asked: 'help triage production issues',
				did: 'At Shopify he diagnosed and fixed a Google Cloud firewall misconfiguration affecting 75+ resources.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'Collaborate with managers, project leads, peers, and cross-functional partners',
				did: "He worked with PMs, designers and 10 experienced engineers to take Shop App's photo search from his hackathon win to 20M+ users in 6 weeks.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'scalable front-end and/or back-end software',
				did: 'He built the Used-Car Deal Finder, rebuilt as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers, and it has 2,000+ users.',
				item: 'used-car-deal-finder',
			},
		],
	},
	'pear-fde': {
		short: 'Forward Deployed Engineer',
		questions: ['What has he built for clients?', 'Has he automated software that has no API?'],
		matches: [
			{
				asked: 'Sit with doctors and staff to understand their workflows and requirements, and turn them into working software',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Experience with browser or desktop automation, or reverse engineering systems with no APIs',
				did: 'He built an app that reads immigration PDF forms, uses Google Gemini to explain and pre-fill each field, and fills the forms with Puppeteer; 10+ law firms use it.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Built LLM-powered products before',
				did: 'He built Cherry Blossom, an AI agent that designs circuit boards from plain English: 2,000+ monthly users, 10,000+ boards built, and 94% of the boards work on the first manufacturing run.',
				item: 'cherry-blossom',
			},
		],
	},
	playstation: {
		short: 'Software Developer Co-op',
		questions: ['What CI/CD work has he done?', 'How did he monitor systems at Shopify?'],
		matches: [
			{
				asked: 'Hands-on experience with CI/CD systems like Jenkins, GitHub Actions or similar tools.',
				did: 'At iA Financial Group he built CI/CD pipelines with Buildkite and Yarn, so changes were built, tested and shipped automatically.',
				item: 'ia-financial',
			},
			{
				asked: 'Constructing better tooling and metrics so that we, and other developers we work with, understand the health of our systems',
				did: 'At Shopify he wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts across 10 Shop App products, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience in Python, C++, or Javascript (C++, JS experience preferred)',
				did: "His security-feature PR was merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
		],
	},
	plusgrade: {
		short: 'Applied AI Engineer Intern',
		questions: ['Has he built Python services with FastAPI?', 'How does he review AI-written code?'],
		matches: [
			{
				asked: 'You write clean, readable Python and understand how to build web services with frameworks like FastAPI',
				did: 'He wrote the form-reading and filling code for an immigration law-firm workflow, with FastAPI and asyncio for the services; 10+ law firms use it, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'pairing rapid code generation with the engineering judgment needed to audit and refine the output before it reaches production',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
			{
				asked: 'keep response times fast under strict SLAs',
				did: 'At Shopify he built photo search over 55M+ images that answers in under 3 seconds, using image embeddings, vector search and a self-hosted LLM writing 7 search queries per photo.',
				item: 'shopify-visual-search',
			},
		],
	},
	'polished-snow': {
		short: 'Inference Research Engineer',
		questions: ['How did he get photo search under 3 seconds?', 'What has he built end to end?'],
		matches: [
			{
				asked: 'Profile and improve latency, throughput and cost across the inference stack.',
				did: 'At Shopify he got photo search over 55M+ images under 3 seconds by testing approaches overnight with a team of AI agents and accepting a 5% drop in matching precision.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'A builder with public work to show.',
				did: 'He built Cherry Blossom, where an AI agent designs circuit boards from plain English and every AI edit is checked: 2,000+ monthly users, 10,000+ boards built, and 94% of boards work on the first manufacturing run.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Solid in Python and at home with ML tooling.',
				did: 'He built NeuroVision, a multimodal PyTorch pipeline that turns video and audio into 20,000+ neural response signals per second on a 48GB VRAM GPU.',
				item: 'neurovision',
			},
		],
	},
	prologis: {
		short: 'AI and Automation Intern',
		questions: ['What has he automated for real clients?', 'How does he test AI agents?'],
		matches: [
			{
				asked: 'Identify and prioritize opportunities to improve employee productivity and automate repeatable business processes.',
				did: 'He built a workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Conduct user testing and quality evaluations, summarize findings, and prepare demos and handoff materials.',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Experience creating prompts, prototypes, or workflow automations with ChatGPT, Codex, workspace agents, or comparable tools.',
				did: 'At Shopify he ran a team of AI agents that tested photo-search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	'raydar-pm': {
		short: 'Product Manager',
		questions: ['How does he work with clients?', 'What automation has he launched?'],
		matches: [
			{
				asked: 'Meet with client teams to learn how they operate, collect needs and pinpoint where effort will matter most.',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Work side by side with engineers to define, build and launch automation features.',
				did: 'He built an app that reads and fills Canadian and Quebec immigration forms; 10+ law firms use it, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'A risk-tolerant, entrepreneurial mindset with a strong drive for ownership.',
				did: "He turned his Shopify hackathon win into Shop App's photo search, from design docs to launch in 6 weeks with help from 10 experienced engineers, and on to 20M+ users.",
				item: 'shopify-visual-search',
			},
		],
	},
	'raydar-rpm': {
		short: 'Research Product Manager',
		questions: ['How does AgentGym measure agents?', 'What AI training data has he built?'],
		matches: [
			{
				asked: 'Fluency in LLM evaluations, benchmarks, coding agents',
				did: 'He built AgentGym, a self-improving agent framework that learns from its own failures, and measured it against the base agent: task success rose 38% across 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'Design data-curation programs using domain experts and synthetic-data generation',
				did: 'At Scale AI he built 200+ coding tasks as AI training data, writing problems and ranking model answers.',
				item: 'scale-ai',
			},
			{
				asked: 'Run experiments and benchmarks using simulation infrastructure and evaluation tooling',
				did: 'At Shopify he ran a team of AI agents that tested search approaches overnight in a sandbox, hitting the under-3-second target in 1 week instead of 3.',
				item: 'shopify-visual-search',
			},
		],
	},
	raydar: {
		short: 'Full-Stack Software Engineer',
		questions: ['Has he built software with the people who use it?', 'Has he worked on hardware products?'],
		matches: [
			{
				asked: 'Experience shipping rough prototypes to users and iterating on their feedback.',
				did: "He took Shop App's photo search from his hackathon win to 20M+ users in 6 weeks, shipping it behind feature flags with an A/B test and rolling it out step by step.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Prior work pairing code with hardware or mechanical equipment.',
				did: 'He built Cherry Blossom, an AI agent that designs circuit boards from plain English and checks every AI edit before a board goes to manufacturing, with 10,000+ boards built.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Spend regular time on the shop floor gathering feedback from machinists and mechanical engineers.',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
		],
	},
	rbc: {
		short: 'AI Engineer Co-op',
		questions: ['How does AgentGym train agents?', 'How strong is he in statistics?'],
		matches: [
			{
				asked: 'Loss Function Design, Deep learning, Reinforcement Learning',
				did: "He built AgentGym, where a hindsight step turns agents' failed runs into better and worse answers and self-hosted models train on those pairs with DPO, raising task success 38% over the base agent across 24,000 traces.",
				item: 'agentgym',
			},
			{
				asked: 'Strong understanding of probability concepts and statistical methods.',
				did: 'He was a teaching assistant at Laval in Probability & Statistics, helping 500+ students and grading 1,000+ assignments.',
				item: 'laval-ta',
			},
			{
				asked: 'Skilled in conveying quantitative concepts to non-technical stakeholders.',
				did: 'He taught 1,500+ students AI tools in hands-on workshops at 10+ universities and hackathons, across his Intel and Adobe ambassador roles.',
				item: 'intel-ambassador',
			},
		],
	},
	servicenow: {
		short: 'Agent Eval Engineer',
		questions: ['How does AgentGym measure and improve agents?', 'What observability has he built for real traffic?'],
		matches: [
			{
				asked: 'Comfort making a non-deterministic system measurable',
				did: 'He built AgentGym, which logs every step of every agent run and scores each run, and it raised task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
			{
				asked: 'Experience designing and operating systems that handle real traffic at scale',
				did: "He took Shop App's photo search to 20M+ users, searching 55M+ images in under 3 seconds, and built its 50+ alerts and 9 Grafana dashboards with runbooks for on-call engineers.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'gRPC/protobuf service and interface design',
				did: 'At Shopify he moved internal services from HTTP/1 to gRPC, cutting internal request latency 10x.',
				item: 'shopify-infra-security',
			},
		],
	},
	'simon-data': {
		short: 'Data Engineering Intern',
		questions: ['Has he built data pipelines?', 'What data agents has he built?'],
		matches: [
			{
				asked: 'Build data pipelines to connect to and ingest data from various data sources',
				did: 'His Used-Car Deal Finder reads new ads from several car sites every 5 minutes and stores every car and price change in D1; it has 2,000+ users.',
				item: 'used-car-deal-finder',
			},
			{
				asked: 'Build/enhance data agents as needed',
				did: "He built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Working knowledge of Python for data manipulation',
				did: 'At iA Financial Group he built an automated payroll pipeline in Python and C# working with SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
		],
	},
	'simon-frontend': {
		short: 'Front End Developer Intern',
		questions: ['What has he built in React?', 'Has he worked with designers?'],
		matches: [
			{
				asked: 'Collaborate directly with the UX Design Intern and design team to translate mockups into working interfaces',
				did: "At Shopify he worked with PMs, designers and 10 experienced engineers, taking Shop App's photo search from his hackathon win to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Coursework, personal projects, or a portfolio demonstrating relevant skills',
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards from plain English for 2,000+ monthly users.",
				item: 'cherry-blossom',
			},
			{
				asked: 'Familiarity with version control (Git) and general development workflow',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
		],
	},
	sunlife: {
		short: 'Software Engineer Co-op',
		questions: ['What automations has he built for business teams?', 'Has he written C#?'],
		matches: [
			{
				asked: 'Regularly meets with operations colleagues to identify and design automations',
				did: 'For an architecture firm, he scoped a building-code agent with them in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Implements prioritized automations using object-oriented programming techniques',
				did: 'At iA Financial Group he rebuilt payroll processing as an automated pipeline in Python and C#, cutting processing time 87% for 17,000+ weekly salaries.',
				item: 'ia-financial',
			},
			{
				asked: 'Monitors and manages execution of the automations and resolves issues as they arise',
				did: 'At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
		],
	},
	teledyne: {
		short: 'Software Engineering Co-op',
		questions: ['Has he written C++ for real systems?', 'Has he built anything for hardware products?'],
		matches: [
			{
				asked: 'electronics design and development',
				did: 'He built Cherry Blossom, an AI agent that designs circuit boards from plain English and checks every AI edit before a board goes to manufacturing, with 10,000+ boards built.',
				item: 'cherry-blossom',
			},
			{
				asked: 'require advanced technology and high reliability',
				did: 'At Shopify he fixed a firewall misconfiguration affecting 75+ Google Cloud resources and cut internal request latency 10x by moving services from HTTP/1 to gRPC.',
				item: 'shopify-infra-security',
			},
			{
				asked: 'thrive on making an impact',
				did: "He took Shop App's photo search from his hackathon win to 20M+ users, searching 55M+ images in under 3 seconds.",
				item: 'shopify-visual-search',
			},
		],
	},
	terranova: {
		short: 'AI Intern',
		questions: ['What has he built for hardware?', 'Which manual workflows has he automated?'],
		matches: [
			{
				asked: 'Identify repetitive, manual, or cumbersome processes and develop software solutions to automate them.',
				did: 'He built an AI workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Interest in physical engineering systems, manufacturing, robotics, or industrial operations.',
				did: 'Cherry Blossom, his AI agent that designs circuit boards from plain English, has 10,000+ boards built, and 94% of them work on the first manufacturing run.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Build dashboards, reporting tools, and data pipelines to visualize performance and identify opportunities for improvement.',
				did: 'At Shopify he wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
		],
	},
	'tesla-people': {
		short: 'Software Engineering Intern',
		questions: ['Has he built tools with the people who use them?', 'What has he shipped end to end?'],
		matches: [
			{
				asked: 'deliver with the people who will use it',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Experience with a backend language; experience with Python or Go is preferred',
				did: 'He wrote the form-reading and filling services of an immigration-forms app in Python with FastAPI and asyncio; 10+ law firms use it and it saves about 8 hours per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'Monitor what you launch and iterate rapidly',
				did: "He shipped Shop App's photo search behind feature flags with an A/B test, rolled it out to millions of users step by step while watching for problems, and built 9 Grafana dashboards and 50+ alerts.",
				item: 'shopify-visual-search',
			},
		],
	},
	'tesla-pm': {
		short: 'Product Management Intern',
		questions: ['What hardware has he worked on?', 'How does he make product tradeoffs?'],
		matches: [
			{
				asked: 'A blend of engineering depth (electrical or mechanical) and commercial judgment.',
				did: "Cherry Blossom's board agent runs Falstad circuit simulations and electrical, design-rule, thermal and EMC checks, and compares part prices for cheaper or better parts.",
				item: 'cherry-hardware-agent',
			},
			{
				asked: 'Track regulatory, certification, and compliance requirements in key markets and flag gaps',
				did: 'Built an AI agent that checks building designs against the building code and the Quebec building code, answering in under 1 second.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'explain a tradeoff clearly to engineering, commercial, and leadership audiences',
				did: "To hit Shop App photo search's under-3-second target over 55M+ images, the team accepted a 5% drop in matching precision.",
				item: 'shopify-visual-search',
			},
		],
	},
	tih: {
		short: 'Software Engineering Intern',
		questions: ['Has he worked at an insurance or finance company?', 'Has he built tools for business users?'],
		matches: [
			{
				asked: 'requirements gathering, design, development, testing, deployment, and production support',
				did: 'He built an AI document workflow end to end for immigration law firms as client work; 10+ law firms use it, with 10,000+ documents processed and about 8 hours saved per client.',
				item: 'law-firm-workflow',
			},
			{
				asked: 'C#.NET or similar programming experience is a plus',
				did: 'At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.',
				item: 'ia-financial',
			},
			{
				asked: 'Excellent written and verbal communication and presentation skills',
				did: 'He taught 1,500+ students AI tools in hands-on workshops at 10+ universities and hackathons, across his Intel and Adobe ambassador roles.',
				item: 'intel-ambassador',
			},
		],
	},
	'tmobile-ads': {
		short: 'Software Engineering Intern',
		questions: ['What has he shipped to real users?', 'Has he worked on high-scale backend systems?'],
		matches: [
			{
				asked: 'Built something real: a team project, hackathon, internship, or open-source work',
				did: "His Shopify hackathon prototype became Shop App's photo search, which he and another intern took to 20M+ users with help from 10 experienced engineers.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Experience with at least one language (Python, JavaScript/TypeScript, Go, or Scala) and Git',
				did: 'He rebuilt his Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; the project has 2,000+ users.',
				item: 'used-car-deal-finder',
			},
			{
				asked: 'comfortable with code reviews',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues, and built 200+ coding tasks as AI training data.',
				item: 'scale-ai',
			},
		],
	},
	'tmobile-atlanta': {
		short: 'Software Engineering Intern',
		questions: ['What has he built for customer service teams?', 'What did he ship at Shopify?'],
		matches: [
			{
				asked: 'Frontline Experts supporting our customers in Care and Retail',
				did: "He built Hotel Jaro's front-desk voice AI agent, which handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: 'hotel-jaro-voice',
			},
			{
				asked: 'Will work on projects that will deliver capabilities on our website',
				did: "He took Shop App's photo search from his hackathon win to 20M+ Shop App users, and it is also on the shop.com front page.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Will deliver analytical insights',
				did: 'At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.',
				item: 'shopify-visual-search',
			},
		],
	},
	'tmobile-pm': {
		short: 'Product Management Intern',
		questions: ['How does he run product discovery?', 'Has he launched a feature with an A/B test?'],
		matches: [
			{
				asked: 'Gather customer and stakeholder feedback to support product discovery',
				did: 'Scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'Scope requirements and partner on designs and builds with Engineering and Design',
				did: "Worked with PMs, designers and 10 experienced engineers, wrote the design docs at the start, and shipped Shop App's photo search in 6 weeks to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Comfortable working across technical and business teams and turning feedback into clear next steps',
				did: 'Built AI tools end to end for 4 business clients, including a document workflow now used by 10+ immigration law firms.',
				item: 'law-firm-workflow',
			},
		],
	},
	'trimble-swe': {
		short: 'Software Engineering Intern',
		questions: ['Has he built software for construction or architecture?', 'What C++ work has he done?'],
		matches: [
			{
				asked: 'Partner with product managers and developers to gather feedback during beta releases and refine user features',
				did: "He and another intern, with help from 10 experienced engineers, shipped Shop App's photo search behind feature flags with an A/B test, rolling it out to millions of users step by step.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Hands-on coding experience in programming languages such as Python, Java, C, C#, C++',
				did: "At Shopify he got a security-feature PR merged into Redpanda's open-source C++ code, which unblocked Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
			{
				asked: 'Develop, test, and maintain high-quality software features aligned with core product requirements',
				did: 'He scoped a building-code agent with an architecture firm in a design doc, visited their office, and built it to answer from tens of thousands of rules in under 1 second.',
				item: 'architecture-rag-agent',
			},
		],
	},
	twg: {
		short: 'AI Engineering Intern',
		questions: ['Has he built RAG pipelines and AI agents?', 'Has he tuned language models?'],
		matches: [
			{
				asked: 'agentic frameworks and applications, RAG pipelines and retrieval architectures',
				did: 'He built an AI agent for an architecture firm that uses RAG over tens of thousands of building-code rules and answers in under 1 second.',
				item: 'architecture-rag-agent',
			},
			{
				asked: 'personalized large language models (LLMs) to enhance search and recommendation systems',
				did: 'At Shopify he built photo search over 55M+ images in under 3 seconds, with image embeddings, vector search and a self-hosted LLM writing 7 search queries per photo.',
				item: 'shopify-visual-search',
			},
			{
				asked: 'small language model tuning',
				did: 'In AgentGym, his self-improving agent framework, self-hosted models train with DPO on relabeled failures, raising task success 38% over the base agent across 24,000 traces.',
				item: 'agentgym',
			},
		],
	},
	vizient: {
		short: 'Associate Software Engineer',
		questions: ['How does he review AI-written code?', 'Has he shipped features behind feature flags?'],
		matches: [
			{
				asked: 'Use AI-assisted development tools responsibly and validate generated code',
				did: 'At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.',
				item: 'scale-ai',
			},
			{
				asked: 'observability, accessibility, feature flags, or production monitoring',
				did: "He shipped Shop App's photo search behind feature flags with an A/B test, and built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Familiarity with cloud-native development or event-driven architecture',
				did: "He got a security-feature PR merged into Redpanda's open-source C++ code, a data-streaming tool, unblocking Shopify's data-streaming rollout.",
				item: 'shopify-infra-security',
			},
		],
	},
	'wolters-kluwer': {
		short: 'Front-End Developer Intern',
		questions: ['Has he built web front ends in React?', 'Does he write unit tests for his UI code?'],
		matches: [
			{
				asked: "Contribuer au développement d'interfaces Web graphiques riches et dynamiques.",
				did: 'He built Cherry Blossom, a React and TypeScript web app where an AI agent designs circuit boards from plain English, used by 2,000+ people a month.',
				item: 'cherry-blossom',
			},
			{
				asked: 'Connaissance des bibliothèques de tests unitaires JavaScript.',
				did: "He worked with Jest at Shopify and shipped Shop App's photo search behind feature flags with an A/B test.",
				item: 'shopify-visual-search',
			},
			{
				asked: "Collaborer avec le spécialiste de l'expérience utilisateur (UX), l'analyste fonctionnel et le responsable de produit",
				did: "At Shopify he worked with PMs, designers and 10 experienced engineers and wrote the design docs at the start of Shop App's photo search.",
				item: 'shopify-visual-search',
			},
		],
	},
	workshop: {
		short: 'Software Engineer Intern',
		questions: ['What has he shipped to real users?', 'How does he use Claude Code?'],
		matches: [
			{
				asked: 'Work closely with our engineers and designers to build product features into our app.',
				did: "He worked with PMs, designers and 10 experienced engineers to take Shop App's photo search from his hackathon win to 20M+ users.",
				item: 'shopify-visual-search',
			},
			{
				asked: 'Have the autonomy and support to ship code to production regularly and frequently.',
				did: 'At iA Financial Group he built CI/CD pipelines with Buildkite and Yarn, so changes were built, tested and shipped automatically, and cut payroll processing time 87%.',
				item: 'ia-financial',
			},
			{
				asked: 'Have meaningful work that makes an impact on our customers and our business.',
				did: 'He built an app that fills immigration forms for law firms; 10+ firms use it, it has processed 10,000+ documents, and it saves about 8 hours per client.',
				item: 'law-firm-workflow',
			},
		],
	},
	'zebra-ai': {
		short: 'Software Engineer Intern',
		questions: ['Has he built AI features that read documents?', 'How does he check what an AI model returns?'],
		matches: [
			{
				asked: 'turn an uploaded policy or SOP document into a complete draft template',
				did: 'He built an app that reads official immigration PDF forms, has an AI model explain every field, and fills them; 10+ law firms use it, with 10,000+ documents processed.',
				item: 'law-firm-workflow',
			},
			{
				asked: "validation of the model's structured (JSON) output",
				did: 'In Linea, a language model turns a plain-language request into a structured spec, with natural language turned into structured output 98% of the time, and a three-tier checker tests the plan against building-code rules.',
				item: 'linea',
			},
			{
				asked: 'Experience using AI coding assistants (e.g. Cursor, GitHub Copilot)',
				did: "He used Claude Code while building Shop App's photo search and ran a team of AI agents that tested approaches overnight, hitting the under-3-second target in 1 week instead of 3.",
				item: 'shopify-visual-search',
			},
		],
	},
	winklevoss: {
		short: "Software Engineering Intern",
		questions: ["What has he owned from idea to production?", "How does he handle security and reliability?"],
		matches: [
			{
				asked: "Own a meaningful project for the summer, from ideation to shipping to production",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, shipping it in 6 weeks.",
				item: "shopify-visual-search",
			},
			{
				asked: "Help shape the product end to end, including the user experience, so complex technology feels simple",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, now used by 2,000+ people a month, including people at Tesla, Microsoft, LEGO and Plaid.",
				item: "cherry-blossom",
			},
			{
				asked: "Build and ship features hands-on across the stack, moving quickly without cutting corners on security or reliability",
				did: "At Shopify he fixed a firewall misconfiguration affecting 75+ Google Cloud resources and cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	asana: {
		short: "Software Engineer Intern",
		questions: ["What features has he shipped to real users?", "Has he built with React and on mobile?"],
		matches: [
			{
				asked: "from user research to beta testing new features",
				did: "He shipped Shop App's photo search on iOS and Android to 20M+ users, behind feature flags with an A/B test, rolling it out step by step.",
				item: "shopify-visual-search",
			},
			{
				asked: "Passion for creating a user-friendly experience, down to those little details that matter",
				did: "He built Cherry Blossom in TypeScript and React, an AI agent that designs circuit boards from plain English, and it has 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Appreciate productivity and care deeply about helping teams collaborate more effectively and efficiently, including your own",
				did: "He built an app that fills immigration forms for law firms; 10+ firms use it, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	'intuit-toronto': {
		short: "Software Developer 1",
		questions: ["Has he built full-stack web apps with React?", "How does he use AI coding tools in his work?"],
		matches: [
			{
				asked: "Develop and maintain full-stack web application code",
				did: "Wrote the FastAPI services and the multilingual questionnaire app for a tool that fills Canadian and Quebec immigration forms, used by 10+ law firms with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "using AI developer tools and assistants appropriately for scaffolding, rapid experimentation, and hypothesis generation",
				did: "Ran a team of AI agents that tested approaches overnight in a sandbox, which hit Shop App's under-3-second photo search target in 1 week instead of the expected 3.",
				item: "shopify-visual-search",
			},
			{
				asked: "Monitor post-launch features using telemetry, logs, data-driven analytics, and AI-driven insights",
				did: "Shipped Shop App's photo search behind feature flags with an A/B test, and wired 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	neurohire: {
		short: "AI Application Developer",
		questions: ["Which LLM APIs has he worked with?", "Has he built RAG with a vector database?"],
		matches: [
			{
				asked: "Develop backend services and RESTful APIs to support AI application functionality.",
				did: "He wrote the FastAPI services behind an app that has Google Gemini explain and fill each immigration form field; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Build AI-powered features such as chatbots, intelligent assistants, and automated workflows.",
				did: "He built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Integrate vector databases and embedding models for semantic search and retrieval-augmented generation (RAG).",
				did: "He built the agent harness for Sakura, Cherry Blossom's AI agent, with LangChain and CrewAI, plus a research step that searches embeddings in Pinecone using vector search and GraphRAG.",
				item: "cherry-blossom",
			},
		],
	},
	idemia: {
		short: "Full Stack Engineering Intern",
		questions: ["What has he built on AWS?", "How did he automate the immigration forms?"],
		matches: [
			{
				asked: "Write clean, maintainable, and efficient code in TypeScript/Node.js, Python, and/or Java to enhance data and task automation.",
				did: "Wrote the Python and FastAPI code of an app that reads immigration forms and fills them automatically: 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Familiarity with cloud platforms (preferably AWS) and building or consuming REST APIs.",
				did: "Built Hotel Jaro's front-desk voice agent with Twilio, Whisper, AWS and Redis; it has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Help maintain CI/CD pipelines (e.g., GitLab) and follow infrastructure-as-code practices (AWS CDK).",
				did: "On Shopify's Infrastructure Security team, wrote Terraform to manage infrastructure as code and cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	'microsoft-engops': {
		short: "EngOps Software Engineer",
		questions: ["What AI agents has he built?", "Has he built monitoring and on-call runbooks?"],
		matches: [
			{
				asked: "Build proactive systems (automated validators, release gates, monitoring)",
				did: "He launched Shop App's photo search behind feature flags with an A/B test, and wired 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts across 10 Shop App products, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "building intelligent agents, LLM-powered workflows, and AI-assisted coding tools",
				did: "He built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, about 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "identify solutions and mitigations to simple issues impacting performance or functionality of Live Site services",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
		],
	},
	'internet-brands': {
		short: "Associate AI Software Engineer",
		questions: ["How does he use coding agents like Claude Code?", "What AI agents has he built for businesses?"],
		matches: [
			{
				asked: "Develop internal and client facing solutions, leveraging Agentic AI to produce highly automated systems",
				did: "He built an app that reads official immigration PDF forms, has Google Gemini explain every field and pre-fill answers, then fills the forms with Puppeteer; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "complex workflows through AI reasoning, acting, observing, planning, and self-refining",
				did: "He built AgentGym, which logs every step of an agent's runs and learns from its failures; task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Experience with coding agents, such as Claude Code, Cursor, Windsurf, and Gemini CLI.",
				did: "He used Claude Code while building Shop App's photo search and ran a team of AI agents that tested approaches overnight, hitting the under-3-second target in 1 week instead of 3.",
				item: "shopify-visual-search",
			},
		],
	},
	oracle: {
		short: "Application Software Engineer",
		questions: ["Has he worked with SQL and relational databases?", "How does he use AI coding tools and still check the code?"],
		matches: [
			{
				asked: "Working knowledge of SQL, relational databases, and basic data modeling concepts.",
				did: "At iA Financial Group he rebuilt payroll processing as an automated pipeline in Python and C#, working with SQL and MongoDB data, and cut payroll processing time 87% for 17,000+ weekly salaries.",
				item: "ia-financial",
			},
			{
				asked: "Understanding of software development fundamentals, including version control, unit testing, and debugging.",
				did: "At Scale AI he reviewed AI-written code in 4 languages (Python, JavaScript/React, Java, C++), catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "contributing to the development, enhancement, and maintenance of business applications, reporting solutions, and data integrations",
				did: "He wrote the form-reading and filling code, with FastAPI and asyncio, for an app that fills immigration forms for law firms; 10+ firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	'amazon-robotics': {
		short: "Robotics SDE",
		questions: ["Has he worked on robots or hardware?", "How strong is his C++?"],
		matches: [
			{
				asked: "perception, computer vision",
				did: "At Shopify he built the image-matching engine behind Shop App's photo search, using image embeddings and vector search to search 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience in optimization such as bin packing, linear programming or combinatorial optimization",
				did: "He built FlightO in C++: Held-Karp dynamic programming picks the cheapest city order and flight dates for a multi-city trip, in about 20 ms for 8 cities over a 90-day window.",
				item: "flighto",
			},
			{
				asked: "Experience using AI-assisted development tools in academic or professional settings",
				did: "At Shopify he ran a team of AI agents that tested approaches overnight in a sandbox, which hit photo search's under-3-second target in 1 week instead of the expected 3.",
				item: "shopify-visual-search",
			},
		],
	},
	accenture: {
		short: "Java Application Developer",
		questions: ["Has he worked in Java?","How does he test his code?"],
		matches: [
			{
				asked: "Experience with Java Programming Language",
				did: "Reviewed AI-written code in 4 languages, including Java, at Scale AI, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Identify and resolve common technical issues independently, escalating complex challenges when necessary.",
				did: "At Shopify he fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience with Python Programming Language",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	agentdynamics: {
		short: "Forward Deployed Engineer",
		questions: ["What has he deployed for customers?","How does he use AI tools every day?"],
		matches: [
			{
				asked: "Own customer launches: Take new dealerships from setup through integration, testing, and go-live",
				did: "Built a voice AI agent that answers guest calls at Hotel Jaro's front desk: 1,000+ calls handled, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Work on site: Sit with dealership staff, find what is broken or missing, and build the fix",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Ship to production: Build features and fixes that reach customers, starting in your first week",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	'amazon-fde-aws': {
		short: "Forward Deployed Engineer",
		questions: ["What has he built and deployed for customers?","Has he built agents with RAG?"],
		matches: [
			{
				asked: "Work directly in customer environments to design, build and deploy generative AI solutions.",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "building and deploying AI-powered applications, such as LLM-based agents, retrieval-augmented generation (RAG) or prompt engineering",
				did: "Built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "partnering directly with customers or end users to deliver technical solutions in a fast-paced environment",
				did: "Built AI tools end to end for 4 business clients, including a document workflow now used by 10+ immigration law firms.",
				item: "law-firm-workflow",
			},
		],
	},
	'amazon-robotics-toronto': {
		short: "Robotics software intern",
		questions: ["Has he built computer vision systems that ran at scale?","How does he use AI coding tools and still own the quality?"],
		matches: [
			{
				asked: "Demonstrated experience with at least one general-purpose programming language such as Java, Python, C++, C#, Go, Rust, or TypeScript",
				did: "At Scale AI he built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
			{
				asked: "Leverage and contribute to the development of GenAI and AI-powered tools to enhance development productivity while staying current with emerging technologies",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Experience within Robotics, Computer Vision, Machine Learning, Optimization, Manipulation, Perception, Motion Planning and Controls, Movement, Autonomous Navigation, Path Planning, or related",
				did: "Built photo search over 55M+ images that answers in under 3 seconds, using image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
		],
	},
	ancestry: {
		short: "Agentic Personalization Co-op",
		questions: ["How did he make agents learn from their own failed runs?","Has he built search over embeddings at scale?"],
		matches: [
			{
				asked: "Develop hybrid agentic recommendation systems where LLM agents orchestrate retrieval, ranking, and personalization models",
				did: "Built Shop App's photo search over 55M+ images in under 3 seconds, using image embeddings, vector search and a self-hosted LLM, and took it to 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Develop and evaluate agent-based and simulated-user frameworks for testing multi-step personalization and recommendation quality",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Proficient in Python, SQL, and PyTorch, with experience building and evaluating ML systems",
				did: "Built NeuroVision, a PyTorch pipeline over 20,000+ neural response signals per second that predicts how an audience responds to a video.",
				item: "neurovision",
			},
		],
	},
	bytedance: {
		short: "GPU resource efficiency",
		questions: ["Has he worked with Kubernetes in production?","What GPU or inference work has he done?"],
		matches: [
			{
				asked: "Design, implement, and test Kubernetes-based components for GPU scheduling, capacity allocation, and resource sharing across clusters.",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Hands-on experience building or improving a systems component or tool through coursework, research, internships, or personal projects.",
				did: "His security-feature PR was merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience using benchmarks, workload traces, or performance profiling to identify compute, memory, or communication bottlenecks and measure the impact of a change.",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	caterpillar: {
		short: "Physical AI Software Engineer",
		questions: ["Has he worked on anything that touches hardware or simulation?","How did he measure the 38% gain in AgentGym?"],
		matches: [
			{
				asked: "Applying AI/ML, computer vision, data analytics, or cloud-based tools to solve engineering problems",
				did: "Built photo matching at Shopify over 55M+ images in under 3 seconds, using image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "Debugging complex hardware/software systems and move prototypes toward reliable, production-ready solutions",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards and checks them before manufacturing; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Agentic AI",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'dfx5-ai': {
		short: "AI Engineer",
		questions: ["Has he built AI agents that call tools?","Has he worked with AWS?"],
		matches: [
			{
				asked: "Build AI agents capable of executing tasks, invoking tools, retrieving information, and interacting with enterprise systems.",
				did: "He built a voice AI agent for Hotel Jaro's front desk with Whisper, Twilio, AWS and Redis; it handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Implement Retrieval-Augmented Generation (RAG) architectures, embeddings, and vector-based retrieval.",
				did: "He built an agent for an architecture firm that checks building designs against the building code, using RAG over tens of thousands of rules and answering in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Develop evaluation datasets and automated tests to measure accuracy, reliability, safety, and response quality.",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'dfx5-aws-entry': {
		short: "AWS Developer",
		questions: ["Which AWS services has he used?","Has he set up infrastructure as code and CI/CD?"],
		matches: [
			{
				asked: "Develop containerized applications using Docker, Amazon ECS, and AWS Fargate.",
				did: "At Shopify he moved internal services from HTTP/1 to gRPC, which cut internal request latency 10x, and worked with Kubernetes, Terraform and Linux.",
				item: "shopify-infra-security",
			},
			{
				asked: "Integrate applications with Amazon Connect and third-party platforms.",
				did: "Built a voice AI agent for Hotel Jaro's front desk with Whisper, Twilio, AWS and Redis, which has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "A GitHub portfolio or independently deployed AWS application.",
				did: "Built Cherry Blossom with TypeScript, React, Convex and AWS; an AI agent that designs circuit boards from plain English, it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'dfx5-aws': {
		short: "AWS Developer Intern",
		questions: ["Has he used AWS?","What backend services has he built?"],
		matches: [
			{
				asked: "Assist in developing serverless applications using AWS Lambda and Amazon API Gateway.",
				did: "Built a voice AI agent for Hotel Jaro's front desk with Whisper, Twilio, AWS and Redis that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Support the development of backend services, REST APIs, and system integrations.",
				did: "Wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Assist in application monitoring and troubleshooting using Amazon CloudWatch.",
				did: "Turned 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts at Shopify, and wrote runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	dfx5: {
		short: "AI Engineer Intern",
		questions: ["Has he built RAG over documents?","What AI agents has he shipped to real users?"],
		matches: [
			{
				asked: "Support the development of AI agents, tool integrations, and automated workflows.",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Assist in implementing Retrieval-Augmented Generation (RAG) solutions and document-based knowledge bases.",
				did: "Built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Contribute to AI-powered customer experience solutions integrated with Amazon Connect.",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
		],
	},
	entrust: {
		short: "Software Developer",
		questions: ["Has he worked in C++, Java or C# at work?","Has he built anything that reads images with computer vision?"],
		matches: [
			{
				asked: "Experience with Java, C++ and/or C# software development",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Use AI-assisted tools to improve productivity in coding, test creation and documentation, while validating all output through code review and unit testing",
				did: "At Scale AI he built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
			{
				asked: "Exposure to computer vision techniques, such as image classification, defect detection or OCR, applied to print quality or card inspection.",
				did: "Built photo search over 55M+ images that answers in under 3 seconds, using image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
		],
	},
	formfactor: {
		short: "Automation Software Engineer Intern",
		questions: ["Has he written C# before?","What did he build with LLMs?"],
		matches: [
			{
				asked: "Strong programming skills in at least one object-oriented language (C# or Python).",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Interest in using LLM APIs to build practical engineering tools.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English and flags mistakes before manufacturing, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Strong analytical, debugging and problem-solving skills.",
				did: "Measured 24,000 agent traces in AgentGym and raised task success 38% over the base agent.",
				item: "agentgym",
			},
		],
	},
	'forward-networks': {
		short: "Java Backend Intern",
		questions: ["Has he worked with Java and SQL databases?","What has he shipped to real users?"],
		matches: [
			{
				asked: "Proficiency and experience in at least one of the following programming languages: Java, C++, or Python, with a preference for Java.",
				did: "At Scale AI he audited AI-written code in 4 languages, including Java, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Familiarity with relational databases and SQL.",
				did: "At iA Financial Group he rebuilt payroll processing as a Python/C# pipeline over SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.",
				item: "ia-financial",
			},
			{
				asked: "contribute to meaningful, production-ready features",
				did: "At Shopify he took Shop App's photo search from his hackathon win into the app, with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	'global-lending-services': {
		short: "Software Developer",
		questions: ["Has he worked with SQL and C# in a financial setting?","Has he built monitoring and alerts for production systems?"],
		matches: [
			{
				asked: "Develop server-side code for high-volume web-based applications",
				did: "At Shopify he built the image-matching engine behind Shop App's photo search, which searches 55M+ images in under 3 seconds, and shipped the feature to 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Use object-oriented programming languages (Python, C#, Java, etc.) to create robust, scalable, automation solutions to save time and resources and/or increase profitability",
				did: "At iA Financial Group he rebuilt payroll processing as an automated pipeline in Python and C#, and cut payroll processing time 87% for 17,000+ weekly salaries.",
				item: "ia-financial",
			},
			{
				asked: "Develop performance monitoring tools, troubleshoot, and debug existing systems",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	goaly: {
		short: "Applied AI Engineer Intern",
		questions: ["Has he trained or fine-tuned models, or only used them?","How does he measure whether an AI agent is working?"],
		matches: [
			{
				asked: "Create agentic systems and applications, including agent harnesses, tool use, workflows, memory, and multi-step execution.",
				did: "He built AgentGym, which logs every step of an agent's runs and learns from its failures; task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Design evaluations, datasets, and feedback loops to measure model and agent performance, diagnose failures, and guide iteration.",
				did: "At Scale AI he built 200+ coding tasks as AI training data, writing problems and ranking model answers, and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
			{
				asked: "A track record of turning ideas into working systems quickly, measuring results, and iterating.",
				did: "He built Cherry Blossom, an AI agent that designs circuit boards from plain English and flags mistakes before manufacturing, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	hitachi: {
		short: "Software Analyst Intern",
		questions: ["Has he written C++?","Has he found and fixed bugs in other people's code?"],
		matches: [
			{
				asked: "Implement real-time systems in C and C++.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Analyze defect reports, implement corrections, and review resolutions.",
				did: "Reviewed AI-written code in 4 languages, including C++, catching bugs, test gaps and Git issues at Scale AI.",
				item: "scale-ai",
			},
			{
				asked: "Develop scripts using various programming languages, such as Perl and Python.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries at iA Financial Group, with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	hypercubic: {
		short: "Backend Engineer Intern",
		questions: ["What has he built with AI agents?","Has he written production backend code?"],
		matches: [
			{
				asked: "Ship AI-driven features end to end, from model interaction to user-facing workflows.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "You have built complex agentic products or infrastructure.",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "You have a bias for action and a track record of working in fast-paced environments with urgency.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	intact: {
		short: "Rating Systems Programmer",
		questions: ["How did he price used cars against similar listings?","Has he worked on payroll or finance systems?"],
		matches: [
			{
				asked: "programming, modifying and debugging algorithms related to pricing and underwriting",
				did: "Built the Used-Car Deal Finder, which prices each listing against similar local ones to find underpriced cars; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "ensure data is accurate and valid",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline, and found a critical privacy flaw in a database review.",
				item: "ia-financial",
			},
			{
				asked: "Engage in every phase of the project to guarantee its successful completion by working closely with users",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	'intel-app-dev': {
		short: "Software Application Engineer",
		questions: ["Has he built internal tools used by non-engineers?","What C# and SQL work has he done?"],
		matches: [
			{
				asked: "Experience or coursework in C#, React, and SQL development",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Design, develop, test, and debug software applications across the full application stack",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Collaborate with internal customers and partners to gather requirements, identify business needs, and analyze existing processes.",
				did: "Built a document workflow app used by 10+ immigration law firms, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	intelliguard: {
		short: "Full-Stack Engineer",
		questions: ["Has he worked with C# and databases?","What has he shipped to real users?"],
		matches: [
			{
				asked: "A working knowledge of C# or a similar object-oriented language (Java, Kotlin, TypeScript).",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Exposure to a frontend framework (Angular preferred; React or Vue experience counts too).",
				did: "He built Cherry Blossom, a React and TypeScript web app where an AI agent designs circuit boards from plain English, with 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Professional experience, an internship, or substantial project work building full-stack applications.",
				did: "Took Shop App's photo search from his Shopify hackathon win to 20M+ users, with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	keysight: {
		short: "Machine Learning Engineer Intern",
		questions: ["How did he measure the 38% gain in AgentGym?","What C++ work has he shipped?"],
		matches: [
			{
				asked: "Develop, train, and evaluate deep learning models for Keysight design, test, and measurement applications.",
				did: "Built NeuroVision, a PyTorch pipeline over 20,000+ neural response signals per second that predicts how an audience responds to a video.",
				item: "neurovision",
			},
			{
				asked: "Hands-on experience training and evaluating deep learning models in PyTorch.",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Proficiency in Python and C++ with solid software engineering practices (Git, testing, modular design).",
				did: "His security-feature PR was merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	'liberty-university': {
		short: "Software Developer",
		questions: ["Has he worked in C# or Java?","What has he built that real users depend on?"],
		matches: [
			{
				asked: "Internship or coursework experience in software development is required.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, searching 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "at least one programming language (e.g., C# or Java)",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Write clean, efficient code and participate in code reviews to ensure quality standards are maintained",
				did: "Built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
		],
	},
	'mackenzie-quant': {
		short: "Quant Developer Intern",
		questions: ["What data pipelines has he built in Python?","Does he have any finance or trading experience?"],
		matches: [
			{
				asked: "Active programming proficiency, with fluency in Python",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries by rebuilding it as an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Help monitor, troubleshoot, and improve live production processes, gaining exposure to real-world systems at scale",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Participate actively in a modern software development environment, including version control, testing, and code review",
				did: "At Scale AI he built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages for bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	'motorola-gatineau': {
		short: "Software Engineer Co-op",
		questions: ["Has he built dashboards and alerts?","What CI/CD tools has he used?"],
		matches: [
			{
				asked: "implement dashboards",
				did: "Turned 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts at Shopify, and wrote runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience of working in a CI/CD environment (Continuous Integration/Continuous Delivery).",
				did: "Built CI/CD pipelines with Buildkite and Yarn at iA Financial Group, so changes were built, tested and shipped automatically.",
				item: "ia-financial",
			},
			{
				asked: "Basic networking understanding.",
				did: "Moved Shopify's internal services from HTTP/1 to gRPC, cutting internal request latency 10x, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
		],
	},
	multiverse: {
		short: "Machine Learning Intern",
		questions: ["Has he trained or fine-tuned models himself?","How strong is his Python and PyTorch?"],
		matches: [
			{
				asked: "Background in machine learning, both theoretical and practical.",
				did: "His AgentGym framework, built on Hindsight Experience Replay and DPO, raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Tackle high value open problems from industry.",
				did: "At Shopify he built the image-matching engine behind Shop App's photo search, using image embeddings and vector search over 55M+ images in under 3 seconds; the feature reached 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Collaborate with quantum experts to design and implement new machine learning models.",
				did: "He built NeuroVision, a multimodal PyTorch pipeline that handles 20,000+ neural response signals per second to predict how an audience responds to a video.",
				item: "neurovision",
			},
		],
	},
	'rbc-ml': {
		short: "Machine Learning Software Engineer co-op",
		questions: ["Has he trained or shipped machine learning models, and in what frameworks?","Has he worked with large datasets or distributed tools like Spark?"],
		matches: [
			{
				asked: "Extending prototypes into fully functional, polished solutions ready for internal and/or external use",
				did: "He took Shop App's photo search from his hackathon win into the app, reaching 20M+ users, with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with Deep Learning packages such as Tensorflow, Theano, Keras and PyTorch is an asset",
				did: "He built NeuroVision, a multimodal PyTorch pipeline that runs over 20,000+ neural response signals per second to predict how an audience responds to a video.",
				item: "neurovision",
			},
			{
				asked: "Building machine learning-based software solutions for solving important problems",
				did: "He built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'rbc-montreal': {
		short: "Technology & Operations Software Developer",
		questions: ["What has he shipped on iOS and Android?","How does he test his code?"],
		matches: [
			{
				asked: "develop, troubleshoot, enhance, and document components",
				did: "On Shopify's Infrastructure Security team he cut internal request latency 10x by moving services to gRPC and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Create and review technical design documents",
				did: "At Shopify he and another intern wrote the design docs at the start of photo search, then shipped it in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Conduct thorough unit testing, often developing and leveraging automated unit testing frameworks",
				did: "He rebuilt the Used-Car Deal Finder (2,000+ users) as a Go crawler and a Rust pricing engine on Cloudflare Workers, with tests in Go and Rust.",
				item: "used-car-deal-finder",
			},
		],
	},
	'rbc-wealth': {
		short: "Summer Technology/Developer",
		questions: ["Has he worked on banking or finance systems?","How much Java and SQL has he used?"],
		matches: [
			{
				asked: "Experience in SQL, C#, Java, NodeJS, Python, and Microsoft technologies can be beneficial",
				did: "At iA Financial Group he rebuilt payroll processing as an automated Python/C# pipeline and found a critical privacy flaw in a database review, cutting payroll processing time 87% for 17,000+ weekly salaries.",
				item: "ia-financial",
			},
			{
				asked: "Contribute to the development and enhancement of new and existing web applications.",
				did: "He built Cherry Blossom, an AI agent that designs circuit boards from plain English with a TypeScript backend on Convex, and it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Monitoring and improving the availability of our software solutions and data integration batch jobs.",
				did: "At Shopify he turned 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	roche: {
		short: "Sequencing Software Intern",
		questions: ["Has he worked on services that talk to each other?","What Java has he written?"],
		matches: [
			{
				asked: "Experience with micro-services architecture, messaging, multi-threading.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC at Shopify, and got a security-feature PR merged into Redpanda's open-source C++ code for the data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Familiarity with database management using Postgres or other relational database.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Participate in design and code reviews to ensure adherence to architecture, coding standards and best practices.",
				did: "Reviewed AI-written code in 4 languages at Scale AI, and built 200+ coding tasks as AI training data.",
				item: "scale-ai",
			},
		],
	},
	'tools-for-humanity': {
		short: "Software Engineering Fellow",
		questions: ["What has he shipped to millions of users?","Can he work on-site in San Francisco full-time?"],
		matches: [
			{
				asked: "take on real responsibility",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "contribute to products at global scale",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, now at 2,000+ monthly users including people at Tesla, Microsoft, LEGO and Plaid.",
				item: "cherry-blossom",
			},
			{
				asked: "builders early in their careers",
				did: "Built the Used-Car Deal Finder as a Go crawler and a Rust pricing engine on Cloudflare Workers, now at 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'topline-pro': {
		short: "Associate Software Engineer",
		questions: ["What has he built with LLMs and AI agents?","Has he worked in React and TypeScript?"],
		matches: [
			{
				asked: "You've built and shipped something end to end",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English: 2,000+ monthly users, including people at Tesla, Microsoft, LEGO and Plaid, and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "You've built something that calls a model API, or you want to learn how to make AI features reliable.",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "You'll ship real features to thousands of service pros",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	'western-alliance': {
		short: "Software Engineer",
		questions: ["Has he worked with C# and SQL?","How does he handle monitoring and on-call?"],
		matches: [
			{
				asked: "Design, develop, test, and maintain reliable and secure applications using C#, ASP.NET, the .NET framework, SQL Server, APIs, Playwright, and Angular.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Implement observability using logs, metrics, traces, alerts, and business telemetry so system health, failed transactions, deployment outcomes, and application performance can be measured and acted upon.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Working knowledge of Angular or React, TypeScript, REST, HTML, CSS, and JavaScript.",
				did: "Built Cherry Blossom in TypeScript and React, with a TypeScript backend on Convex: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	squarepoint: {
		short: "Software Developer Intern",
		questions: ["Has he written C++ or Rust?","What did he do with Linux at Shopify?"],
		matches: [
			{
				asked: "Independent programming projects in Python or C++",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Knowledge of Unix systems",
				did: "Worked in Linux and Bash every day at Shopify, finding files, writing scripts, and using kubectl to get into Kubernetes pods.",
				item: "shopify-infra-security",
			},
			{
				asked: "a project that has a visible impact on the business",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries at iA Financial Group, with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	'td-ai': {
		short: "Associate Software Engineer",
		questions: ["What AI agents has he built and shipped?","Has he worked with Angular and Azure?"],
		matches: [
			{
				asked: "AI-powered solutions across Procurement, Human Resources, and Legal technology platforms",
				did: "Built an AI document workflow used by 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Generative AI, prompt engineering, AI agents, and intelligent automation",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Working across Python, React, Angular, REST APIs, cloud services, and Generative AI technologies",
				did: "Built Cherry Blossom, an AI agent on TypeScript and React with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	mouser: {
		short: "Software Engineer Intern",
		questions: ["Has he worked on an ecommerce product at scale?","What testing has he done on real projects?"],
		matches: [
			{
				asked: "Collaboratively design and develop solutions, applications, and services which drive Mouser’s ecommerce platform.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users at Shopify, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Knowledge of web front-end technologies such as JavaScript, React, HTML5, CSS, LESS/SASS, or Bootstrap.",
				did: "Built Cherry Blossom in TypeScript and React, where an AI agent designs circuit boards from plain English for 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Understanding of RESTful service design, APIs, and microservice architecture.",
				did: "Cut internal request latency 10x at Shopify by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	sinclair: {
		short: "Associate Engineer",
		questions: ["Has he built and run cloud services with Terraform?","What AI features has he shipped to real users?"],
		matches: [
			{
				asked: "Build and operate cloud services using CI/CD and Infrastructure-as-Code (IaC) practices.",
				did: "At Shopify he moved internal services from HTTP/1 to gRPC, which cut internal request latency 10x, and wrote Terraform to manage infrastructure as code.",
				item: "shopify-infra-security",
			},
			{
				asked: "Design and build proof-of-concepts (POCs) for new content-delivery methods, including AI-assisted features such as automated content tagging, summarization, search, and personalization.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "Hands-on experience with AI/ML concepts or tools — for example, calling LLM APIs (OpenAI, Anthropic, etc.), retrieval-augmented generation (RAG), vector databases, prompt engineering, or basic ML model integration.",
				did: "Built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: "architecture-rag-agent",
			},
		],
	},
	hpe: {
		short: "AI-Assisted Development Intern",
		questions: ["How does he check AI-written code before trusting it?","Has he worked in systems code like C++ or Rust?"],
		matches: [
			{
				asked: "questioning and verifying AI-generated suggestions rather than simply accepting them",
				did: "At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Understanding and modifying a production-scale codebase.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Measuring performance and scale and comparing results across configurations or implementations.",
				did: "AgentGym raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	homedepot: {
		short: "Software Engineering Intern",
		questions: ["What has he built in React and TypeScript?","Has he worked with product managers and designers?"],
		matches: [
			{
				asked: "create secure, reliable, scalable software solutions",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Previous experience working in group environments or utilizing paired programming",
				did: "Built Shop App's photo search with another intern, PMs, designers and help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "HTML, CSS, JavaScript, AngularJS, ReactJS",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, in TypeScript and React: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'hpe-cloud': {
		short: "Cloud Developer Intern",
		questions: ["Has he worked with gRPC and message queues like Kafka?","What AI agent tools has he built with MCP?"],
		matches: [
			{
				asked: "Build and expose tools that AI agents consume (for example, via the Model Context Protocol), and apply LLMs where they add value.",
				did: "Built an MCP server that combines GraphRAG and vector search over 500K+ building-code and permit nodes for an AI agent that generates floor plans.",
				item: "linea",
			},
			{
				asked: "Read and reason over service contracts (gRPC / Protocol Buffers) and existing multi-service codebases.",
				did: "Moved internal services from HTTP/1 to gRPC at Shopify, which cut internal request latency 10x.",
				item: "shopify-infra-security",
			},
			{
				asked: "Work with event-driven systems and message queues; correlate state across multiple services.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	netic: {
		short: "Forward Deployed Engineer",
		questions: ["How does the hotel voice agent work?","Has he worked directly with customers?"],
		matches: [
			{
				asked: "Hands-on experience with LLM, TTS and speech APIs",
				did: "Built Hotel Jaro's front-desk voice agent with Whisper for speech to text, ElevenLabs for the voice and Twilio for calls: 1,000+ guest calls handled.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Work directly with enterprise stakeholders to map workflows and deploy our product",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Build reliable systems that support thousands of concurrent interactions with strong performance.",
				did: "Took Shop App's photo search to 20M+ users, searching 55M+ images in under 3 seconds with image embeddings and vector search.",
				item: "shopify-visual-search",
			},
		],
	},
	'netic-product': {
		short: "Product Software Engineer",
		questions: ["What has he shipped to real users?","Has he worked directly with customers?"],
		matches: [
			{
				asked: "Work closely with our customers to understand workflows, gather feedback, and turn pain points into features that stick.",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Comfortable with React, TypeScript, Python; experience with databases and cloud infrastructure.",
				did: "Built Cherry Blossom in TypeScript and React with a Convex backend: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Design, code, and ship full-stack features for Netic's AI platform.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	festfoods: {
		short: "Junior Software Engineer",
		questions: ["Has he worked in C# and .NET?","What has he built for mobile apps?"],
		matches: [
			{
				asked: "Experience with languages such as JavaScript/TypeScript (React, Node.js), Python, Java, or C# is highly valued.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "responsive web applications, native mobile experiences, and internal microservices",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Exposure to cloud platforms (like Google Cloud Platform) and data concepts is a plus.",
				did: "Found and fixed a firewall misconfiguration affecting 75+ Google Cloud resources, including systems supporting the CEO's office, at Shopify.",
				item: "shopify-infra-security",
			},
		],
	},
	alliedconsultants: {
		short: "Junior Developer",
		questions: ["Has he worked with C# and .NET in a real job?","Has he built document or workflow systems for business clients?"],
		matches: [
			{
				asked: "Basic understanding of programming languages such as C#, .NET, SQL, or JavaScript",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated C#/.NET and Python pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Exposure to document management systems or enterprise content management platforms",
				did: "He built a Form.io document workflow used by 10+ law firms that processed 10,000+ documents.",
				item: "law-firm-workflow",
			},
			{
				asked: "Assist in evaluating emerging AI trends, tools, and vendor solutions against defined business use cases",
				did: "Scoped a building-code AI agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
		],
	},
	tiktok: {
		short: "ML Engineer Intern",
		questions: ["How did he measure the 38% gain in AgentGym?","How did he keep photo search under 3 seconds at 55M+ images?"],
		matches: [
			{
				asked: "Experience in and good theoretical grounding in machine learning concepts and techniques.",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Experience in one or more of the following frameworks: Tensorflow/PyTorch/MXNet, etc",
				did: "Built NeuroVision, a multimodal PyTorch pipeline that handles 20,000+ neural response signals per second.",
				item: "neurovision",
			},
			{
				asked: "Familiar with Ads system, recommendation, searching, ranking, etc.",
				did: "Built photo search for Shop App that matches each photo across 55M+ images in under 3 seconds, using image embeddings and vector search.",
				item: "shopify-visual-search",
			},
		],
	},
	'planet-labs': {
		short: "Enterprise AI Intern",
		questions: ["What AI agents has he built and shipped?","How does he measure whether an agent works?"],
		matches: [
			{
				asked: "design, build, and deploy production-ready intelligent agents used daily by hundreds of colleagues across the company",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Design automated evaluation benchmarks to assess response accuracy, hallucination rates, and prompt injection resilience.",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Partner with business teams, IT, and SWE's to gather requirements, iterate on agent outputs, and conduct user testing.",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	'bnsf-railway': {
		short: "Full Stack Software Engineer",
		questions: ["How did he build the Grafana dashboards and alerts?","Has he shipped full-stack products to real users?"],
		matches: [
			{
				asked: "Familiarity with observability stacks (e.g., Prometheus, Grafana, OpenTelemetry)",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with secure coding practices",
				did: "Fixed a firewall misconfiguration affecting 75+ Google Cloud resources and got a security-feature PR merged into Redpanda's open-source C++ code.",
				item: "shopify-infra-security",
			},
			{
				asked: "Familiarity with frameworks like React, Angular, Node.js, Spring Boot",
				did: "Built Cherry Blossom in TypeScript and React, with a Convex backend: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	truelogic: {
		short: "Junior Back-End Engineer",
		questions: ["How did he use C# at iA Financial?","What did he change moving services from HTTP/1 to gRPC?"],
		matches: [
			{
				asked: "Foundational knowledge of C# and .NET",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Basic knowledge of SQL and relational databases",
				did: "At iA Financial Group he found a critical privacy flaw in a database review and helped fix it, protecting 10,000+ clients' data.",
				item: "ia-financial",
			},
			{
				asked: "Familiarity with web applications, HTTP, and REST APIs",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	'zotec-partners': {
		short: "Software Engineer I",
		questions: ["Has he used C# and .NET at work?","How did he work with other engineers at Shopify?"],
		matches: [
			{
				asked: "Harness big data to provide insights and make healthcare billing easier to understand",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "developed solutions in C#, Python or Java",
				did: "Built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages: Python, JavaScript/React, Java, C++.",
				item: "scale-ai",
			},
			{
				asked: "Collaborate with other engineers to learn and share knowledge of modern development techniques",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	alayacare: {
		short: "Fullstack Developer Intern",
		questions: ["Has he built Python web services?","Has he shipped full-stack products to real users?"],
		matches: [
			{
				asked: "Familiarity with at least one programming language (e.g., Python, TypeScript, JavaScript, or similar).",
				did: "Wrote the Python and FastAPI services behind an AI form workflow that 10+ law firms use, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Interest in developing yourself as a full stack developer as you’ll implement in both Front-End and Back-End code.",
				did: "Built Cherry Blossom in TypeScript and React, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Highly motivated to learn development tools and workflows such as Git, CI/CD pipelines, and Docker.",
				did: "At iA Financial Group he built CI/CD pipelines with Buildkite and Yarn, so changes were built, tested and shipped automatically.",
				item: "ia-financial",
			},
		],
	},
	'entrust-ai-1': {
		short: "AI Software Developer",
		questions: ["How did he build the MCP server?","Has he built multi-agent systems?"],
		matches: [
			{
				asked: "Create backend scripts utilizing MCP to support data-driven functionalities",
				did: "Built an MCP server that searches 500K+ building-code and permit nodes with GraphRAG and vector search.",
				item: "linea",
			},
			{
				asked: "Design AI workflows incorporating both single-agent, multi-agent and agentic architectures",
				did: "Built AgentGym, a self-improving agent framework that works with AutoGen and CrewAI and raised task success 38% over the base agent.",
				item: "agentgym",
			},
			{
				asked: "Strong experience with Python, C#, Typescript",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group, and built Cherry Blossom in TypeScript and React.",
				item: "ia-financial",
			},
		],
	},
	'bland-ai': {
		short: "Internal platform engineer",
		questions: ["Has he built internal tools that replaced a manual process?","Does he work in TypeScript and Python?"],
		matches: [
			{
				asked: "Integrate internal and external systems, automate workflows, and eliminate repetitive manual work.",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "You're comfortable building APIs, backend services, and applications, and working with databases.",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "You've shipped: You have 1+ years of professional software engineering experience, or equivalent experience building, deploying, and maintaining substantial technical projects.",
				did: "He built a document workflow used by 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	'neurohire-ai': {
		short: "Software Engineer",
		questions: ["Has he built and run backend services at scale?","Is he finishing his M.Sc. while working full-time?"],
		matches: [
			{
				asked: "Proficiency in at least one programming language such as Python, Java, JavaScript, C++, or C#.",
				did: "Built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages: Python, JavaScript/React, Java, C++.",
				item: "scale-ai",
			},
			{
				asked: "Develop and maintain backend services, APIs, and application components.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Optimize application performance, reliability, and scalability.",
				did: "Built photo search over 55M+ images in under 3 seconds and took it from his hackathon win to 20M+ Shop App users.",
				item: "shopify-visual-search",
			},
		],
	},
	tennr: {
		short: "Associate FDE",
		questions: ["How did he build the law-firm workflow?","Has he worked directly with customers?"],
		matches: [
			{
				asked: "Motivated by solving real-world operational challenges, not just writing code",
				did: "Built an AI document workflow for immigration law firms that 10+ firms use, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Comfortable asking questions, working cross-functionally, and engaging externally with customers",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "You should be able to ramp quickly on complex systems and adapt as new tools are introduced",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	rescale: {
		short: "Agent Platform Intern",
		questions: ["How does he use AI agents when building software?","Has he measured how well an agent works?"],
		matches: [
			{
				asked: "Coursework or outside projects where you developed a substantial software system with AI agents assisting in the process",
				did: "Built Shop App's photo search for 20M+ users in 6 weeks, running a team of AI agents that tested approaches overnight in a sandbox.",
				item: "shopify-visual-search",
			},
			{
				asked: "You are already using AI to solve hard technical problems and have a strong working knowledge of agentic workflows",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Familiarity with Go, Java or Python",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'tmobile-summer-site': {
		short: "SRE Intern",
		questions: ["How has he built dashboards and alerts?","Has he worked on production reliability?"],
		matches: [
			{
				asked: "Build and enhance observability capabilities, including dashboards, alerts, health indicators, and actionable reliability insights.",
				did: "Built 9 Grafana dashboards and 50+ alerts from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Develop automation and AI-enabled SRE solutions that reduce operational toil",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Prototype intelligent remediation and self-healing capabilities to accelerate incident detection, diagnosis, and recovery.",
				did: "Built AgentGym, a self-improving agent framework that logs every step of every run and learns from failures, raising task success 38% over the base agent.",
				item: "agentgym",
			},
		],
	},
	'apex-analytix': {
		short: "Application Developer Intern",
		questions: ["Has he worked in C#/.NET?","How does he test his code?"],
		matches: [
			{
				asked: "Develop and maintain features in C#/.NET",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Build and refine web UIs using HTML/CSS/JavaScript",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, in TypeScript and React: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Familiarity with Git (clone, branch, commit, pull request)",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	'carmax-ai': {
		short: "Software & AI Intern",
		questions: ["How did he build the hotel voice agent?","How does he use AI coding tools day to day?"],
		matches: [
			{
				asked: "the systems that power customer interactions across voice, web, and chat",
				did: "Built a voice AI agent for Hotel Jaro's front desk that handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Foundational knowledge of software development using languages such as Python, JavaScript, Java, or C#",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Interest in artificial intelligence and generative AI",
				did: "Built Shop App's photo search for 20M+ users in 6 weeks, running a team of AI agents that tested approaches overnight in a sandbox.",
				item: "shopify-visual-search",
			},
		],
	},
	'cme-group': {
		short: "Applied AI Research Intern",
		questions: ["How does AgentGym learn from failed runs?","Has he worked with embeddings and vector search?"],
		matches: [
			{
				asked: "Strong proficiency in Python and modern ML/AI frameworks",
				did: "Built AgentGym, a self-improving agent framework with Hindsight Experience Replay and DPO: +38% task success over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "through rapid prototyping and empirical validation",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with cloud and ML platform infrastructure",
				did: "Fixed a firewall misconfiguration affecting 75+ Google Cloud resources and cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	't-mobile': {
		short: "FinTech Software Engineer Intern",
		questions: ["How did he move Shopify services from HTTP/1 to gRPC?","Has he worked on financial or payroll systems?"],
		matches: [
			{
				asked: "Assist in designing, developing, and testing backend services and REST APIs supporting FinTech applications and partner integrations.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC at Shopify.",
				item: "shopify-infra-security",
			},
			{
				asked: "Collaborate with engineers to investigate application issues, analyze logs, troubleshoot defects, and improve system reliability.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Own a well-defined summer engineering project from requirements and design through implementation, testing, and final demonstration, with mentorship from the FinTech engineering team.",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	'duly-health-and-care': {
		short: "Data Engineer",
		questions: ["Has he built data pipelines?","What SQL and database work has he done?"],
		matches: [
			{
				asked: "Build, test, and maintain batch and incremental data pipelines",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Implement data quality rules, validation checks, and alerting within pipelines",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with Git and CI/CD practices beneficial",
				did: "Shipped changes at Shopify through a Buildkite CI/CD pipeline with canary deployments.",
				item: "shopify-infra-security",
			},
		],
	},
	'university-of-chicago': {
		short: "AI Mobile Software Engineer",
		questions: ["Has he built a mobile app with vision models?","How does he test model output quality?"],
		matches: [
			{
				asked: "Full-stack web or mobile development experience, including responsive interfaces for mobile devices.",
				did: "Rebuilt a photo-text translator as an Android app in Kotlin with on-device ML Kit.",
				item: "translator-ai",
			},
			{
				asked: "Integrate and maintain large language model API calls supporting vision-based assessment tasks",
				did: "Built photo search over 55M+ images in under 3 seconds with image embeddings, vector search, and a self-hosted LLM writing 7 search queries per photo.",
				item: "shopify-visual-search",
			},
			{
				asked: "the evaluation infrastructure used to benchmark model outputs against expert human assessment",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'alarm-com': {
		short: "Android Software Engineer",
		questions: ["Has he written Android code in Kotlin?","What did he ship at Shopify on mobile?"],
		matches: [
			{
				asked: "Experience with Kotlin or Java and solid object-oriented programming fundamentals.",
				did: "Rebuilt Translator-AI, which translates the text inside any photo, as an Android app in Kotlin with on-device ML Kit.",
				item: "translator-ai",
			},
			{
				asked: "You will ship real features to millions of users early in your tenure",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Strong problem-solving skills and comfort working in unfamiliar areas of a codebase.",
				did: "Fixed a firewall misconfiguration affecting 75+ Google Cloud resources and got a security-feature PR merged into Redpanda's open-source C++ code.",
				item: "shopify-infra-security",
			},
		],
	},
	trinzic: {
		short: "Flight Software and Computer Vision",
		questions: ["Has he worked with PyTorch and neural networks?","What C++ has he shipped?"],
		matches: [
			{
				asked: "Proficiency in one or more programming languages, such as CUDA, C++, Python, or Java.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Understanding of neural networks and deep learning concepts",
				did: "NeuroVision runs a multimodal PyTorch pipeline over 20,000+ neural response signals per second to predict how an audience responds to a video.",
				item: "neurovision",
			},
			{
				asked: "Internship experience in software development, preferably in a Linux environment.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	'oracle-core-infrastructure': {
		short: "Core Infrastructure Engineer",
		questions: ["Has he worked on distributed systems or on-call?","Can he relocate to Nashville?"],
		matches: [
			{
				asked: "Builds telemetry, alerts, and runbook-driven procedures",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Troubleshoot, debug, and optimize systems for performance and reliability.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Implements and optimizes components within existing distributed systems under guidance.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	snap: {
		short: "Augmented Reality Engineer",
		questions: ["Has he built native iOS or Android apps?","What C++ has he shipped?"],
		matches: [
			{
				asked: "Experience integrating with native/OS services, system-level features, and platform APIs.",
				did: "Wrote Shop App's photo search clients in Swift and Kotlin and shipped it on iOS and Android to 20M+ Shop App users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Demonstrated ability to build performant real-time applications on resource-constrained devices.",
				did: "Rebuilt Translator-AI as an Android app in Kotlin where Google's ML Kit reads, detects the language of and translates the text in a photo on the phone.",
				item: "translator-ai",
			},
			{
				asked: "Experience partnering with platform, infrastructure, or systems teams to influence API design and service capabilities.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	pathward: {
		short: "Software Engineer I",
		questions: ["Has he worked on financial or payroll systems?","Does he have experience in C# and .NET?"],
		matches: [
			{
				asked: "Reviews, modifies, enhances, and maintains existing systems by fixing issues, remediating security vulnerabilities, and improving system performance.",
				did: "Fixed a firewall misconfiguration affecting 75+ Google Cloud resources and cut internal request latency 10x at Shopify.",
				item: "shopify-infra-security",
			},
			{
				asked: "1 year of professional software design and development experience or a software development internship preferred.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries at iA Financial Group, with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Effectively work within a team environment",
				did: "Shipped Shop App photo search to 20M+ users with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	gauntlet: {
		short: "Quant Developer",
		questions: ["What is his fractal trading research project?","How does he price a car against the market?"],
		matches: [
			{
				asked: "Experience in high-performing technical environments",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "validating quantitative assumptions against real-world datasets",
				did: "Built a price engine that compares each car with similar local listings to find its usual price, and used it to buy a $18,000 RAV4 he sold a week later for $24,500.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Strong foundations in mathematics, statistics, probability, optimization, and simulation",
				did: "Was a teaching assistant at Laval in Probability & Statistics, helping 500+ students.",
				item: "laval-ta",
			},
		],
	},
	amdocs: {
		short: "Java and Linux graduate engineer",
		questions: ["Where has he used Java at work?","Has he worked with Linux and shell scripts?"],
		matches: [
			{
				asked: "Knowledge of Unix/Linux environments and Shell scripting.",
				did: "At Shopify he worked in Linux and Bash day to day: finding files, writing scripts, and using kubectl to get into Kubernetes pods.",
				item: "shopify-infra-security",
			},
			{
				asked: "Familiarity with Oracle databases - SQL",
				did: "At iA Financial he built a payroll pipeline over SQL and MongoDB data, and caught a critical privacy flaw in a separate database review.",
				item: "ia-financial",
			},
			{
				asked: "Solid understanding of Java fundamentals and software development concepts.",
				did: "At Scale AI he audited AI-written code in Python, JavaScript/React, Java and C++, flagging bugs, code quality, tests and Git issues.",
				item: "scale-ai",
			},
		],
	},
	'baseten-fde': {
		short: "Forward Deployed Engineer",
		questions: ["What has he built directly for customers?","Has he built and measured AI agents in Python?"],
		matches: [
			{
				asked: "Drive customer impact by designing, implementing, and deploying Baseten solutions end-to-end",
				did: "Built and shipped a voice AI agent for a hotel's front desk: 1,000+ guest calls, 80% of them handled with no staff.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Familiarity with AI/ML pipelines and the lifecycle of ML model development and deployment.",
				did: "Built AgentGym, a self-improving agent framework in Python: task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Deliver with velocity: turn vague objectives into clear specs and well-defined PoCs",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, shipped in 6 weeks with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	nakisa: {
		short: "Software Developer",
		questions: ["Has he written Java and C# in a real job?","How did he build search over 55M+ images?"],
		matches: [
			{
				asked: "Design, develop, and maintain backend services and their corresponding frontend components.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with data engineering tools such as Apache Kafka, Apache Airflow, Elasticsearch, or Apache Flink.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Develop and integrate AI-enabled features, such as intelligent automation and predictive or generative AI capabilities, into Nakisa's products.",
				did: "Built a voice AI agent for a hotel's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
		],
	},
	'drw-ai-platform': {
		short: "AI Platform Engineer",
		questions: ["How did he build the AgentGym proxy?","What has he monitored with Grafana alerts?"],
		matches: [
			{
				asked: "Familiarity with API gateways, proxy configuration, or distributed system networking.",
				did: "Built AgentGym's proxy, which every agent model call goes through and which logs every step of every run.",
				item: "agentgym",
			},
			{
				asked: "Hands-on experience with API design, integration, and platform/cloud engineering concepts.",
				did: "Cut internal request latency 10x at Shopify by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Strong backend programming experience, specifically in Go and/or Python.",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine on Cloudflare Workers, now with 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'salesforce-role': {
		short: "Software Engineer",
		questions: ["How did he get photo search to 20M+ users?","What has he built on top of LLMs?"],
		matches: [
			{
				asked: "makes decisions across the LLM pipeline, infrastructure, backend, and UX",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, with image embeddings, vector search and a self-hosted LLM matching 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "excited about pushing LLMs to their limits",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "scope your own work, think about the customers, and own your decisions",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, now at 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	procore: {
		short: "Forward Deployed Engineer",
		questions: ["Has he deployed AI agents for real customers?","How did he build the law-firm workflow?"],
		matches: [
			{
				asked: "Hands-on experience building and shipping production solutions with Large Language Models (LLMs)",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Partner directly with customer teams and leadership to uncover operational bottlenecks",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Design, build, and optimize scalable, LLM-powered agentic workflows",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	'flexspring-ai-model-training': {
		short: "AI Model Training",
		questions: ["How did he make AgentGym's agents improve?","Has he automated payroll or HR-style data work?"],
		matches: [
			{
				asked: "Translate business requirements into effective AI workflows.",
				did: "Built an AI document workflow for immigration law firms: 10+ firms use it, 10,000+ documents processed, about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Organize, preprocess, and manage datasets to optimize AI training.",
				did: "Built AgentGym, a self-improving agent framework: task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Strong foundation in software architecture and business logic principles.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries at iA Financial Group with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	'sony-pictures-associate-infrastructure': {
		short: "Infrastructure Developer",
		questions: ["Has he worked in Linux and Kubernetes?","How did he work with non-technical users?"],
		matches: [
			{
				asked: "Experience developing in a Linux/UNIX environment and with version control systems such as Git.",
				did: "Worked in Linux and Bash at Shopify: finding files, writing scripts, and using kubectl to get into Kubernetes pods.",
				item: "shopify-infra-security",
			},
			{
				asked: "Working knowledge of at least one programming language, ideally Python, and the ability to pick up other languages as projects require.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Help gather and understand user workflows by talking with artists and production staff.",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
		],
	},
	'baseten-billing-internal-tooling': {
		short: "Billing & Internal Tooling",
		questions: ["Has he built workflows that handle money or payroll?","What internal tools has he built for customers?"],
		matches: [
			{
				asked: "Experience with billing systems or building internal tools",
				did: "Built a document workflow used by 10+ immigration law firms: 10,000+ documents processed, about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Deep knowledge of the web stack & databases",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline, and found a critical privacy flaw in a database review protecting 10,000+ clients' data.",
				item: "ia-financial",
			},
			{
				asked: "Drive reliability and operational excellence for revenue-critical workflows: monitoring, alerting, incident response, backfills, and clear runbooks.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'baseten-inference-performance': {
		short: "Inference Performance",
		questions: ["How did he get photo search under 3 seconds over 55M+ images?","Has he served a fine-tuned model in production?"],
		matches: [
			{
				asked: "Experience with one or more general-purpose programming languages, such as Python or C++.",
				did: "His security-feature PR was merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Proficiency in enhancing the performance of software systems, particularly in the context of large language models (LLMs)",
				did: "He built photo search over 55M+ images in under 3 seconds, with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "Profile and optimize inference end to end, from kernel launch overhead and memory layout up to request scheduling, prefill/decode disaggregation, and cache-aware routing.",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	'baseten-partner-platform': {
		short: "Partner Platform Engineer",
		questions: ["Has he built APIs with rate limits?","What AI models has he served in production?"],
		matches: [
			{
				asked: "Comfort working across application code and cloud infrastructure, including debugging behavior that crosses service boundaries.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Model serving or other artificial intelligence (AI) infrastructure used in production.",
				did: "Took Shop App's photo search to 20M+ users, matching each photo across 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience turning requests from customers, partners, or other engineering teams into a defined technical scope.",
				did: "Built AI tools end to end for 4 business clients, including a document workflow now used by 10+ immigration law firms, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	'valsoft-ai-1': {
		short: "AI Engineer",
		questions: ["How did he build the hotel voice agent?","Has he worked with LLMs in production?"],
		matches: [
			{
				asked: "Voice or conversational AI work",
				did: "Built a voice AI agent for a hotel's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "comfort building with LLMs and APIs",
				did: "Built photo search over 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "help build the test calls and checks that tell us whether a release made Sadie better or worse",
				did: "Measured his self-improving agent framework AgentGym: task success rose 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'lyft-android-lyft-urban': {
		short: "Android Software Engineer",
		questions: ["What Android work has he shipped?","Has he used Jetpack Compose?"],
		matches: [
			{
				asked: "Experience with Kotlin",
				did: "Wrote the Android client for Shop App's photo search in Kotlin (Android Studio) and the iOS one in Swift; it shipped to 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with Jetpack Compose, declarative UI development, and creating shared components",
				did: "Rebuilt Translator-AI in 2026 as an Android app in Kotlin, with Jetpack Compose screens and CameraX.",
				item: "translator-ai",
			},
			{
				asked: "Rotate on-call, monitoring deployed code for stability and performance, proactively fixing bugs, and keeping dashboards and alerts up to date",
				did: "Turned 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts at Shopify, and wrote runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'tower-research-intern': {
		short: "Software Developer Intern",
		questions: ["Has he written C++ outside of Redpanda?","What did he do with Linux at Shopify?"],
		matches: [
			{
				asked: "Optimizing systems by using network and systems programming, as well as other advanced techniques to minimize latency",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Knowledge of development languages (including C++, Golang, Java, Python, or Rust)",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Knowledge of SQL and relational databases",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries at iA Financial Group with a Python/C# pipeline working with SQL and MongoDB data.",
				item: "ia-financial",
			},
		],
	},
	'nakisa-platform': {
		short: "Platform Developer",
		questions: ["Has he run monitoring and alerts for live services?","Has he written Java in a real job?"],
		matches: [
			{
				asked: "Help build tools and integrations that improve the monitoring, logging, and visibility of microservices and distributed systems.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Design and optimize APIs, database schemas, and system architectures.",
				did: "Cut internal request latency 10x at Shopify by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Support and help maintain CI/CD pipelines, contributing to a smoother, more reliable build, test, and deployment process.",
				did: "At iA Financial Group he built CI/CD pipelines with Buildkite and Yarn, so changes were built, tested and shipped automatically.",
				item: "ia-financial",
			},
		],
	},
	'horizon-trading-java': {
		short: "Java Developer Intern",
		questions: ["Has he written Java outside school?","How did he build alerts and dashboards at Shopify?"],
		matches: [
			{
				asked: "Tu as de réelles compétences en Java",
				did: "Reviewed AI-written code in 4 languages, Java among them (Python, JavaScript/React, Java, C++), catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "voir les événements importants de la plateforme, recevoir des alertes et utiliser des outils d'investigation",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "apprendre et te perfectionner dans le développement full stack",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'giro-algorithms-operations-research': {
		short: "Algorithms Intern",
		questions: ["How does FlightO find the cheapest trip?","What C++ code has he written?"],
		matches: [
			{
				asked: "De développer de nouvelles fonctionnalités liées aux algorithmes d’optimisation dans les applications.",
				did: "Built FlightO in C++17: an exact search (Held-Karp dynamic programming) that picks the visit order and flight dates that cost the least, in about 20 ms for 8 cities.",
				item: "flighto",
			},
			{
				asked: "Tu aimes et connais bien la programmation orienté objet C++ et la recherche opérationnelle.",
				did: "Got a security-feature PR merged into Redpanda’s open-source C++ code, unblocking Shopify’s data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Tu aimes travailler en équipe et être dans un environnement collaboratif.",
				did: "Took Shop App’s photo search to 20M+ users, built with another intern, PMs, designers and help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'eaton-cpp-intern': {
		short: "C++ developer intern",
		questions: ["What C++ has he written?","Has he worked with C# and .NET?"],
		matches: [
			{
				asked: "Avoir une expérience en programmation C++.",
				did: "Got a security-feature PR merged into Redpanda’s open-source C++ code, unblocking Shopify’s data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Tester les nouvelles fonctionnalités, identifier les risques et proposer des solutions alternatives",
				did: "At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Avoir une connaissance des notions de base sur l'électricité.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'xsolla-junior-frontend-custom': {
		short: "Junior Frontend",
		questions: ["What has he built in React and TypeScript?","How did he monitor photo search at Shopify?"],
		matches: [
			{
				asked: "Hands-on experience with React; working knowledge of TypeScript.",
				did: "Built Cherry Blossom in TypeScript and React, where an AI agent designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "enhance observability through metrics and monitoring tools",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Participate in code reviews",
				did: "Built 200+ coding tasks as AI training data at Scale AI and reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	'tower-research-cpp-newgrad': {
		short: "C++ New Grad Developer",
		questions: ["Has he written C++ outside of coursework?","How fast is his FlightO route search?"],
		matches: [
			{
				asked: "Excellent programming skills in C++, with experience in Python strongly preferred.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Strong foundation in algorithms, data structures, distributed systems, and software design.",
				did: "Built FlightO in C++17: an exact Held-Karp search picks the cheapest visit order and dates for a trip, taking about 20 ms for 8 cities over a 90-day window.",
				item: "flighto",
			},
			{
				asked: "Experience building high-performance systems, data-intensive applications, or low-latency software.",
				did: "Built the image-matching engine behind Shop App's photo search, which searches 55M+ images in under 3 seconds with image embeddings and vector search.",
				item: "shopify-visual-search",
			},
		],
	},
	'valsoft-ai-research-development': {
		short: "AI Software Developer",
		questions: ["How does he build with AI agents day to day?","Has he worked with C# or Java in a real job?"],
		matches: [
			{
				asked: "Proof you build with AI: show us what you've shipped and how you got there.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, shipped in 6 weeks with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Ship to production in your first two weeks, then own a feature area within three months.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, now with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Writing secure code for sensitive data (health or financial) is a plus.",
				did: "At iA Financial Group he found a critical privacy flaw in a database review and helped fix it, protecting 10,000+ clients' data.",
				item: "ia-financial",
			},
		],
	},
	savvy: {
		short: "Forward Deployed Engineer",
		questions: ["What has he built for clients?","Has he fixed live production issues?"],
		matches: [
			{
				asked: "Embed with external firms and clients to understand their existing systems and workflows",
				did: "Built an AI workflow for immigration law firms, one of the AI tools he built end to end for 4 business clients; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Comfort debugging production issues across an unfamiliar stack",
				did: "At Shopify he found and fixed a firewall misconfiguration affecting 75+ Google Cloud resources, including systems supporting the CEO's office.",
				item: "shopify-infra-security",
			},
			{
				asked: "Prototype quickly, validate with the client or internal stakeholder, and iterate before locking in a final solution",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
		],
	},
	coderabbit: {
		short: "Software Engineer Intern",
		questions: ["How did he review AI-written code at Scale AI?","What did he build to make Shopify services faster?"],
		matches: [
			{
				asked: "Write, test, and ship production code across our product and backend systems",
				did: "At Shopify he took Shop App's photo search from his hackathon win to 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Participate in code reviews, giving and receiving feedback on pull requests",
				did: "At Scale AI he built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
			{
				asked: "Debug issues and improve the reliability and performance of existing features",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
		],
	},
	mercury: {
		short: "Software Engineering Intern",
		questions: ["Has he built TypeScript and React products?","What did he build at Shopify?"],
		matches: [
			{
				asked: "experience with the TypeScript programming language",
				did: "Wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "some familiarity with SQL",
				did: "Rebuilt payroll processing as an automated Python and C# pipeline working with SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.",
				item: "ia-financial",
			},
			{
				asked: "contributing to a product that serves over 450,000 businesses",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
		],
	},
	modernfi: {
		short: "Forward Deployed Engineer",
		questions: ["How has he worked directly with client teams?","What infrastructure has he set up?"],
		matches: [
			{
				asked: "Lead technical onboarding of new institutions to the ModernFi platform — from account setup to configuration, testing, and go-live",
				did: "Built an AI workflow for immigration law firms end to end; 10+ law firms use it, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Translate between technical and non-technical audiences with empathy and clarity",
				did: "Taught AI tools in hands-on workshops at 10+ universities and hackathons, reaching 1,500+ students across his Intel and Adobe ambassador roles.",
				item: "intel-ambassador",
			},
			{
				asked: "Comfortable working with code and infrastructure",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
		],
	},
	heartflow: {
		short: "Reporting and Visualization Intern",
		questions: ["What has he built in TypeScript and React?","How does he review AI-written code?"],
		matches: [
			{
				asked: "Programming experience in JavaScript or TypeScript.",
				did: "Built Cherry Blossom in TypeScript and React, with a TypeScript backend on Convex; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Limited experience of working with Modern C++",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience using AI coding assistants or agents, such as Claude Code, in coursework or personal projects.",
				did: "Built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	geico: {
		short: "Software & AI Intern",
		questions: ["How does he use AI coding agents and review their output?","Has he worked with Java or C# in a real job?"],
		matches: [
			{
				asked: "Hands-on experience using agentic coding to build and ship real systems, with the judgment to review and validate their output.",
				did: "At Scale AI he reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Working knowledge of GenAI, LLMs, and AI agents, with the ability to critically evaluate AI-generated output rather than accept it at face value.",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Basic understanding of Monitoring Tools and Site Reliability Engineering (SRE).",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'seven-research': {
		short: "ML Engineer Intern",
		questions: ["How did he get photo search under 3 seconds?","How did AgentGym measure its 38% gain?"],
		matches: [
			{
				asked: "Strong analytical and problem-solving skills, particularly in identifying system bottlenecks and optimizing computational performance",
				did: "Photo search over 55M+ images in under 3 seconds, with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "Knowledge of DevOps and MLOps design patterns, including automation, observability, and reproducibility",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Familiarity with modern machine learning frameworks, distributed training, and hardware acceleration",
				did: "NeuroVision runs a PyTorch pipeline over 20,000+ neural response signals per second on a 48GB VRAM GPU.",
				item: "neurovision",
			},
		],
	},
	baba: {
		short: "Software Engineer",
		questions: ["What voice agents has he built?","Has he measured how well an agent works?"],
		matches: [
			{
				asked: "Building and evaluating the voice and workflow agents that act on behalf of patients",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Experience shipping production software you owned from the database to the UI",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Designing the data models, integrations and pipelines",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	gofundme: {
		short: "Software Engineer Intern",
		questions: ["What did he ship at Shopify?","Has he built React and TypeScript apps?"],
		matches: [
			{
				asked: "Build and improve web applications using React, JavaScript, and TypeScript",
				did: "Wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Can work with the team to turn product requirements into technical solutions.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, built with another intern, PMs, designers and help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Contribute to iOS apps using Swift, SwiftUI, and Combine, or Android apps using Kotlin and Jetpack Compose.",
				did: "Rebuilt his Translator app as an Android app in Kotlin, with Jetpack Compose screens and on-device ML Kit.",
				item: "translator-ai",
			},
		],
	},
	lazard: {
		short: "AI Engineer Intern",
		questions: ["How does he evaluate and measure AI agents?","Has he worked with relational and NoSQL databases in production?"],
		matches: [
			{
				asked: "Interested in (and ideally some exposure to) agentic workflows, autonomous AI systems, and MCP (Model Context Protocol) agent development.",
				did: "Built Linea's MCP server, which searches 500K+ building-code and permit nodes with GraphRAG and vector search.",
				item: "linea",
			},
			{
				asked: "Knowledge of unstructured data processing and NLP techniques (e.g., entity recognition, text classification, sentiment analysis, RAG).",
				did: "Built an AI agent that checks building designs against the building code, using RAG over tens of thousands of rules and answering in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Familiar with large language model (LLM) frameworks.",
				did: "AgentGym, his self-improving agent framework built with AutoGen and CrewAI, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'outfront-media': {
		short: "Data Engineer",
		questions: ["How did he automate the payroll pipeline?","What data work has he done with SQL and Python?"],
		matches: [
			{
				asked: "Write clear, efficient SQL and Python to ingest, clean, and transform data from multiple sources.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Monitor pipelines, troubleshoot failures, and help resolve data quality issues with guidance from senior team members.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Build and maintain data pipelines that move and transform data for analysis, reporting, and insights across the business.",
				did: "Built an AI document workflow used by 10+ immigration law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	'gofundme-machine-learning': {
		short: "ML Engineer Intern",
		questions: ["How did he measure AgentGym's 38% gain?","What did he ship at Shopify?"],
		matches: [
			{
				asked: "Hands-on experience training and evaluating models with libraries such as scikit-learn, PyTorch, XGBoost, or Hugging Face",
				did: "Built AgentGym, a self-improving agent framework in Python with DPO, that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Build LLM-powered services using prompting, structured outputs, retrieval, embeddings, or agents where they are the right tool",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a verification step that checks every AI edit before manufacturing; it has 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Add monitoring and alerting so the team can see how your system behaves in production",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	nvidia: {
		short: "AI Inference Intern",
		questions: ["Has he served models with vLLM?","What C++ has he shipped?"],
		matches: [
			{
				asked: "Strong programming skills in Python and C/C++",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "performance engineering in ML frameworks (e.g., PyTorch)",
				did: "Built the multimodal PyTorch pipeline behind NeuroVision, which turns video and audio into 20,000+ neural response signals per second and ran on a 48GB VRAM GPU.",
				item: "neurovision",
			},
			{
				asked: "production observability",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'hydro-quebec-developpeur-i': {
		short: "Developer I",
		questions: ["Has he worked with C# and .NET?","How does he work with users to define their needs?"],
		matches: [
			{
				asked: "Avoir une bonne connaissance en développement avec les langages C/C++, .NET, Python, Angular et scripting ainsi que les frameworks associés.",
				did: "At iA Financial Group he rebuilt payroll processing as an automated Python and C# pipeline, cutting processing time 87% for 17,000+ weekly salaries.",
				item: "ia-financial",
			},
			{
				asked: "Analyser et évaluer les besoins informatiques et techniques de l'utilisateur et recommander une solution informatique adaptée au besoin.",
				did: "He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Rédiger et mettre à jour la documentation nécessaire à la compréhension, au développement, à l'exploitation et à l'entretien des programmes informatiques.",
				did: "At Shopify he wrote the design docs at the start of the photo search project, and built 9 Grafana dashboards and 50+ alerts from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'hydro-quebec-backend-java': {
		short: "Backend Java Developer",
		questions: ["What backend services has he built?","Has he worked directly with users and clients?"],
		matches: [
			{
				asked: "Analyser et évaluer les besoins informatiques et techniques de l'utilisateur",
				did: "He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Rédiger et mettre à jour la documentation nécessaire à la compréhension, au développement, à l'exploitation et à l'entretien des programmes informatiques.",
				did: "On Shop App's photo search he and another intern wrote the design docs at the start, and he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Avoir une bonne connaissance des systèmes de messagerie tels qu’ActiveMQ et SQS.",
				did: "At Shopify he got a security-feature PR merged into Redpanda's open-source C++ code (Redpanda is a data-streaming tool), which unblocked Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	'desjardins-developpeur-ia': {
		short: "AI Developer",
		questions: ["What security work did he do at Shopify?","How does he keep AI agents safe and traceable?"],
		matches: [
			{
				asked: "contribuez à la protection des ressources technologiques, des logiciels et des données",
				did: "On Shopify's Infrastructure Security team he fixed a Google Cloud firewall misconfiguration affecting 75+ resources and wrote Terraform to manage infrastructure as code.",
				item: "shopify-infra-security",
			},
			{
				asked: "Intégrer sécuritairement les modèles, agents, données, API et outils de sécurité.",
				did: "Built AgentGym's proxy, which logs every step of every agent run, with two models from different providers approving each training pair; task success rose 38% over the base agent.",
				item: "agentgym",
			},
			{
				asked: "Prototyper, tester, évaluer et industrialiser de nouveaux cas d’usage IA.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, after a team of AI agents testing approaches overnight hit the under-3-second target in 1 week instead of 3.",
				item: "shopify-visual-search",
			},
		],
	},
	'desjardins-pm-internship-it': {
		short: "IT Project Management Intern",
		questions: ["How does he take a project from planning to launch?","How has he worked with clients and outside partners?"],
		matches: [
			{
				asked: "Support all stages of project delivery, from the planning stages all the way to the end result",
				did: "With another intern and help from 10 experienced engineers, he wrote the design docs and shipped Shop App's photo search in 6 weeks, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "collaborate with key players from a wide range of fields",
				did: "For an architecture firm, he scoped the building-code agent with them in a design doc, visited their office to see how the architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "monitoring performance indicators",
				did: "At Shopify he built 9 Grafana dashboards and 50+ alerts from 300+ telemetry signals across 10 Shop App products, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'bnc-algos-negociation': {
		short: "Electronic Trading Algorithms",
		questions: ["What is his fractal trading research project?","What C++ work has he done?"],
		matches: [
			{
				asked: "Expérience avec des systèmes à faible latence",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Développer et maintenir des tests automatisés",
				did: "He rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine on Cloudflare Workers, with tests in Go and Rust.",
				item: "used-car-deal-finder",
			},
			{
				asked: "diagnostic, résolution et suivi d’incidents",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	disco: {
		short: "Software Developer",
		questions: ["How does he turn customer feedback into product changes?","Has he built AI features into a live product?"],
		matches: [
			{
				asked: "Build, ship and improve product features from idea to production.",
				did: "With another intern and help from 10 experienced engineers, he wrote the design docs and shipped Shop App's photo search in 6 weeks, behind feature flags with an A/B test, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "A strong passion for building products that people genuinely enjoy using.",
				did: "He built Cherry Blossom, an AI agent that designs circuit boards from plain English: 2,000+ monthly users, including people at Tesla, Microsoft, LEGO and Plaid, and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Learn from customer feedback and use it to guide product improvements.",
				did: "For an architecture firm, he scoped the agent with them in a design doc, visited their office to see how the architects work, and iterated with them over a week; it answers in under 1 second.",
				item: "architecture-rag-agent",
			},
		],
	},
	'qualcomm-446718018413': {
		short: "Core AI Software Engineer",
		questions: ["What C++ work has he done?","Has he run AI models on a phone or other device?"],
		matches: [
			{
				asked: "software development using C/C++.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code at Shopify, where he worked in Linux and Bash day to day.",
				item: "shopify-infra-security",
			},
			{
				asked: "Strong software development skills, including data structure and algorithm design",
				did: "Wrote FlightO in C++17, built with CMake and tested with CTest: an exact Held-Karp dynamic program that plans 8 cities over a 90-day window in about 20 ms and 9 MB.",
				item: "flighto",
			},
			{
				asked: "efficient execution of advanced deep neural networks (DNNs), large language models (LLMs), and other modern AI architectures",
				did: "Built Shop App's photo search over 55M+ images in under 3 seconds, with image embeddings, vector search and a self-hosted LLM writing 7 search queries per photo.",
				item: "shopify-visual-search",
			},
		],
	},
	'stryker-rd-engineering-program': {
		short: "R&D Software Engineer",
		questions: ["What C++ has he written outside of class?","How does Cherry Blossom check a board before it is made?"],
		matches: [
			{
				asked: "Exposure to C++ and object-oriented programming.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Knowledge of computer science fundamentals, including data structures and algorithms.",
				did: "Built FlightO in C++17: an exact Held-Karp search picks the cheapest visit order and dates for a trip, taking about 20 ms for 8 cities over a 90-day window.",
				item: "flighto",
			},
			{
				asked: "to ensure that application software products are safe, robust, and user-friendly.",
				did: "Cherry Blossom checks every AI edit before a board goes to manufacturing, and 94% of its boards work on the first manufacturing run.",
				item: "cherry-blossom",
			},
		],
	},
	hopper: {
		short: "Forward Deployed AI Engineer",
		questions: ["How has he trained models with DPO?","What client deployments has he done?"],
		matches: [
			{
				asked: "at least one of preference optimization or reinforcement learning",
				did: "In AgentGym, his self-improving agent framework, self-hosted models train with DPO on pairs relabeled from agents' failed runs; task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Experience in travel or travel-adjacent financial services: airlines, hotels, OTAs, metasearch, travel technology, or bank travel and loyalty programs.",
				did: "He built Hotel Jaro's front-desk voice AI agent, which has handled 1,000+ guest calls, about 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Take models from evaluation into production based on evidence, then monitor quality, latency and cost once they are live",
				did: "He and another intern shipped Shop App's photo search behind feature flags with an A/B test, and he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals to watch it.",
				item: "shopify-visual-search",
			},
		],
	},
	'insight-global-bilingual-cpp': {
		short: "Bilingual C++ Software Engineer",
		questions: ["What C++ work has he done?","Has he modernized or migrated older code?"],
		matches: [
			{
				asked: "strong hands-on experience developing in modern C++",
				did: "Got a security-feature pull request merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience modernizing, refactoring, or migrating legacy software applications, particularly legacy C++ environments.",
				did: "FlightO began as his university C++ project and is now a C++17 program, built with CMake and tested with CTest, that plans 8 cities over a 90-day window in about 20 ms.",
				item: "flighto",
			},
			{
				asked: "troubleshooting, debugging, and resolving software or integration issues",
				did: "At Scale AI he reviewed AI-written code in 4 languages, including C++, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	'societe-generale-front-office': {
		short: "Front Office Analyst Developer",
		questions: ["Where has he used C# in a real job?","How does he handle production incidents?"],
		matches: [
			{
				asked: "Solides compétences techniques en .NET C#.",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Analyser les incidents de production",
				did: "On Shopify's Infrastructure Security team he fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Être responsable du support de 1er et de 2nd niveau",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	eclerx: {
		short: "AI Engineer",
		questions: ["What agentic workflows has he built for clients?","How does he test AI outputs for failures?"],
		matches: [
			{
				asked: "Hands-on experience building LLM-based applications or agentic workflows, through projects, internships, or work.",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Ability to test AI outputs against requirements and identify failure modes.",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Practical AWS experience and the ability to learn GCP or Azure.",
				did: "Fixed a firewall misconfiguration affecting 75+ Google Cloud resources at Shopify, and cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	'coinbase-fde-intern-hr-tech': {
		short: "Forward Deployed Engineer Intern",
		questions: ["How did he scope projects with non-technical clients?","How does he check AI output before people rely on it?"],
		matches: [
			{
				asked: "Build custom applications, integrations, and AI-powered workflows that automate manual HR processes",
				did: "Built an AI workflow that reads and fills immigration forms, with law firm staff reviewing the answers; 10+ law firms use it, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Partner directly with internal customers to understand their needs, map user journeys, and prioritize your roadmap based on expected impact.",
				did: "Scoped an AI agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week; it checks designs against the building code in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "using evidence like time saved, error reduction, and adoption rates",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	gridware: {
		short: "Data Platform Engineer",
		questions: ["Has he run services on call in production?","What data pipelines has he built?"],
		matches: [
			{
				asked: "Own what you ship in production: dashboards, alerts, your turn in the team's on-call rotation, and fixing the root cause after an incident.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "You've built services or data pipelines, run them in production, and debugged them when they broke.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Own the CI/CD and infrastructure-as-code for your services.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
		],
	},
	mirage: {
		short: "iOS Software Engineer",
		questions: ["How did he build Shop App's photo search on iOS?","Has he worked with video or audio?"],
		matches: [
			{
				asked: "A track record of shipping high‑impact, native mobile products in production",
				did: "At Shopify he worked in Swift and Kotlin on Shop App's photo search, which shipped on iOS and Android to 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Instrument, A/B, and iterate rapidly with production data",
				did: "He and another intern shipped Shop App's photo search in 6 weeks behind feature flags with an A/B test, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Strong understanding of computer science fundamentals (algorithms and data structures).",
				did: "He ranked in the top 600 on the Putnam, on Laval's team in 2024 and 2025.",
				item: "scale-ai",
			},
		],
	},
	'intact-developpeur-ia': {
		short: "AI Developer",
		questions: ["How does he take an AI prototype to production?","How does he monitor AI systems once they ship?"],
		matches: [
			{
				asked: "transformant des idées prometteuses en systèmes d’intelligence artificielle fiables, évolutifs et utilisés au quotidien",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, and built 50+ alerts and 9 Grafana dashboards with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Rédiger des tests unitaires, effectuer des vérifications de sécurité, produire une documentation claire et participer aux révisions du code.",
				did: "At Scale AI he reviewed AI-written code in 4 languages (Python, JavaScript/React, Java, C++), catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Une aptitude à traduire les besoins d’affaires en solutions technologiques concrètes.",
				did: "Wrote the Python form-reading and filling code (FastAPI, asyncio) for an immigration-form app used by 10+ law firms: 10,000+ documents processed, about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	mirego: {
		short: "Fullstack Developer",
		questions: ["Has he built web apps with React and TypeScript?","How does he work directly with clients?"],
		matches: [
			{
				asked: "Tu as une solide expérience côté front-end avec des frameworks et des langages modernes comme TypeScript, React ou Angular",
				did: "Built Cherry Blossom with Next.js, React and TypeScript, writing its backend logic in TypeScript on Convex; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Tu contribues aux aspects DevOps : pipelines CI/CD, déploiement, observabilité",
				did: "Shipped Shop App's photo search behind feature flags with an A/B test, using Buildkite CI/CD and canary deployments, and built 9 Grafana dashboards and 50+ alerts from 300+ telemetry signals.",
				item: "shopify-visual-search",
			},
			{
				asked: "Tu es à l'aise pour communiquer directement avec les clients, présenter des solutions techniques, vulgariser des concepts complexes",
				did: "He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
		],
	},
	'commure-fde': {
		short: "Forward Deployed Engineer",
		questions: ["Has he worked on site with clients?","Has he worked with sensitive or private data?"],
		matches: [
			{
				asked: "Participate in the implementation process, aiding in the integration of our solutions into client settings.",
				did: "Built a workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Be willing to travel up to 20% of the time to client site, build on site, and demo.",
				did: "Visited an architecture firm's office to see how the architects work, then built an agent that checks designs against the building code in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Experience building 0-1 products",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, shipped in 6 weeks with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'mirego-de-veloppeur': {
		short: "Back-End/DevOps Developer",
		questions: ["What DevOps work did he do at Shopify?","How does he monitor the systems he ships?"],
		matches: [
			{
				asked: "pipelines CI/CD, gestion de l'infrastructure (Infrastructure as Code), observabilité",
				did: "On Shopify's Infrastructure Security team he wrote Terraform to manage infrastructure as code, used Buildkite CI/CD, and fixed a Google Cloud firewall misconfiguration affecting 75+ resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Tu comprends les enjeux de sécurité, d'observabilité et de maintenabilité des systèmes que tu construis et opères.",
				did: "On Shop App's photo search he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Tu as une solide expérience en développement back-end avec des technologies comme Elixir, .NET ou Python",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline, and built CI/CD pipelines with Buildkite and Yarn.",
				item: "ia-financial",
			},
		],
	},
	'provectus-junior-ai': {
		short: "Junior AI Engineer",
		questions: ["Has he built an MCP server?","How does he work with a customer to scope an AI project?"],
		matches: [
			{
				asked: "You know what MCP is and have connected a model to a tool or a data source with it, or built a simple MCP server.",
				did: "Built an MCP server for Linea that searches 500K+ building-code and permit nodes with GraphRAG and vector search.",
				item: "linea",
			},
			{
				asked: "Join discovery sessions with the customer and the senior engineers.",
				did: "For an architecture firm, he scoped a RAG agent with them in a design doc, visited their office to see how the architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Daily use of AI coding tools, and the habit of checking and understanding what they produce.",
				did: "At Scale AI he reviewed AI-written code in 4 languages (Python, JavaScript/React, Java, C++), catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	'capital-one': {
		short: "Full Stack Intern",
		questions: ["What has he shipped to real users?","Has he built backends in TypeScript or Go?"],
		matches: [
			{
				asked: "Familiarity with application development using any backend programming language, and JavaScript.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Collaborate with Product and Analyst stakeholders to implement enhancements or new applications",
				did: "Built an AI document workflow for immigration law firms end to end: 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Experience with Jenkins CI/CD, microservices, API design / integration",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	'capital-one-backend-customer': {
		short: "Backend Software Engineer Intern",
		questions: ["What backend work has he shipped in Go or Node.js?","How does he test and monitor the services he builds?"],
		matches: [
			{
				asked: "Familiarity with application development using any backend programming language, and JavaScript.",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers, and it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Experience with Jenkins CI/CD, microservices, API design / integration",
				did: "On Shopify's Infrastructure Security team he cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Good understanding of testing fundamentals",
				did: "At Scale AI he reviewed AI-written code in 4 languages (Python, JavaScript/React, Java, C++), catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	'capital-one-full-stack': {
		short: "Full Stack Intern",
		questions: ["How did he ship Shop App's photo search to 20M+ users?","What has he built in TypeScript and React?"],
		matches: [
			{
				asked: "Experience in front end development using NodeJS, React",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, in TypeScript and React; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Good understanding of testing fundamentals",
				did: "Caught bugs, test gaps and Git issues in AI-written code across 4 languages (Python, JavaScript/React, Java, C++) while building 200+ coding tasks at Scale AI.",
				item: "scale-ai",
			},
			{
				asked: "Familiarity with application development using any backend programming language",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries at iA Financial Group with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	'capital-one-full-stack-2': {
		short: "Full Stack Intern",
		questions: ["How did he get photo search to 20M+ users?","What has he built with React and Node.js?"],
		matches: [
			{
				asked: "Familiarity with application development using any backend programming language, and JavaScript",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC at Shopify, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience with frontend frameworks i.e. React",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, in TypeScript and React with a Convex backend: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Work as part of a dynamic team throughout the software development life cycle",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with another intern, PMs, designers and help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	'capital-one-full-stack-3': {
		short: "Full Stack Intern",
		questions: ["Has he shipped mobile apps?","What backend work has he done in Go?"],
		matches: [
			{
				asked: "Familiarity with application development using any backend programming language, and JavaScript.",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers, and it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Experience with mobile app development in either iOS or Android",
				did: "Photo search in Shopify's Shop App shipped on iOS and Android to 20M+ Shop App users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Good understanding of testing fundamentals",
				did: "Shipped Shopify work through Jest tests, Buildkite CI/CD, canary deployments, feature flags and A/B testing.",
				item: "shopify-visual-search",
			},
		],
	},
	'capital-one-backend-backtothecredit': {
		short: "Backend Software Engineer Intern",
		questions: ["How did he move services from HTTP/1 to gRPC?","What did he build on the iOS and Android clients?"],
		matches: [
			{
				asked: "Design and implement REST and GraphQL API integrations across microservices and Backend-for-Frontend (BFF) layers.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Support Server-Driven UI (SDUI) schema definitions and client integrations across iOS (Swift) and Android (Kotlin) mobile platforms.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, with iOS and Android camera search clients in Swift and Kotlin.",
				item: "shopify-visual-search",
			},
			{
				asked: "Learn and build AWS cloud infrastructure and CI/CD pipelines on the job using Jenkins.",
				did: "Built Cherry Blossom's TypeScript backend on Convex and AWS, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'mistral-applied-scientist': {
		short: "Applied Scientist Intern",
		questions: ["How does AgentGym turn failures into training data?","What has he built with PyTorch?"],
		matches: [
			{
				asked: "Generate and curate data for pre-training and post-training, working on evaluations and making sure the model's performance beats expectations.",
				did: "Built AgentGym, which turns an agent's failed runs into better and worse answer pairs that models train on with DPO; task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Collaborate with cross-functional teams to tackle complex use cases using agents and retrieval pipelines.",
				did: "Scoped an AI agent with an architecture firm in a design doc, then built it to search tens of thousands of building-code rules with RAG and reply in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Expert with PyTorch or JAX.",
				did: "Built NeuroVision's multimodal PyTorch pipeline, which turns video and audio into 20,000+ neural response signals per second on a 48GB VRAM GPU.",
				item: "neurovision",
			},
		],
	},
	'capitalone-fullstack-intern': {
		short: "Full Stack Engineer Intern",
		questions: ["Has he built both the front end and the back end of a product?","How does he test the code he ships?"],
		matches: [
			{
				asked: "Familiarity with application development using any backend programming language, and JavaScript.",
				did: "Shop App's photo search, built with another intern and help from 10 experienced engineers on Ruby on Rails, GraphQL, Node.js, React and TypeScript, reached 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Good understanding of testing fundamentals",
				did: "At Scale AI he reviewed AI-written code in 4 languages (Python, JavaScript/React, Java, C++), catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "backend technologies such as GoLang",
				did: "Built the Used-Car Deal Finder (2,000+ users), then rebuilt it as a Go crawler and a Rust pricing engine on Cloudflare Workers.",
				item: "used-car-deal-finder",
			},
		],
	},
	'capitalone-backend-intern': {
		short: "Backend Engineer Intern",
		questions: ["What APIs has he built or worked on?","How did he move Shopify's services to gRPC?"],
		matches: [
			{
				asked: "Good understanding of API concepts (REST or GraphQL)",
				did: "Shop App's photo search, built with another intern and help from 10 experienced engineers on a Ruby on Rails, GraphQL and Node.js back end, reached 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Familiarity with application development using Java or another backend programming language.",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "microservices, API design / integration",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	'salesforce-ai-builder-intern': {
		short: "AI Builder Intern",
		questions: ["What AI agents has he built for clients?","How does he test and evaluate AI outputs?"],
		matches: [
			{
				asked: "Contribute to AI agents that take actions for both internal Salesforce teams and external enterprise customers",
				did: "Built a voice AI agent for a hotel's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Help design agent intelligence: prompts, reasoning, tool calls, and architecture",
				did: "Built Cherry Blossom's agent harness with LangChain and CrewAI, with a research step using vector search and GraphRAG; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "the ability to write clean code and evaluate AI outputs",
				did: "At Scale AI he built 200+ coding tasks as AI training data, ranked model answers, and reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	'crowe-ml-intern': {
		short: "Machine Learning Intern",
		questions: ["How did he measure AgentGym's 38% gain?","How does the used-car finder spot underpriced cars?"],
		matches: [
			{
				asked: "Understanding how to frame business problems as data science problems",
				did: "Built the Used-Car Deal Finder, which finds underpriced used cars by pricing each listing against similar local ones; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Navigating the full data science lifecycle: research and exploration, development, deployment, support",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users behind an A/B test, and built 50+ alerts and 9 Grafana dashboards with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Creating reasonable test scenarios and diagnostic measures",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'kingdom-founding-ai': {
		short: "Founding AI Engineer",
		questions: ["Has he built AI agents that run on their own?","How does he check AI-written code before it ships?"],
		matches: [
			{
				asked: "Demonstrated experience delivering and operating AI functionality in production, including hands-on work with agent SDKs and MCP",
				did: "Built the agent harness for Sakura, Cherry Blossom's AI agent, with LangChain and CrewAI; Cherry Blossom has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Raise the reliability of our AI systems through agent evaluations, trace logging, regression checks, monitoring, and failure handling",
				did: "Built AgentGym, whose proxy logs every step of every agent run; task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Spend time with our scientists and commercial team to understand how they work, and turn what you learn into high-impact, well-scoped projects with clear target outcomes",
				did: "Visited an architecture firm's office to see how the architects work, scoped the project with them in a design doc, and built an agent that checks designs against the building code in under 1 second.",
				item: "architecture-rag-agent",
			},
		],
	},
	'scotiabank-developer': {
		short: "Transaction Services Developer",
		questions: ["What C++ work has he done?","Has he built AI apps with RAG?"],
		matches: [
			{
				asked: "Foundational experience with Linux, C or C++, SQL, and relational databases such as Oracle.",
				did: "On Shopify's Infrastructure Security team he worked daily in Linux and Bash, and shipped a security feature into Redpanda's open-source C++ code.",
				item: "shopify-infra-security",
			},
			{
				asked: "Build practical experience with AI-enabled applications, including prompt design, retrieval-augmented generation concepts, API integration, model evaluation, and monitoring.",
				did: "Built an AI agent for an architecture firm that uses RAG over tens of thousands of building-code rules and answers in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Ability to evaluate AI-generated outputs, protect sensitive data, recognize limitations such as hallucinations and bias, and apply human review before using outputs in software delivery.",
				did: "At Scale AI he wrote coding problems, ranked the answers AI models gave, and reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	'tmobile-ai-engineer-intern': {
		short: "AI Engineering Intern",
		questions: ["Has he built AI agents that talk to customers?","How does he test and evaluate his agents?"],
		matches: [
			{
				asked: "customer support phone channel",
				did: "Built a voice AI agent that answers guest calls at a hotel's front desk: 1,000+ calls handled, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Understanding of multi-agent systems and agentic AI concepts like skills, MCP and RAG",
				did: "Built an MCP server for Linea that searches 500K+ building-code and permit nodes with GraphRAG and vector search.",
				item: "linea",
			},
			{
				asked: "Experience with AI evaluation techniques",
				did: "Measured AgentGym, his self-improving agent framework, against the base agent: task success rose 38% across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'united-imaging-ai-intern': {
		short: "AI Engineer Intern",
		questions: ["Which models has he trained himself?","How does he set up experiments and baselines?"],
		matches: [
			{
				asked: "Hands-on experience developing and training AI models using Python and PyTorch or a comparable deep learning framework.",
				did: "Built AgentGym in Python with PyTorch: models train with DPO on its relabeled agent runs, and task success rose 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "generative AI, large language models, vision-language models",
				did: "Built the AI query step of Shop App's photo search: a self-hosted LLM looks at each photo and writes 7 search queries, over 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience translating AI research into practical software implementations",
				did: "Built NeuroVision's multimodal PyTorch pipeline and app around Meta's brain-encoding model, turning video and audio into 20,000+ neural response signals per second on a 48GB VRAM GPU.",
				item: "neurovision",
			},
		],
	},
	'rbc-ai-engineer-intern': {
		short: "HR AI Engineer Intern",
		questions: ["Has he built MCP servers or LLM apps?","Has he worked with HR or payroll data?"],
		matches: [
			{
				asked: "Develop LLM-based applications and Model Context Protocol (MCP) services",
				did: "He built Linea, which turns plain-language requests into legally compliant floor plans, with an MCP server that searches 500K+ building-code and permit nodes using GraphRAG and vector search.",
				item: "linea",
			},
			{
				asked: "Build and maintain data pipelines that ingest, clean, and transform HR and enterprise data from multiple sources",
				did: "At iA Financial Group he rebuilt payroll processing as an automated Python/C# pipeline, cutting processing time 87% for 17,000+ weekly salaries.",
				item: "ia-financial",
			},
			{
				asked: "AI evaluation pipelines that measure model quality, accuracy, safety, and drift",
				did: "He built AgentGym, a self-improving agent framework, and measured it against the base agent: task success rose 38% across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'rbc-developer-intern': {
		short: "Summer Developer Intern",
		questions: ["How much Java and C# has he written at work?","Has he worked on banking or finance systems?"],
		matches: [
			{
				asked: "Experience in SQL, C#, Java, NodeJS, Python, and Microsoft technologies can be beneficial",
				did: "At iA Financial Group he rebuilt payroll processing as an automated Python/C# pipeline, working with SQL and MongoDB data, and cut processing time 87% for 17,000+ weekly salaries.",
				item: "ia-financial",
			},
			{
				asked: "Create and review technical design documents",
				did: "At Shopify he and another intern wrote the design docs at the start of photo search, then shipped it in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Contribute to the development and enhancement of new and existing web applications.",
				did: "He built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'rbc-pm-analyst-intern': {
		short: "Product Management Analyst",
		questions: ["How does he work with PMs and designers?","How did he gather requirements from clients?"],
		matches: [
			{
				asked: "Comfort in asking clarifying questions with internal and external subject matter experts.",
				did: "He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Support document creation and maintenance, especially as it relates to requirement documents and user guides",
				did: "At Shopify he and another intern wrote the design docs at the start of photo search, which reached 20M+ users, and he wrote runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Support product testing efforts",
				did: "At Scale AI he built 200+ coding tasks as AI training data, ranked model answers, and caught bugs, test gaps and Git issues in AI-written code in 4 languages.",
				item: "scale-ai",
			},
		],
	},
	'adobe-design-engineer-intern': {
		short: "Design Engineer Intern",
		questions: ["What design tools has he built?","How does he use AI coding tools?"],
		matches: [
			{
				asked: "Build and improve web interfaces, reusable components, and features for our design tools.",
				did: "He built Cherry Blossom on React, Next.js and TypeScript: a circuit-board design tool where an AI agent designs boards from plain English, with 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Collaborate with designers to understand user needs and turn them into working software.",
				did: "At Shopify he built Shop App's photo search with another intern, PMs, designers and help from 10 experienced engineers, taking it from his hackathon win to 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Explore AI-assisted development tools, review their output, and share what you learn.",
				did: "At Scale AI he reviewed AI-written code in 4 languages, including JavaScript/React, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	'waymo-ml-intern': {
		short: "ML Engineer Intern",
		questions: ["Which models has he trained or post-trained himself?","How does he check a model change against a baseline?"],
		matches: [
			{
				asked: "Post-train ML models.",
				did: "Built AgentGym, where self-hosted models train with DPO on relabeled agent runs; task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Build or refine data curation, labeling needed to support scalable ML training.",
				did: "At Scale AI he built 200+ coding tasks as AI training data, writing the problems and ranking the answers AI models gave.",
				item: "scale-ai",
			},
			{
				asked: "multimodal foundation models (VLMs)",
				did: "In Shop App's photo search, a self-hosted LLM looks at each photo and writes 7 search queries, next to image embeddings and vector search over 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
		],
	},
	'rbc-qts-dev-mtl': {
		short: "QTS Software Developer",
		questions: ["Has he worked on finance or trading systems?","How does he handle releases and production incidents?"],
		matches: [
			{
				asked: "Release and incident management of applications.",
				did: "At Shopify he and another intern shipped photo search behind feature flags with an A/B test, rolling it out step by step to 20M+ Shop App users, and he built 50+ alerts with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Create designs, develop, code, and perform code reviews and testing of applications, as per Software Development Life Cycle (SDLC) best practices.",
				did: "At Scale AI he reviewed AI-written code in 4 languages (Python, JavaScript/React, Java and C++), flagging bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Experience developing applications within a UNIX/Linux or Windows based environment.",
				did: "On Shopify's Infrastructure Security team he worked in Linux and Bash every day, writing scripts and using kubectl to get into Kubernetes pods, and cut internal request latency 10x by moving services to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	'smartsheet-pm-intern': {
		short: "Product Management Intern",
		questions: ["How does he work with customers to define a product?","How has he used AI tools to build prototypes?"],
		matches: [
			{
				asked: "Hands-on experience gathering customer or user feedback, through interviews, surveys or projects.",
				did: "He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Real experience using AI tools such as Claude, ChatGPT, or Gemini beyond summaries and lookups (including examples of steering results)",
				did: "At Shopify he ran a team of AI agents that tested approaches overnight in a sandbox, which hit photo search's under-3-second target in 1 week instead of the expected 3.",
				item: "shopify-visual-search",
			},
			{
				asked: "Create example scenarios and a scoring approach to evaluate the agent's quality and trustworthiness.",
				did: "At Scale AI he wrote coding problems and ranked the answers AI models gave to them, authoring 200+ AI training tasks.",
				item: "scale-ai",
			},
		],
	},
	'silna-ai-deployment-analyst': {
		short: "AI Deployment Analyst",
		questions: ["How did he build the immigration form workflow?","What phone agents has he deployed?"],
		matches: [
			{
				asked: "the end-to-end deployment of browser and phone agents",
				did: "Built a voice AI agent for a hotel's front desk with Whisper and Twilio; it has handled 1,000+ guest calls, about 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Develop, test, and refine AI deployments that extract structured information",
				did: "Built a document workflow that reads and fills immigration forms for 10+ law firms: 10,000+ documents processed, saving about 8 hours per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Interest in natural language processing concepts, AI/ML, or OCR technologies (coursework or internship experience counts!).",
				did: "He built Translator-AI in Python: Tesseract OCR reads the words in a photo, and a scikit-learn model detects the language before it is translated.",
				item: "translator-ai",
			},
		],
	},
	'ebay-depop-backend': {
		short: "Backend Engineer",
		questions: ["What backend services has he built in TypeScript?","How does he check code written by AI tools?"],
		matches: [
			{
				asked: "Build and evolve reliable backend services and APIs, primarily using TypeScript",
				did: "Wrote Cherry Blossom's backend logic in TypeScript on Convex and designed its data schema; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Hands-on experience using AI coding tools, with the ability to evaluate their output.",
				did: "At Scale AI he reviewed AI-written code in 4 languages (Python, JavaScript/React, Java, C++), catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Solid testing practices and experience with CI/CD and production monitoring.",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'profound-fde': {
		short: "Forward Deployed Engineer",
		questions: ["How does he work with clients day to day?","What has he built in TypeScript and React?"],
		matches: [
			{
				asked: "Write production-quality code in TypeScript, Python, and Next.js for client-specific features",
				did: "Wrote Cherry Blossom's backend logic in TypeScript on Convex and designed its data schema; it has 2,000+ monthly users, including people at Tesla, Microsoft, LEGO and Plaid.",
				item: "cherry-blossom",
			},
			{
				asked: "Join client calls to understand requirements and translate them into technical solutions",
				did: "Scoped an architecture firm's project with them in a design doc and visited their office to see how the architects work, then built an agent that checks designs against the building code in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Develop automation workflows connecting AI insights to business processes",
				did: "Built an AI workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	'lyft-swe-intern-backend-toronto': {
		short: "Backend Intern",
		questions: ["What back-end systems has he built?","How does he test and ship his code?"],
		matches: [
			{
				asked: "Experience solving real-time technology problems",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, searching 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Contributions to open source projects",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience working with databases",
				did: "Designed Cherry Blossom's data schema and wrote its backend logic in TypeScript on Convex; 10,000+ boards have been built with it.",
				item: "cherry-blossom",
			},
		],
	},
	'lyft-swe-intern-fullstack-toronto': {
		short: "Fullstack Intern",
		questions: ["What front-end work has he done with React?","How does he test and ship his code?"],
		matches: [
			{
				asked: "Experience working with leading JavaScript frameworks, like React",
				did: "Builds Cherry Blossom in TypeScript and React: an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Experience with mobile development",
				did: "Co-built Shop App's photo search, which shipped on iOS and Android to 20M+ users, using Swift, Kotlin, React and TypeScript.",
				item: "shopify-visual-search",
			},
			{
				asked: "Contributions to open source projects",
				did: "Got a security-feature pull request merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	'profound-agent-engineer': {
		short: "Agent Engineer",
		questions: ["How does he scope an agent with a client?","What agents has he deployed for customers?"],
		matches: [
			{
				asked: "Translate ambiguous customer needs into concrete, agent-based use cases that deliver measurable business impact",
				did: "Scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, then built it with RAG to answer in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "connecting nodes, APIs, data sources, and outputs",
				did: "Built a workflow that reads official PDF forms, has Google Gemini explain each field, and fills the forms with Puppeteer; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Hands-on experimentation with AI tools, agents, or automation systems",
				did: "Built AgentGym, a self-improving agent framework; measured on 24,000 traces, task success rose 38% over the base agent.",
				item: "agentgym",
			},
		],
	},
	'mirego-product-owner': {
		short: "Product Owner",
		questions: ["How does he work with clients to understand their needs?","Has he taken a product from idea to launch?"],
		matches: [
			{
				asked: "Experience in an agency or consulting environment",
				did: "He built AI tools end to end for 4 business clients, including a workflow that reads and fills immigration forms for 10+ law firms, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "You build trusted relationships with clients and maintain consistent, transparent communication to understand their needs.",
				did: "He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "plan the milestones that will bring it to life: beta, user testing, and soft launch.",
				did: "He and another intern wrote the design docs for Shop App's photo search, then shipped it in 6 weeks behind feature flags with an A/B test, rolling it out step by step.",
				item: "shopify-visual-search",
			},
		],
	},
	'ebay-pm-agentic': {
		short: "Agentic Experience Product Manager",
		questions: ["How did he take photo search from a hackathon win to 20M+ users?","How does he use AI tools to prototype and test ideas fast?"],
		matches: [
			{
				asked: "experiences that go beyond keywords and traditional search",
				did: "With another intern, PMs and designers, he took Shop App's photo search (snap a photo, see similar products) from his hackathon win to 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "demonstrated experience building and shipping customer-facing products",
				did: "He built Cherry Blossom, an AI agent that designs circuit boards from plain English, now with 2,000+ monthly users, including people at Tesla, Microsoft, LEGO and Plaid.",
				item: "cherry-blossom",
			},
			{
				asked: "Get products in front of customers early and iterate",
				did: "He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
		],
	},
	'moovai-ai-security-dev': {
		short: "AI Integration and Security",
		questions: ["What security work did he do at Shopify?","How does he monitor AI agents once they ship?"],
		matches: [
			{
				asked: "Nous recherchons des collègues polyvalents, passionnés par l'IA, le développement logiciel et la sécurité",
				did: "On Shopify's Infrastructure Security team he fixed a Google Cloud firewall misconfiguration affecting 75+ resources and got a security-feature PR merged into Redpanda's open-source C++ code.",
				item: "shopify-infra-security",
			},
			{
				asked: "Développer les intégrations et les automatisations (scripts, API) qui relient ces outils aux systèmes existants",
				did: "Built a voice AI agent for a hotel's front desk on Whisper, Twilio, AWS and Redis; it has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Vous comprenez le fonctionnement des systèmes agentiques : appels d'outils, connecteurs, identités et permissions des agents.",
				did: "Built AgentGym's proxy, which logs every step of every agent run, and raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'cgi-ai-dev-aws': {
		short: "AI Developer",
		questions: ["How does he build RAG agents for clients?","How does he check AI output before it reaches users?"],
		matches: [
			{
				asked: "Bonne compréhension des grands modèles de langage, des architectures RAG et de l’orchestration d’agents.",
				did: "Built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Expérience en développement avec Python et en intégration d’API.",
				did: "Wrote the Python form-reading and filling code, with FastAPI and asyncio for the services, for an immigration-form app used by 10+ law firms, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Évaluer le comportement des solutions et contribuer à la gestion des risques liés aux hallucinations, à la sécurité et à la conformité.",
				did: "Cherry Blossom checks every AI edit with a verification step before a board goes to manufacturing, and 94% of its boards work on the first manufacturing run.",
				item: "cherry-blossom",
			},
		],
	},
	'moovai-agentic-ai-dev': {
		short: "Agentic AI Developer",
		questions: ["How does he turn a client's process into an AI agent?","How does he measure whether an agent works?"],
		matches: [
			{
				asked: "Avant de confier un processus à un agent, tu vas voir les personnes qui l’exécutent au quotidien.",
				did: "For an architecture firm's building-code agent, he scoped the work with them in a design doc, visited their office to see how the architects work, and iterated with them over a week; it answers in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Bonne compréhension des systèmes agentiques : appels d’outils, orchestration multi-agents, gestion du contexte, RAG.",
				did: "Built the agent harness of Sakura, Cherry Blossom's AI agent, with LangChain and CrewAI and a research step using vector search and GraphRAG; Cherry Blossom has 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Approche structurée de l’évaluation : tu mesures la qualité plutôt que de la juger à l’œil.",
				did: "Measured AgentGym, his self-improving agent framework, against the base agent without the loop: task success rose 38%, measured on 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	capgemini: {
		short: "Junior AI-Native Engineer",
		questions: ["How does he use AI coding assistants?","Has he built RAG over documents?"],
		matches: [
			{
				asked: "Build REST APIs, user-interface components, and database functionality",
				did: "Built a TypeScript backend on Convex with a React front end for Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Support AI-enabled features using LLM APIs, prompts, structured outputs, RAG, embeddings, or basic agentic patterns",
				did: "Built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Use AI coding assistants to understand code, explore solutions, create tests, debug, refactor, and document work",
				did: "At Scale AI he built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
		],
	},
	databricks: {
		short: "Forward Deployed Engineer",
		questions: ["What has he built directly for customers?","Has he worked with data pipelines and RAG?"],
		matches: [
			{
				asked: "Lead technical customer engagements by writing and shipping production-grade code, building reference architectures, and developing custom applications, data pipelines, and ML/AI integrations.",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Proven experience architecting, building, and operating production systems that combine data, AI, and applications—with a focus on reliability, security, and scale.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Embed directly with customer teams—working alongside stakeholders from software engineers to executives—to deeply understand technical bottlenecks and deliver high-impact solutions.",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
		],
	},
	'databricks-forward-deployed': {
		short: "Forward Deployed Engineer",
		questions: ["What has he built directly for customers?","How does he ship AI systems to production?"],
		matches: [
			{
				asked: "Lead technical customer engagements by writing and shipping production-grade code, building reference architectures, and developing custom applications, data pipelines, and ML/AI integrations.",
				did: "Built AI tools end to end for 4 business clients, including a document workflow used by 10+ immigration law firms with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Proven experience architecting, building, and operating production systems that combine data, AI, and applications",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Embed directly with customer teams",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
		],
	},
	alpaca: {
		short: "Product Manager",
		questions: ["Has he worked with product managers and designers?","How did he roll out photo search safely?"],
		matches: [
			{
				asked: "ship under hard deadlines and incident pressure",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "stop bad activity, not only report it after the fact",
				did: "Cherry Blossom's agent has a verification step that checks every AI edit before a board goes to manufacturing, and it has 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "deliver case management experiences that investigators can rely on day to day",
				did: "He built an AI document workflow used by 10+ immigration law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	robinhood: {
		short: "Backend Engineer",
		questions: ["What backend services has he built in Go or Python?","Has he worked with Kafka or Redpanda in production?"],
		matches: [
			{
				asked: "Proficiency in Go or Python.",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers, and it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Hands-on experience with Kafka or similar data streaming technologies.",
				did: "On Shopify's Infrastructure Security team he got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Design, build, test, and deploy scalable backend services and systems with a strong emphasis on long-term maintainability.",
				did: "Built Shop App's photo search over 55M+ images in under 3 seconds, and took it to 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	bioagilytix: {
		short: "AI Engineer",
		questions: ["Has he built RAG over documents?","How has he measured whether an AI workflow works?"],
		matches: [
			{
				asked: "Demonstrated experience building AI applications using large language model APIs",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds, with a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "document processing, retrieval-augmented generation, enterprise integrations, or workflow automation platforms",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Develop software tests and AI evaluations, investigate failures, and implement error handling and monitoring",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'snap-swe-intern': {
		short: "Software Engineer Intern",
		questions: ["Has he built native iOS or Android apps?","What databases has he designed or worked with?"],
		matches: [
			{
				asked: "Experience with mobile apps and/or databases",
				did: "At Shopify he worked in Swift and Kotlin on Shop App's photo search, which shipped on iOS and Android to 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Develop highly performant code to impact Snap’s products and technology",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Internship or academic experience working on challenging and innovative computer science projects",
				did: "He wrote Cherry Blossom's backend logic in TypeScript on Convex and designed its data schema; the AI agent designs circuit boards from plain English for 2,000+ monthly users.",
				item: "cherry-blossom",
			},
		],
	},
	'google-research-engineer-polaris': {
		short: "Polaris Research Engineer",
		questions: ["How does he use AI coding agents?","What coding tasks did he write at Scale AI?"],
		matches: [
			{
				asked: "design tasks that test Gemini’s ability to complete software engineering work",
				did: "Built 200+ coding tasks as AI training data at Scale AI: wrote coding problems and ranked the answers AI models gave to them.",
				item: "scale-ai",
			},
			{
				asked: "Experience using AI coding agents",
				did: "Ran a team of AI agents that tested approaches overnight in a sandbox, which hit Shop App photo search's under-3-second target in 1 week instead of the expected 3.",
				item: "shopify-visual-search",
			},
			{
				asked: "Evaluate weaknesses of our latest AI models, and develop data and pipelines for improving Gemini",
				did: "Built AgentGym, which logs every step of an agent's runs and turns its failures into training data; task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'radical-health': {
		short: "Software Engineer",
		questions: ["How did he build the law-firm workflow?","What did he build at Cherry Blossom?"],
		matches: [
			{
				asked: "Full-stack. React/TypeScript and Python, comfortable owning a system from design to production.",
				did: "Built whole products in TypeScript and React: Cherry Blossom, an AI agent that designs circuit boards from plain English, has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "The integrations behind care, like health record processing, claims, and billing.",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "wants to own systems end to end",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	alpacahealth: {
		short: "Founding Design Engineer",
		questions: ["What has he built in React and TypeScript?","How does he use AI tools when building?"],
		matches: [
			{
				asked: "fluent in React, TypeScript, and modern front-end tooling",
				did: "He builds whole products in TypeScript and React: Cherry Blossom, an AI agent that designs circuit boards from plain English, has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Own the 0→1 build of our parent-facing portal, from concept to live product, designing and implementing it end to end",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "You are fluent with modern AI tools and use them as a force multiplier across both design and engineering",
				did: "Used Claude Code while building Shop App's photo search, which reached 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	'mackenzie-investments': {
		short: "AI Fixed Income Intern",
		questions: ["Has he built AI agents that people use?","Has he worked with SQL or Postgres?"],
		matches: [
			{
				asked: "Have built AI systems, agents or automations, and can show them",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Build Python services and data pipelines using AI coding tools such as Claude Code",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Take a business problem apart and turn it into an AI use case or an agent that does the job",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	'silna-health': {
		short: "Applied AI Engineer",
		questions: ["What voice agents has he built?","How did he measure AgentGym's results?"],
		matches: [
			{
				asked: "Agents that make phone calls.",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Backend experience.",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Agents that work the web.",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'metropolitan-transportation-': {
		short: "Open Data Engineer Intern",
		questions: ["How did he automate payroll processing?","Has he built dashboards from live data?"],
		matches: [
			{
				asked: "Write Python code to support and improve open data pipelines and data infrastructure projects",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Create data visualizations pulling data from the open data API",
				did: "Turned 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Creating data pipelines to ensure automated refreshes of data",
				did: "Built a PyTorch pipeline that processes 20,000+ neural response signals per second.",
				item: "neurovision",
			},
		],
	},
	'accenture-ai-native': {
		short: "AI Native Engineer",
		questions: ["How does he use Claude Code and Codex in daily work?","What did he build with RAG and agents?"],
		matches: [
			{
				asked: "Develop API-driven and platform-based solutions across front-end and back-end using your primary language (Python, Java, or TypeScript)",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Demonstrated hands-on experience with Claude or comparable AI platforms (e.g., OpenAI/Codex)",
				did: "Cherry Blossom's AI agent uses Claude models via the Anthropic API and has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Exposure to agentic AI concepts, including orchestration frameworks (LangChain, LangGraph), RAG ipelines, or AI system integration",
				did: "He built an AI agent that checks building designs against the building code, using RAG over tens of thousands of rules and answering in under 1 second.",
				item: "architecture-rag-agent",
			},
		],
	},
	cohere: {
		short: "FDE Reliability Engineer",
		questions: ["Has he built dashboards and alerts for on-call engineers?","Has he worked directly with customers?"],
		matches: [
			{
				asked: "Built observability with Prometheus, Grafana, OpenTelemetry or similar, and alerts teams trust.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Improved performance and stability across a stack, from application code to Kubernetes resource configuration.",
				did: "Cut internal request latency 10x at Shopify by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Written software in Python or Go.",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers, with 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	impiricus: {
		short: "Full Stack Software Engineer",
		questions: ["What has he shipped to real users?","Has he built full-stack features with a database?"],
		matches: [
			{
				asked: "Design, implement, and maintain frontend and backend features, APIs, and services that support our products.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript and React product and a Convex backend: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Work with relational databases such as PostgreSQL to model data, write queries, and support data integrity and performance.",
				did: "Found a critical privacy flaw in a database review at iA Financial Group and helped fix it, protecting 10,000+ clients' data.",
				item: "ia-financial",
			},
			{
				asked: "Exposure to AI development tools, LLMs, or AI-driven features is a plus.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, using image embeddings, vector search and a self-hosted LLM over 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
		],
	},
	'cohere-forward-deployed': {
		short: "Forward Deployed Engineer",
		questions: ["How did he cut request latency 10x?","What did he monitor at Shopify?"],
		matches: [
			{
				asked: "Expand performance and latency monitoring, from time to first token to tail latency.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Improved performance across a stack, from application code to Kubernetes resource configuration.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Worked with product teams whose goals were not identical to yours",
				did: "Built Shop App's photo search with another intern, PMs, designers and help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	roblox: {
		short: "Rendering Engineer",
		questions: ["Has he written production C++?","Has he worked on GPU or performance-sensitive code?"],
		matches: [
			{
				asked: "Highly proficient in modern C++.",
				did: "Got a security-feature PR merged into Redpanda’s open-source C++ code, unblocking Shopify’s data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Improve the performance, memory usage, and stability of our graphics pipeline across all platforms, including desktop, mobile, console, and VR.",
				did: "Built photo search over 55M+ images in under 3 seconds at Shopify, with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "Design, code, and test innovative features for our core rendering engine, navigating the full development lifecycle from initial design to production deployment.",
				did: "Wrote FlightO in C++17: an exact search that picks the visit order and the dates for the cheapest flights through several cities.",
				item: "flighto",
			},
		],
	},
	'oscar-health': {
		short: "Technical PM Intern",
		questions: ["How did he work with PMs and designers at Shopify?","What did he build for his law-firm clients?"],
		matches: [
			{
				asked: "Have communication experience working with software engineers, developers, and/or technical teams while in school or at a previous internship",
				did: "Built Shop App's photo search with another intern, PMs, designers and help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Develop a deep understanding of customer/user needs, facilitate communication such that users understand their relative priority and what they can expect from the Tech team at Oscar.",
				did: "Built an AI document workflow for immigration law firms: 10+ law firms use it, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Understanding of the Software Development Lifecycle (SDLC) from ideation through sunset",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	openai: {
		short: "Full-Stack Engineer, Youth Well-Being",
		questions: ["Has he shipped a consumer product to millions of users?","What has he built with AI agents?"],
		matches: [
			{
				asked: "building and shipping high-quality consumer products at scale",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Are comfortable working across the stack",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex and a React front end; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Experience building products that handle sensitive user data or require a high degree of user trust.",
				did: "At iA Financial he caught a critical privacy flaw in a database review and helped fix it, protecting the personal data of 10,000+ clients.",
				item: "ia-financial",
			},
		],
	},
	'empire-state-realty-trust': {
		short: "AI Intern",
		questions: ["How did he build the building-code RAG agent?","How does he measure whether an AI agent works?"],
		matches: [
			{
				asked: "Build and run evaluation sets to measure answer accuracy, citation quality, and hallucination rate",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "retrieval-augmented generation (RAG) or AI agent development through coursework, research, or personal projects",
				did: "Built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Support the integration of Microsoft Copilot, Claude, ChatGPT, and other AI tools into existing systems to enhance workflow efficiency",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	granted: {
		short: "Design Engineer",
		questions: ["What UI has he shipped to real users?","How does he use AI tools to prototype quickly?"],
		matches: [
			{
				asked: "you ship real product in modern front-end stacks (React / React Native or similar)",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex and a React front end; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "you use AI tools to prototype and ship fast",
				did: "At Shopify he ran a team of AI agents that tested approaches overnight in a sandbox, which hit the under-3-second target in 1 week instead of the expected 3, and shipped photo search in 6 weeks.",
				item: "shopify-visual-search",
			},
			{
				asked: "Make complex, AI-driven flows feel simple and trustworthy.",
				did: "Cherry Blossom has a verification step that checks every AI edit before a board goes to manufacturing, with 2,000+ monthly users.",
				item: "cherry-blossom",
			},
		],
	},
	mongodb: {
		short: "Software Engineer, Partner Integrations",
		questions: ["Has he built or consumed OAuth-based APIs?","How did he run services on Kubernetes at Shopify?"],
		matches: [
			{
				asked: "Solid understanding of distributed systems and experience implementing APIs and services in a microservice environment, including external-facing or third-party-consumed APIs",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Hands-on experience with modern JavaScript libraries and frameworks",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex and a React front end; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Improve observability, reliability, and security across partner-facing systems",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'try-picnic': {
		short: "Backend Engineer",
		questions: ["How did he move services to gRPC?","What did he build on Convex?"],
		matches: [
			{
				asked: "Architect and implement scalable backend systems and APIs.",
				did: "Built search over 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM, and took Shop App's photo search to 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Understanding of RESTful APIs, microservices, and distributed systems",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Familiarity with relational and/or NoSQL databases (e.g., PostgreSQL, MongoDB, Redis)",
				did: "Rebuilt payroll processing as an automated Python and C# pipeline over SQL and MongoDB data, cutting processing time 87% for 17,000+ weekly salaries.",
				item: "ia-financial",
			},
		],
	},
	beehiiv: {
		short: "AI Internal Tools Engineer",
		questions: ["What AI agents has he built for real users?","Has he built tools for non-engineering teams?"],
		matches: [
			{
				asked: "Shipped tools real people use every day, including LLM-powered ones: agents, MCP servers, tool calling, prompt design and evals—not just demos.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Build and ship the most efficient tool for each job, whether that's an agent, an MCP integration, a Slack bot, an internal app or a simple script.",
				did: "Built an AI document workflow now used by 10+ immigration law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Daily fluency with coding agents (Claude Code, Codex, Cursor or similar) and opinions on where they break.",
				did: "At Shopify he built with Claude Code and ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target in 1 week instead of 3.",
				item: "shopify-visual-search",
			},
		],
	},
	'liquid-ai': {
		short: "Vision Pre-Training Data",
		questions: ["How did he measure AgentGym against a baseline?","What did he build for the 55M+ image search?"],
		matches: [
			{
				asked: "You've worked with visual datasets or helped train or evaluate a vision model.",
				did: "Built photo search across 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM writing 7 search queries per photo.",
				item: "shopify-visual-search",
			},
			{
				asked: "Hands-on experience with large-scale training data.",
				did: "Built 200+ coding tasks as AI training data at Scale AI: wrote problems and ranked model answers.",
				item: "scale-ai",
			},
			{
				asked: "choose a fair baseline, and design a test to isolate its effect",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'collaborative-robotics': {
		short: "AI Research Engineer Intern",
		questions: ["How does AgentGym measure agents?","What robotics hardware work has he done?"],
		matches: [
			{
				asked: "Experience training ML models in Pytorch, Jax, or similar.",
				did: "Built NeuroVision, a multimodal PyTorch pipeline that processes 20,000+ neural response signals per second.",
				item: "neurovision",
			},
			{
				asked: "Experience with implementation of ML research models and methods.",
				did: "Built AgentGym, a self-improving agent framework on Hindsight Experience Replay and DPO, raising task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Build data pipelines and obsess over data quality.",
				did: "Built a document workflow used by 10+ immigration law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	hud: {
		short: "Research Engineer Intern",
		questions: ["How did AgentGym measure its 38% gain?","What did he build as AI training data at Scale AI?"],
		matches: [
			{
				asked: "Have hands-on experience with LLMs, agents, evals, or RL, through research, coursework, or your own projects",
				did: "Built AgentGym, a self-improving agent framework using Hindsight Experience Replay and DPO that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Turn real-world workflows into tasks, rubrics, and benchmarks that are realistic, gradable, and useful for RL training",
				did: "At Scale AI he built 200+ coding tasks as AI training data, writing problems and ranking model answers.",
				item: "scale-ai",
			},
			{
				asked: "A background in competitive programming, Olympiad medaling, or unusually strong independent projects",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'jobgether-product-manager': {
		short: "Detection and Surveillance PM",
		questions: ["Has he worked with monitoring alerts and dashboards?","How did he build the law-firm workflow?"],
		matches: [
			{
				asked: "Technical fluency and confidence collaborating with engineers on detection architecture, rules and signal design, and case management systems.",
				did: "Turned 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts at Shopify.",
				item: "shopify-visual-search",
			},
			{
				asked: "Understanding of real-time versus batch data processing pipelines and cross-asset detection platforms.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Ability to translate complex detection requirements and regulatory expectations into clear, actionable engineering specifications.",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	'gauntlet-product-manager': {
		short: "Credit Product Manager",
		questions: ["What has he built for business clients?","Has he owned a product from idea to users?"],
		matches: [
			{
				asked: "Experience working closely with engineering teams to translate complex business requirements into products.",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "A pragmatic approach to product management, with an emphasis on execution and measurable outcomes.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience building risk management, analytics or internal tooling products.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	't-mobile-ai-product': {
		short: "AI Product Innovation Intern",
		questions: ["What voice agents has he built?","How did he measure agent quality?"],
		matches: [
			{
				asked: "Hands-on experience building with LLMs or generative AI tools through coursework, research, internships or personal projects",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "experience with AI agents, RAG, voice AI or AI evaluation",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Evaluate AI assistant quality using call transcripts and session data",
				did: "Raised AgentGym's task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'winklevoss-capital': {
		short: "Performance Engineering Intern",
		questions: ["Has he worked on C++ code that has to run fast?","What math background does he have?"],
		matches: [
			{
				asked: "Fluency in C or C++, and the ability to read and reason about assembly",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Find the real bottlenecks. Profile how models execute and trace where time goes: memory traffic, data movement, cache behavior and instruction throughput.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and built photo search over 55M+ images that answers in under 3 seconds.",
				item: "shopify-infra-security",
			},
			{
				asked: "Hands-on work with SIMD intrinsics (AVX-512, NEON) or hand-tuned assembly",
				did: "Taught 1,500+ students AI tools in hands-on workshops at 10+ universities and hackathons, across his Intel and Adobe ambassador roles.",
				item: "intel-ambassador",
			},
		],
	},
	quora: {
		short: "ML Platform New Grad",
		questions: ["How did he serve a model in production?","Has he been on call for a live system?"],
		matches: [
			{
				asked: "Participate in the team's on-call rotation, helping resolve production issues as you grow your knowledge and ownership of the platform",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Exposure to Kubernetes, Docker, or cloud technologies like AWS",
				did: "Cut internal request latency 10x at Shopify by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Coursework or hands-on experience with ML frameworks such as PyTorch or TensorFlow",
				did: "Built NeuroVision, a multimodal PyTorch pipeline that processes 20,000+ neural response signals per second.",
				item: "neurovision",
			},
		],
	},
	'careers-epeconsulting': {
		short: "Automation Engineer",
		questions: ["Has he built automation pipelines in Python?","What infrastructure work has he done at Shopify?"],
		matches: [
			{
				asked: "Strong proficiency in Python with experience building production systems",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Solid understanding of Kubernetes and container orchestration",
				did: "At Shopify Infrastructure Security he used kubectl to get into Kubernetes pods and wrote Terraform to manage infrastructure as code.",
				item: "shopify-infra-security",
			},
			{
				asked: "Hands-on experience utilizing agentic software development practices",
				did: "On Shopify's photo search he ran a team of AI agents that tested approaches overnight in a sandbox, which hit the under-3-second target in 1 week instead of the expected 3.",
				item: "shopify-visual-search",
			},
		],
	},
	superhuman: {
		short: "ML Research Intern",
		questions: ["How did he train agents on their own failed runs?","What did he ship at Shopify at scale?"],
		matches: [
			{
				asked: "Proficiency in Python and experience with a deep learning framework such as PyTorch",
				did: "Built AgentGym, a self-improving agent framework on Hindsight Experience Replay and DPO, that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Regular use of AI agents for both research and software development, with experience validating generated code and experimental results",
				did: "Built 200+ coding tasks as AI training data at Scale AI and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
			{
				asked: "make them practical to use at production-scale",
				did: "Took Shop App's photo search from a hackathon win to 20M+ users, with search over 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
		],
	},
	terrapower: {
		short: "AI Developer Intern",
		questions: ["How did he build the building-code RAG agent?","Has he built agents that real teams use?"],
		matches: [
			{
				asked: "Work directly with Natrium project staff to understand their needs, then prototype, gather feedback, and iterate.",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Experience calling an LLM API (OpenAI, Anthropic, Azure OpenAI) or building a simple chatbot or RAG project.",
				did: "Built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: "linea",
			},
			{
				asked: "Interest in large language models and generative AI, with some hands-on experimentation.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	lyft: {
		short: "Product Manager, Rider App",
		questions: ["How did he take photo search from a hackathon win to 20M+ users?","What has he built that real users run every month?"],
		matches: [
			{
				asked: "Has delivered technology related projects, products or features directly in either a company or as a personal project",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, built with another intern, PMs, designers and help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with creating dashboards for the visualization of data",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience automating recurring tasks with AI",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	mercor: {
		short: "Backend Software Engineer",
		questions: ["How did he build the law-firm document workflow?","What did he do to make Shop App's photo search reliable?"],
		matches: [
			{
				asked: "Own reliability and observability for workflows where a silent failure means a corrupted result, not just a 500",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Production backend experience with strong opinions about what ages well and why",
				did: "Built Cherry Blossom's TypeScript backend on Convex, with 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Comfort working in Python on AWS with Postgres",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	nexxen: {
		short: "Software Engineer 2",
		questions: ["How did he build the payroll pipeline?","What data has he processed at scale?"],
		matches: [
			{
				asked: "Build and maintain high-volume, performant and scalable data pipelines and ETLs across batch and streaming systems.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Familiarity with streaming systems such as Kafka.",
				did: "His security-feature PR was merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Practical experience with productionizing deep learning and machine learning models.",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'disco-junior-ai': {
		short: "Junior AI Product Engineer",
		questions: ["How did he build Cherry Blossom?","How does he check what AI coding tools write?"],
		matches: [
			{
				asked: "You've built something on your own that actually works",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Comfortable with JavaScript or TypeScript, Python and SQL, and working with APIs.",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Turn failures you find into eval cases and automated checks.",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'cohere-forward-deployed-2': {
		short: "Forward Deployed Infra Engineer",
		questions: ["Has he used Terraform and Kubernetes in production?","What did he ship to customers at Cherry Blossom?"],
		matches: [
			{
				asked: "Run safe, repeatable upgrades across customer environments, with progressive rollouts and clear rollback paths.",
				did: "Shipped Shop App's photo search behind feature flags with an A/B test, rolling it out to millions of users step by step while watching for problems.",
				item: "shopify-visual-search",
			},
			{
				asked: "Maintain the infrastructure of managed environments as code, with Terraform, Helm and GitOps.",
				did: "At Shopify he wrote Terraform to manage infrastructure as code, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Written software in Python or Go.",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'multiply-labs': {
		short: "Planning Software Engineer",
		questions: ["How does FlightO pick the cheapest trip?","What has he built in C++?"],
		matches: [
			{
				asked: "Solid data structures and algorithms, especially graphs and search",
				did: "Built FlightO, which finds the cheapest flights for a trip through several cities: an exact search picks the visit order and the dates, in C++.",
				item: "flighto",
			},
			{
				asked: "Strong Python: idiomatic, well-tested code",
				did: "Built AgentGym in Python, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Take a well-scoped task from an open question to merged, tested code",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	apple: {
		short: "AIML Research Resident",
		questions: ["How did he measure AgentGym's 38% gain?","Has he trained or fine-tuned models himself?"],
		matches: [
			{
				asked: "Candidates should have experience completing a moderate-sized software project",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "RL-based post-training against objectives that can't be differentiated",
				did: "Built AgentGym, a self-improving agent framework on Hindsight Experience Replay and DPO, that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Large Language Models / Generative AI",
				did: "Built 200+ coding tasks as AI training data at Scale AI: wrote problems and ranked model answers.",
				item: "scale-ai",
			},
		],
	},
	'hanover-park': {
		short: "Product Engineer",
		questions: ["How did he build Cherry Blossom's TypeScript backend?","Has he shipped LLM features to real users?"],
		matches: [
			{
				asked: "Strong TypeScript, React, and backend engineering skills, with the ability to own complex features from database to UI",
				did: "Built Cherry Blossom with a TypeScript backend on Convex; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "You've shipped production LLM-powered features",
				did: "Took Shop App's photo search, with a self-hosted LLM writing 7 search queries per photo, from his hackathon win to 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "A track record of independently shipping meaningful products quickly",
				did: "Built the Used-Car Deal Finder at Hack the North 2026, rebuilt as a Go crawler and a Rust pricing engine on Cloudflare Workers, and it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'samsung-research-america': {
		short: "Speech Research Intern",
		questions: ["How did AgentGym measure its 38% gain?","How does the hotel voice agent turn speech into text?"],
		matches: [
			{
				asked: "Proficiency in PyTorch and a solid understanding of Transformer/Conformer architectures.",
				did: "Built NeuroVision, a multimodal PyTorch pipeline that processes 20,000+ neural response signals per second.",
				item: "neurovision",
			},
			{
				asked: "design and test targeted training strategies (e.g., fine-tuning or freezing specific layers) to address the identified issues.",
				did: "Built AgentGym on Hindsight Experience Replay and DPO; it raised task success 38% over the base agent across 24,000 traces, with 98% lower compute cost.",
				item: "agentgym",
			},
			{
				asked: "Basic knowledge of ASR (CTC/RNN-T, WER evaluation, etc.).",
				did: "Built Hotel Jaro's front-desk voice agent with Whisper speech-to-text; it handled 1,000+ guest calls, 80% with no staff.",
				item: "hotel-jaro-voice",
			},
		],
	},
	cyngyn: {
		short: "Software Engineer Autonomy",
		questions: ["Has he worked in C++ on a team?","Is he open to relocating to Mountain View?"],
		matches: [
			{
				asked: "Proficiency writing C++ in a collaborative software environment",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Proficiency in Python.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Contribute to tooling and metrics for performance validation and continuous testing frameworks.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'mistral-ai': {
		short: "AI Scientist, RSI",
		questions: ["How does AgentGym learn from failed runs?","What did he train with PyTorch?"],
		matches: [
			{
				asked: "Build agents and harnesses with strong research taste",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Hands-on experience with AI frameworks like PyTorch or JAX",
				did: "Built a multimodal PyTorch pipeline that turns video and audio into 20,000+ neural response signals per second.",
				item: "neurovision",
			},
			{
				asked: "Strong engineering competence: ability to design complex software systems and transition them into production environments.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, searching 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
		],
	},
	genentech: {
		short: "ML Scientist",
		questions: ["Has he trained models with reinforcement learning?","What did he measure in AgentGym?"],
		matches: [
			{
				asked: "reinforcement learning",
				did: "Raised an AI agent framework's task success 38% over the base agent across 24,000 traces, using Hindsight Experience Replay plus DPO.",
				item: "agentgym",
			},
			{
				asked: "Experience developing open-source packages preferred.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Excellent skills in technical writing & communication",
				did: "Taught AI tools in hands-on workshops at 10+ universities and hackathons to 1,500+ students across his Intel and Adobe ambassador roles.",
				item: "intel-ambassador",
			},
		],
	},
	'gauntlet-networks': {
		short: "Early Career Software Engineer",
		questions: ["Has he worked on production backend services?","What has he built with LLMs and agents?"],
		matches: [
			{
				asked: "Experience building AI-powered applications, agents, or LLM integrations.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Experience developing backend services, APIs, distributed systems, or event-driven architectures.",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Meaningful open-source contributions, hackathon projects, published research, or technically sophisticated personal projects.",
				did: "Built the Used-Car Deal Finder, a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers, with 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'robinhood-compute': {
		short: "Compute Platform Engineer",
		questions: ["What infrastructure work did he do at Shopify?","Has he worked with Kubernetes and Terraform?"],
		matches: [
			{
				asked: "Identify performance bottlenecks in production environments and implement automated solutions to enhance platform availability.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience deploying, debugging, and managing large-scale distributed systems or containerized platforms in a production environment.",
				did: "Took Shop App's photo search to 20M+ users and built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Your work will directly help our infrastructure scale efficiently while maintaining a high standard of safety and system uptime.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline, and found a critical privacy flaw protecting 10,000+ clients' data.",
				item: "ia-financial",
			},
		],
	},
	clear: {
		short: "Data Engineer I",
		questions: ["How did he automate the payroll pipeline?","What monitoring has he built for production systems?"],
		matches: [
			{
				asked: "Build and maintain SQL and Python pipelines that deliver reliable datasets to Snowflake.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Add automated data quality checks and monitor pipeline runs and dataset freshness.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Debugging data issues methodically and using tests and version control to make changes safely.",
				did: "Reviewed AI-written code in 4 languages at Scale AI, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	hellohera: {
		short: "Foundations Software Engineer",
		questions: ["How did he build the Cherry Blossom backend?","What did he do to cut latency 10x at Shopify?"],
		matches: [
			{
				asked: "Proven experience designing maintainable, high-performance systems across cloud infrastructure (AWS or similar), SQL and non-SQL databases, consumer-scale APIs, and service-oriented architecture.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "use LLMs to turn unstructured insurer responses (like letters and denials) into structured learnings",
				did: "Built an AI document workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "shipping pragmatic foundations close to the product and real users",
				did: "Built an AI agent that designs circuit boards from plain English: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'triumph-labs': {
		short: "Data Engineer",
		questions: ["What data pipelines has he built?","Has he worked with data streaming?"],
		matches: [
			{
				asked: "Building and improving software systems to support Triumph's growing data needs.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Working across teams to take complex technical problems from idea to production.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Partnering with Data Science to help bring data-driven solutions into production.",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	simpleclosure: {
		short: "Forward Deployed Engineer",
		questions: ["What has he delivered directly to clients?","Has he built data pipelines for AI training data?"],
		matches: [
			{
				asked: "you write Python and SQL",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline, and found a critical privacy flaw in a database review.",
				item: "ia-financial",
			},
			{
				asked: "forward deployed, implementation, professional services, or other customer-facing engineering role",
				did: "Built an AI document workflow end to end for immigration law firms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "hands-on work producing training or evaluation data for models",
				did: "Built 200+ coding tasks as AI training data, writing problems and ranking model answers.",
				item: "scale-ai",
			},
		],
	},
	planetlabs: {
		short: "Edge AI Intern",
		questions: ["Has he run models on a GPU?","How did he measure AgentGym's gain?"],
		matches: [
			{
				asked: "Experience with computer vision, machine learning, and deep learning-based approaches",
				did: "Built photo search that matches each photo across 55M+ images in under 3 seconds, with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience working with Python and version control tools like Git",
				did: "Built NeuroVision in Python and PyTorch, a multimodal pipeline that handles 20,000+ neural response signals per second.",
				item: "neurovision",
			},
			{
				asked: "Experience leading machine learning projects end-to-end from ideation, data curation, model development, validation and testing.",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	prophet: {
		short: "AI Foundry Software Intern",
		questions: ["What agents has he built and how did he measure them?","Has he built with MCP?"],
		matches: [
			{
				asked: "You've built at least one tool that people used",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "You've built a web application end to end",
				did: "Built the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers, with 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "A habit of measuring your own work",
				did: "Raised AgentGym's task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	twitch: {
		short: "Software Engineer I",
		questions: ["Has he worked in Go and TypeScript?","What has he shipped to millions of users?"],
		matches: [
			{
				asked: "Write and maintain code in Go, TypeScript, or other languages in our stack",
				did: "He built the Used-Car Deal Finder (2,000+ users) at Hack the North 2026, then rebuilt it as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Demonstrated ability to translate business and product requirements into technical solutions, ideally in monetization or high-traffic consumer products",
				did: "He took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Proficient experience level in one or more of the following language: Go, Typescript, Ruby, Java, C++",
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: "cherry-blossom",
			},
		],
	},
	'mercor-member-of': {
		short: "Fraud Engineering MTS",
		questions: ["How did he measure that AgentGym's agents actually improved?","How did he take Shop App's photo search into production?"],
		matches: [
			{
				asked: "Strong software engineering fundamentals, strong Python and SQL, and experience building production systems at scale.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Design and deploy machine learning models and AI agents that make decisions in live detection systems.",
				did: "Raised task success 38% over the base agent across 24,000 traces with AgentGym, his self-improving agent framework.",
				item: "agentgym",
			},
			{
				asked: "Build the evaluations and experiments that show what works, and take promising research into production.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	workwhilejobs: {
		short: "Backend Engineer",
		questions: ["What has he built in Python?","Has he handled money or payroll data?"],
		matches: [
			{
				asked: "Deep experience in backend development in Python, with a strong sense of how backend systems shape user-facing experiences",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Comfort working with banking, card, or payments partner APIs and the messy reality of third-party integrations",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Take the lead on key initiatives, guiding projects from design through implementation, delivery, and ongoing improvement",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	gradial: {
		short: "AI Agents Engineer",
		questions: ["How did AgentGym learn from failed runs?","What did he build at Cherry Blossom?"],
		matches: [
			{
				asked: "Build the core components of Gradial’s agents, including planning, tool use, execution, and recovery across multi-step workflows.",
				did: "Built the AI agent behind Cherry Blossom, which designs circuit boards from plain English with a step that checks every AI edit before a board goes to manufacturing; it has 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Design and run model training and post-training experiments to improve behaviors such as tool selection, instruction following, and task completion.",
				did: "Built AgentGym, a self-improving agent framework using Hindsight Experience Replay and DPO that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Build and curate training and evaluation datasets from agent traces, failure cases, and representative customer workflows.",
				did: "At Scale AI he built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
		],
	},
	'planet-labs-radiometry-calibration': {
		short: "Radiometry Software Intern",
		questions: ["Has he built data pipelines in Python?","How did he measure AgentGym's results?"],
		matches: [
			{
				asked: "Experience building software with scientific computing in Python (e.g., NumPy, SciPy, Pandas, or similar)",
				did: "Built a multimodal PyTorch pipeline in Python that turns a video's picture and sound into 20,000+ neural response signals per second.",
				item: "neurovision",
			},
			{
				asked: "Experience conducting research projects and clearly presenting research findings",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Programming in Rust",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers, with 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'planet-labs-gtm-business': {
		short: "GTM Systems Intern",
		questions: ["What has he automated for clients?","Has he built integrations between APIs?"],
		matches: [
			{
				asked: "eliminate manual data entry, and deploy AI-driven automations that improve efficiency",
				did: "Built an AI document workflow for immigration law firms: 10+ firms use it, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "isolate repetitive administrative bottlenecks",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Foundational proficiency in Go, Python, JavaScript/Node.js, or SQL.",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine on Cloudflare Workers, now with 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'nooks-member-of': {
		short: "Member of Technical Staff",
		questions: ["How did he train models in AgentGym?","What did he build at Cherry Blossom?"],
		matches: [
			{
				asked: "Build evaluations that show whether a model is ready to ship.",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent without the loop, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Own the path from research to production.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "investigate failures that surface in real customer use",
				did: "Built Cherry Blossom's AI agent, which has 2,000+ monthly users and 10,000+ boards built, with a verification step that checks every AI edit before a board goes to manufacturing.",
				item: "cherry-blossom",
			},
		],
	},
	'nvidia-technology-ai': {
		short: "AI Developer Technology Engineer",
		questions: ["What has he built in C++?","What has he run on a GPU?"],
		matches: [
			{
				asked: "strong knowledge of C/C++, software design, programming techniques, and AI algorithms",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience with parallel programming, ideally CUDA C/C++",
				did: "Built NeuroVision's multimodal PyTorch pipeline, which turns video and audio into 20,000+ neural response signals per second on a 48GB VRAM GPU.",
				item: "neurovision",
			},
			{
				asked: "Study and develop state of the art techniques in deep learning, machine learning",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'samsung-research-america-voice': {
		short: "Speech Research Intern",
		questions: ["How did he build the hotel voice agent?","Has he trained neural networks in PyTorch?"],
		matches: [
			{
				asked: "Python and PyTorch, with experience training neural networks",
				did: "In AgentGym, built in Python and PyTorch, self-hosted models train with DPO on pairs made from agent failures, raising task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Android app development or on-device ML (TensorFlow Lite, ONNX)",
				did: "Rebuilt Translator-AI as an Android app in Kotlin, where Google's ML Kit reads the text, detects the language and translates on the phone.",
				item: "translator-ai",
			},
			{
				asked: "The intern will work across simulation, training, evaluation and real-time deployment",
				did: "Built a hotel's front-desk voice AI agent, where Whisper turns the guest's speech into text and ElevenLabs speaks the reply; it has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
		],
	},
	anthropic: {
		short: "Applied AI Associate",
		questions: ["Has he built agents with Claude?","Has he worked directly with customers?"],
		matches: [
			{
				asked: "Experience designing and building agents",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Comfort presenting technical concepts and adapting communication style for different audiences",
				did: "Taught AI tools in hands-on workshops at 10+ universities and hackathons, reaching 1,500+ students across his Intel and Adobe ambassador roles.",
				item: "intel-ambassador",
			},
			{
				asked: "Demonstrated ability to build functional applications, tools, or technical projects",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	sephora: {
		short: "Applied AI Intern",
		questions: ["How did he build the RAG search in Linea?","How did he measure AgentGym's 38% gain?"],
		matches: [
			{
				asked: "Experience developing applications with large language models, retrieval-augmented generation, embeddings, vector databases, tool calling, or agentic frameworks.",
				did: "Built Linea, where building-code and permit data (500K+ nodes) is searched with GraphRAG and vector search through an MCP server.",
				item: "linea",
			},
			{
				asked: "Build agentic AI solutions capable of reasoning, retrieving information, using tools, and orchestrating multi-step workflows.",
				did: "Built an AI agent for an architecture firm that checks building designs against the building code, using RAG over tens of thousands of rules and answering in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Demonstrated experience building and evaluating machine learning or deep learning models.",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	'amazon-development-early': {
		short: "Robotics Software Engineer",
		questions: ["Has he worked on large distributed systems?","What C++ has he written?"],
		matches: [
			{
				asked: "Build and maintain resilient distributed systems that are scalable, fault-tolerant, and cost-effective",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with at least one general-purpose programming language such as Java, Python, C++, C#, Go, Rust, or TypeScript",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "contributing to open-source projects",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	'accenture-ai-ml': {
		short: "AI Safety Scientist Intern",
		questions: ["How does AgentGym find why agents fail?","What did he secure at Shopify?"],
		matches: [
			{
				asked: "Build AI safety into Accenture offerings through runtime protection, AI security, agent safeguards, monitoring, and incident readiness",
				did: "Built Cherry Blossom's verification step that checks every AI edit before a board goes to manufacturing, used by 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "build data flywheels that turn real-world interactions, failures, and adversarial signals into more secure and reliable AI agents",
				did: "Built AgentGym, whose proxy logs every step of every run and learns from the agent's failures, raising task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "evaluate, secure, and govern real-world AI systems",
				did: "Built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
		],
	},
	eulerity: {
		short: "Forward Deployed Engineer Intern",
		questions: ["What has he built for real clients?","How does he review AI-written code?"],
		matches: [
			{
				asked: "Work directly with our clients to deploy our APIs, SDKs, and UXs into their existing architectures",
				did: "Built AI tools end to end for 4 business clients, including a document workflow used by 10+ immigration law firms with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Build working integrations, automations, and AI agents that connect our platform to client systems and third-party APIs, and own them through to production",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Hands-on experience with LLM APIs or AI automation workflows, and rigor about reviewing AI-generated code before you ship it",
				did: "Built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
		],
	},
	'eulerity-ai-first': {
		short: "Product Manager Intern",
		questions: ["How has he run product work at Cherry Blossom?","How does he use AI tools to build?"],
		matches: [
			{
				asked: "You've shipped something real",
				did: "Cherry Blossom, an AI agent that designs circuit boards from plain English, has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Experience with LLMs, AI agent frameworks, or AI-assisted product development",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Prototype your ideas yourself with AI tools, so the team reacts to something that runs instead of a document",
				did: "Built the Used-Car Deal Finder at Hack the North 2026, which prices each listing against similar local ones and has 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'twitch-i-product': {
		short: "Software Engineer I",
		questions: ["How did he build search over 55M+ images in under 3 seconds?","Has he run an A/B test on a launch?"],
		matches: [
			{
				asked: "Proficiency in at least one backend language (Go, Java, Python or similar) and front-end stack (React, GraphQL), and willingness to work across both",
				did: "Wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Design, build, and ship backend services that retrieve and rank content at high request volume and low latency.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds with image embeddings and vector search.",
				item: "shopify-visual-search",
			},
			{
				asked: "Take features from design through launch and A/B test, and use the results to decide what ships.",
				did: "Shipped Shop App's photo search in 6 weeks behind feature flags with an A/B test, rolling it out step by step to millions of users while watching for problems.",
				item: "shopify-visual-search",
			},
		],
	},
	'mirego-role': {
		short: "Software Developer Intern",
		questions: ["What has he shipped to real users on mobile or web?","Can he work in French?"],
		matches: [
			{
				asked: "You'll use cutting-edge technologies and tools to develop web or mobile applications within an experienced and passionate team.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, with help from 10 experienced engineers, with Swift and Kotlin clients.",
				item: "shopify-visual-search",
			},
			{
				asked: "You can tell us about your personal, internship, or academic projects (ideally those completed beyond academic requirements).",
				did: "Built the Used-Car Deal Finder at Hack the North 2026 as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "You show initiative, autonomy, and you're not afraid to ask questions or propose ideas.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	opusclip: {
		short: "Product Manager Intern",
		questions: ["How did he ship photo search to 20M+ users?","What has he built that works with video?"],
		matches: [
			{
				asked: "Test AI feature quality: run test cases and blind tests, and flag what needs to be improved.",
				did: "At Scale AI he built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Query data from Mixpanel to answer product questions and track how launches perform.",
				did: "At Shopify he turned 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts to watch how photo search ran for 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Good taste in video and social content.",
				did: "He built NeuroVision, which predicts how viewers' brains respond to a video and suggests edits, in a PyTorch pipeline over 20,000+ neural response signals per second.",
				item: "neurovision",
			},
		],
	},
	benchling: {
		short: "Data Platform Engineer",
		questions: ["What has he built with data streaming?","Has he been on call for a production system?"],
		matches: [
			{
				asked: "Build and maintain distributed data systems that stream, move, and transform Benchling data at scale",
				did: "His security-feature PR was merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Help keep our pipelines reliable by adding monitoring and alerting, investigating issues, and joining the on-call rotation",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "A desire to have ownership over building key pieces of product and/or platform.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'qualtrics-ii-persist': {
		short: "Software Engineer II",
		questions: [],
		matches: [
			{
				asked: "Build scalable, reliable backend services and web interfaces to solve customer problems",
				did: "Wrote Cherry Blossom's TypeScript backend on Convex; its AI agent designs circuit boards from plain English for 2,000+ monthly users, with 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Exposure to web infrastructure and distributed systems",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Has contributed to scalable, fast, robust web-based solutions that solve complex business problems",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, searching 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
		],
	},
	gitlab: {
		short: "Backend Engineer (Python)",
		questions: [],
		matches: [
			{
				asked: "Experience building and maintaining production Python applications",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Experience evaluating large language model (LLM) systems, such as benchmarking agents or workflows",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "using metrics, logs, and traces to investigate run quality, token usage, latency, and cost",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	block: {
		short: "Cloud Infrastructure Engineer",
		questions: [],
		matches: [
			{
				asked: "Help engineers spot risky changes before they reach production.",
				did: "Diagnosed and fixed a major Google Cloud firewall misconfiguration affecting 75+ resources at Shopify.",
				item: "shopify-infra-security",
			},
			{
				asked: "Hands-on Terraform experience",
				did: "At Shopify he wrote Terraform to manage infrastructure as code, working in Linux and Bash and using kubectl to get into Kubernetes pods.",
				item: "shopify-infra-security",
			},
			{
				asked: "Investigate production incidents, improve monitoring",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	thinkofus: {
		short: "Full-Stack Engineer",
		questions: [],
		matches: [
			{
				asked: "Experience building and operating full-stack web applications and APIs in production.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex, 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Experience with .NET/C# and Azure, or transferable experience in modern stacks such as TypeScript/Node.js or Python and cloud platforms.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries at iA Financial Group, with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "You bring a security and privacy reflex to everything you build",
				did: "Fixed a firewall misconfiguration affecting 75+ Google Cloud resources at Shopify, and cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	'thinkofus-data-focused': {
		short: "Data-Focused Software Engineer",
		questions: [],
		matches: [
			{
				asked: "Build and maintain pipelines that move data from our products into our analytics platform (Databricks).",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries by rebuilding it as an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Experience building and maintaining full-stack software or backend services in production.",
				did: "Built Cherry Blossom's TypeScript backend on Convex, which has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Experience integrating application software with data platforms, event streams, analytics systems, or external APIs.",
				did: "His security-feature PR was merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	unconventionalinc: {
		short: "Member of Technical Staff",
		questions: ["Has he worked with circuit simulation?","What has he built in PyTorch?"],
		matches: [
			{
				asked: "Writing performance-critical code using C++ and Python",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Knowledge of artificial intelligence/machine learning, including the internals of deep learning frameworks",
				did: "Built a multimodal PyTorch pipeline that turns video and audio into 20,000+ neural response signals per second on a 48GB VRAM GPU.",
				item: "neurovision",
			},
			{
				asked: "physics-based simulations of analog circuits",
				did: "Built Cherry Blossom's board agent, which edits, simulates and checks a circuit board before it is ordered, drawing on 15,000 past circuits.",
				item: "cherry-hardware-agent",
			},
		],
	},
	abridge: {
		short: "Machine Learning MTS",
		questions: ["Which medical NLP problem would a new MTS own first?","How does the Science team measure a model before it ships to clinicians?"],
		matches: [
			{
				asked: "Strong programming skills with proven experience crafting, prototyping, and delivering machine learning solutions into production.",
				did: "At Shopify he took Shop App's photo search to 20M+ users, searching 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with deep learning libraries (e.g. PyTorch, Jax, Tensorflow) and platforms, multi-GPU training, and statistical analyses of observational and experimental data.",
				did: "AgentGym raised task success 38% over the base agent across 24,000 traces, using Hindsight Experience Replay plus DPO.",
				item: "agentgym",
			},
			{
				asked: "Significant real-world impact, as demonstrated through open source contributions and deployed technology.",
				did: "Cherry Blossom, an AI agent that designs circuit boards from plain English, has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'blossom-health': {
		short: "Applied AI Engineer",
		questions: ["How did you test and monitor the hotel voice agent?","How do you check an agent's answers before they reach users?"],
		matches: [
			{
				asked: "building and shipping LLM-powered applications or AI products in production",
				did: "Built a voice AI agent for a hotel front desk that handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "retrieval-augmented generation (RAG), structured outputs",
				did: "Built an agent that checks building designs against the building code, using RAG over tens of thousands of rules and answering in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Develop evaluation frameworks, observability, and feedback loops",
				did: "Built AgentGym, which logs every step of every agent run, scores each run and turns failures into training data, raising task success 38%.",
				item: "agentgym",
			},
		],
	},
	'jobgether-product-manager-2': {
		short: "Credit Product Manager",
		questions: ["Has he worked with product managers and designers?","What has he built for a financial company?"],
		matches: [
			{
				asked: "Experience collaborating closely with engineering teams to translate complex business requirements into practical, scalable products.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Identify opportunities to improve institutional-facing products, risk management infrastructure, analytics, and internal tooling.",
				did: "Cut iA Financial Group's payroll processing time 87% for 17,000+ weekly salaries with an automated pipeline in Python and C#.",
				item: "ia-financial",
			},
			{
				asked: "Regular use of AI tools to enhance research, analysis, prototyping, and product workflows.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, which has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'blossom-health-member-of': {
		short: "Member of Technical Staff",
		questions: ["Has he built backend services in TypeScript?","How did he take photo search to 20M+ users?"],
		matches: [
			{
				asked: "You've demonstrated meaningful technical ownership, independently delivering complex features or systems from concept to production.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "You have experience designing, building, or scaling distributed systems, backend infrastructure, APIs, or complex software applications.",
				did: "Cut internal request latency 10x at Shopify by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "You're highly proficient in Python and/or TypeScript, with experience building production applications and backend services.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'blossom-health-role': {
		short: "Software Engineer",
		questions: ["How has he built AI workflows for real clients?","What has he shipped in TypeScript and Python?"],
		matches: [
			{
				asked: "Develop AI-native functionality: Integrate intelligent automation, LLM-powered capabilities, and AI-driven workflows into real-world healthcare products.",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "You're highly proficient in Python and/or TypeScript, with experience building and shipping production software.",
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Own engineering projects end-to-end: Take features from initial problem definition and technical design through development, testing, deployment, and iteration.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	inferact: {
		short: "Post-Training Infrastructure",
		questions: ["Has he fine-tuned and served LLMs with vLLM?","How did AgentGym train agents on failed runs?"],
		matches: [
			{
				asked: "Applied knowledge of PPO, GRPO, or related post-training approaches.",
				did: "Built AgentGym, a self-improving agent framework on Hindsight Experience Replay and DPO that raised task success 38% over the base agent.",
				item: "agentgym",
			},
			{
				asked: "Make long-running workloads resilient through effective checkpointing, automated recovery, observability, and incident response.",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "contribute to vLLM and related open-source projects",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	judgmentlabs: {
		short: "Deployment Engineer",
		questions: ["What has he deployed for customers?","How does he measure and improve AI agents?"],
		matches: [
			{
				asked: "Experience deploying AI or LLM-based systems into real production environments.",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "Comfort owning customer engagements end-to-end, from the first call through successful production adoption.",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Comfort prototyping and shipping changes quickly with coding agents.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	'mercor-backend-infrastructure': {
		short: "Backend Infrastructure Engineer",
		questions: ["How did he move Shopify's services to gRPC?","What did he build on the Cherry Blossom backend?"],
		matches: [
			{
				asked: "Improve the performance and efficiency of hot paths, and make architectural changes that bend the cost curve.",
				did: "Cut internal request latency 10x at Shopify by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "write code you're proud of in Python or Go",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "you see a gap, write the proposal, ship it, and stand behind it in production",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	parambil: {
		short: "Forward Deployed Engineer",
		questions: ["How did he build the law-firm workflow?","What voice agents has he built?"],
		matches: [
			{
				asked: "Extend our Filevine, SmartAdvocate and Litify integrations, and write agent workflows",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Onboard firms: connect their systems, build their Case Guides and apply them to live cases",
				did: "Built AI tools end to end for 4 business clients, from immigration law firms to an architecture firm and Hotel Jaro.",
				item: "law-firm-workflow",
			},
			{
				asked: "Comfort with TypeScript or Python, APIs and SQL",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, in TypeScript and React; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'salesforce-pm': {
		short: "Product & Program Management",
		questions: ["How does he turn customer feedback into product requirements?","How did he plan and roll out photo search at Shopify?"],
		matches: [
			{
				asked: "Partner with Product Managers to support product discovery, requirements gathering, and feature planning.",
				did: "He scoped a building-code agent with an architecture firm in a design doc, visited their office to see how the architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Help synthesize Voice of the Customer (VOC), stakeholder feedback, research, and product insights into actionable themes for building Digital Sales Room for Customer Self-serve.",
				did: "He turned immigration forms into one guided questionnaire that applicants answer themselves in English, French, Spanish, Chinese or Hindi; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Support release readiness by coordinating status, documentation, dependencies, communications, and follow-up actions.",
				did: "At Shopify, photo search shipped in 6 weeks behind feature flags with an A/B test and rolled out to millions of users step by step; he built its 9 Grafana dashboards and wrote runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	proofpoint: {
		short: "AI Engineer Intern",
		questions: ["What machine learning models has he trained and evaluated?","How did he build AI tools for business clients?"],
		matches: [
			{
				asked: "Experience with machine learning and statistical modeling, including regression, classification, feature engineering, and model evaluation, through coursework or projects.",
				did: "Built a Valorant predictor end to end: round-history features, one XGBoost model per map, scored with accuracy and log-loss against a most-common-site baseline.",
				item: "valorant-spike-predictor",
			},
			{
				asked: "Experience or coursework involving LLMs, RAG, embeddings or vector search, prompt engineering, or LLM APIs such as OpenAI or Anthropic.",
				did: "Built the matching for Shop App's photo search: 55M+ images searched in under 3 seconds with image embeddings, vector search and a self-hosted LLM writing 7 search queries per photo.",
				item: "shopify-visual-search",
			},
			{
				asked: "translate business problems into scalable technical solutions that deliver measurable value",
				did: "Built AI tools end to end for 4 business clients; his immigration-forms workflow, with FastAPI services, is used by 10+ law firms and saves about 8 hours per client.",
				item: "law-firm-workflow",
			},
		],
	},
	virtu: {
		short: "Site Reliability Engineer Intern",
		questions: ["Has he worked in Linux and Bash?","Has he built low-latency services?"],
		matches: [
			{
				asked: "Excellent working knowledge of Linux environments",
				did: "At Shopify he worked day to day in Linux and Bash, writing scripts and using kubectl to get into Kubernetes pods.",
				item: "shopify-infra-security",
			},
			{
				asked: "Interest in high transaction environments and/or low-latency systems.",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "managing the deployment, maintenance, and enhancement of a sophisticated electronic trading system",
				did: "He shipped Shop App's photo search behind feature flags, rolling it out to millions of users step by step, and built 50+ alerts and 9 Grafana dashboards with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	hedge: {
		short: "New Grad Software Engineer",
		questions: ["How did he build the law-firm forms app?","How does he test AI agents?"],
		matches: [
			{
				asked: "Show us something you built that someone else used.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English; it has 2,000+ monthly users, including people at Tesla, Microsoft, LEGO and Plaid.",
				item: "cherry-blossom",
			},
			{
				asked: "Tools that turn emails, PDFs, and carrier responses into records brokers can check and update.",
				did: "Wrote the code that reads official immigration PDF forms and writes clients' answers back into them; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Tests that replay difficult submissions and measure how often our agents get the details right.",
				did: "Built AgentGym, whose proxy logs every step of every agent run and scores each run; task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	nintendo: {
		short: "Associate Engineer",
		questions: ["What has he built in C++?","Has he worked close to hardware?"],
		matches: [
			{
				asked: "Solid understanding of C, C++ or C# (or equivalent)",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Learns and contributes to the testing framework",
				did: "Wrote FlightO, a C++17 command line program built with CMake and tested with CTest; it plans 8 cities over a 90-day window in about 20 ms.",
				item: "flighto",
			},
			{
				asked: "Implements hardware solutions to defined specifications",
				did: "Built additions to Cherry Blossom's board agent so it runs circuit simulations and electrical, design-rule, thermal and EMC checks before a board is ordered.",
				item: "cherry-hardware-agent",
			},
		],
	},
	'actively-ai': {
		short: "Applied Research Engineer",
		questions: ["What did AgentGym's DPO training change?","How did he measure the 38% gain?"],
		matches: [
			{
				asked: "Strong exposure or interest in advancing ML systems through post-training, alignment, or related methods",
				did: "Built AgentGym, a self-improving agent framework using Hindsight Experience Replay and DPO, which raised task success 38% over the base agent.",
				item: "agentgym",
			},
			{
				asked: "Strong fundamentals in probability, statistics, and ML theory.",
				did: "Was a teaching assistant in Probability & Statistics and in Theory of Computation, helping 500+ students.",
				item: "laval-ta",
			},
			{
				asked: "Build evals that actually capture what matters.",
				did: "Built 200+ coding tasks as AI training data, writing problems and ranking model answers, and caught bugs in AI-written code across 4 languages.",
				item: "scale-ai",
			},
		],
	},
	'mercor-member-of-2': {
		short: "Evals Platform Engineer",
		questions: ["How did AgentGym measure agent runs?","What does Cherry Blossom's verification step check?"],
		matches: [
			{
				asked: "Experience building evaluation suites for LLM or agent systems",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces measured.",
				item: "agentgym",
			},
			{
				asked: "Build verifiers over agent trajectories and outputs, calibrated and hard to game.",
				did: "Built Cherry Blossom's verification step that checks every AI edit before a board goes to manufacturing, for an agent with 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Strong software engineering fundamentals, and the ability to work independently on ambiguous, loosely specified problems.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, built with another intern, PMs, designers and help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'royal-bank-of-canada-data': {
		short: "Data Engineer New Grad",
		questions: ["How did he build the ETL pipelines for the law firms?","Has he worked with large datasets?"],
		matches: [
			{
				asked: "utilizing efficient querying techniques and data management processes to ensure timely and accurate reporting",
				did: "Built search over 55M+ images in under 3 seconds, with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "Collaborates with stakeholders to assess current versus ideal processes and outcomes",
				did: "Built an AI document workflow used by 10+ immigration law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Generates ideas to enhance processes within own work area",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	'royal-bank-of-canada-role': {
		short: "New Grad Software Engineer",
		questions: ["What did he ship at Shopify?","What has he built in a bank setting?"],
		matches: [
			{
				asked: "Participates in testing and debugging processes, ensuring the accuracy and functionality of software programs",
				did: "Caught bugs, test gaps and Git issues in AI-written code across 4 languages: Python, JavaScript/React, Java, C++.",
				item: "scale-ai",
			},
			{
				asked: "Collaborates with internal teams and stakeholders to gather requirements",
				did: "Built Shop App's photo search with another intern, PMs, designers and help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "resolves business, operational and technical software development related problems",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	'royal-bank-of-canada-machine-learning': {
		short: "ML Software Engineer",
		questions: ["How did AgentGym measure the 38% gain?","How does Cherry Blossom check each AI edit before a board is built?"],
		matches: [
			{
				asked: "Develops and implements advanced AI driven solutions, leveraging expertise in natural language to solve complex engineering challenges.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English and flags mistakes before manufacturing, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Executes research strategies, data collection, analysis, and modeling to support high impact technology consulting engagements aligned with organizational goals.",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces measured.",
				item: "agentgym",
			},
			{
				asked: "Independently resolves AI Engineering related problems by identifying areas for improvement and implementing solutions that enhance efficiency within scope of responsibility.",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	'jobgether-intermediate-backend': {
		short: "Python Backend Engineer",
		questions: ["How did he measure AgentGym's 38% gain?","What did he build with Python and FastAPI?"],
		matches: [
			{
				asked: "Evaluate AI agents and workflows before and after product releases",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Develop dashboards and alerts to monitor evaluation success rates, execution duration, token usage, and costs",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "production Python applications, including services, command-line tools, APIs, and asynchronous or batch-processing data pipelines",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries at iA Financial Group with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	't-mobile-product-manager': {
		short: "Product Manager Intern",
		questions: ["Has he worked with PMs and designers?","What has he built for real customers?"],
		matches: [
			{
				asked: "A broad thinker who enjoys going from zero to one and building from scratch",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, which has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Gather and document requirements with partners across engineering, design, and the business",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, built with another intern, PMs, designers and help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "We use AI to solve real problems for customers, not for the sake of the technology",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	'echo-neurotechnologies': {
		short: "ML Intern",
		questions: ["How did he measure AgentGym's 38% gain?","What does NeuroVision predict, and how?"],
		matches: [
			{
				asked: "Proficiency in Python and PyTorch",
				did: "Built a multimodal PyTorch pipeline that turns a video's picture and sound into 20,000+ neural response signals per second.",
				item: "neurovision",
			},
			{
				asked: "Contributing to large-scale modeling efforts requiring modern ML methods",
				did: "Built AgentGym, a self-improving agent framework using Hindsight Experience Replay and DPO, that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Experience accelerating workflows with AI tools",
				did: "Built an AI document workflow that 10+ immigration law firms use, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	january: {
		short: "Software Engineer",
		questions: ["What has he built in Python or Go?","Has he monitored and fixed code in production?"],
		matches: [
			{
				asked: "Solid proficiency in at least one backend language (Python, Java, Go, or similar), with the ability to write clean, testable code",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Experience seeing your work through in production: monitoring it and fixing it when it broke",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Working knowledge of APIs, databases, and web technologies",
				did: "Built Cherry Blossom with a TypeScript backend on Convex and React: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	braintrust: {
		short: "Managed Agents Engineer",
		questions: ["What did he build in the TypeScript backend of Cherry Blossom?","Has he worked with MCP servers and agent proxies?"],
		matches: [
			{
				asked: "Experience building agents, or agent infrastructure such as sandboxes, MCP, AI gateways",
				did: "Built AgentGym, a proxy that sits between an agent and its model provider and logs every step of every run, with 10,000+ runs saved and task success up 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "An MCP server that exposes tools for agents to create datasets, run evals, create automations, and more in Braintrust",
				did: "Built an MCP server for Linea that searches 500K+ building-code and permit nodes with GraphRAG and vector search.",
				item: "linea",
			},
			{
				asked: "Ensure agent execution is secure by default",
				did: "At Shopify he fixed a firewall misconfiguration affecting 75+ Google Cloud resources, and his security-feature PR was merged into Redpanda's open-source C++ code.",
				item: "shopify-infra-security",
			},
		],
	},
	kodiak: {
		short: "Software Intern",
		questions: ["How did he get photo search to 20M+ users?","What systems code has he written?"],
		matches: [
			{
				asked: "so the work is hands-on, practical, and tied to real-world results",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "comfortable with ambiguity",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, which has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "who can communicate clearly and own their work from start to finish",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
		],
	},
	peloton: {
		short: "Machine Learning Engineer",
		questions: ["What PyTorch models has he trained?","How did he make photo search fast over 55M+ images?"],
		matches: [
			{
				asked: "Developing machine learning and computer vision systems using PyTorch, Python, and C++",
				did: "Built a multimodal PyTorch pipeline that turns video and audio into 20,000+ neural response signals per second.",
				item: "neurovision",
			},
			{
				asked: "Evaluating model performance using quantitative metrics and experimentation, including precision, recall, mAP, and latency",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "build/train/deploy deep learning models",
				did: "Built search over 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM, and took it to 20M+ Shop App users.",
				item: "shopify-visual-search",
			},
		],
	},
	'jobgether-iv': {
		short: "Software Engineer IV",
		questions: ["How does he find and fix bugs in code?","What has he built in Java or C#?"],
		matches: [
			{
				asked: "Develop software applications based on approved technical and functional design documents.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Perform initial problem analysis, identify application issues, and implement appropriate corrections.",
				did: "At Scale AI he caught bugs, test gaps and Git issues in AI-written code across 4 languages: Python, JavaScript/React, Java, C++.",
				item: "scale-ai",
			},
			{
				asked: "Ability to work collaboratively within a development team and contribute to shared project objectives.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'rox-data-corp': {
		short: "Product Manager",
		questions: ["Has he owned a product's roadmap?","How does he work with customers?"],
		matches: [
			{
				asked: "You're energized by time with customers and turn what you hear into scope engineers can build",
				did: "Built an AI workflow for immigration law firms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Exposure to AI or agent products",
				did: "Built the AI agent behind Cherry Blossom, which designs circuit boards from plain English and has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Partner with engineering on weekly planning, MVP scoping, and early calls on tradeoffs",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	centific: {
		short: "AI R&D Trainee",
		questions: ["How did he build the Cherry Blossom board agent?","Has he worked with multimodal models?"],
		matches: [
			{
				asked: "translating text prompts into structured, editable vector formats compatible with PowerPoint",
				did: "Built an AI agent that designs circuit boards from plain English and flags mistakes before manufacturing: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "enhance the existing agent's capabilities to achieve more robust, end-to-end presentation generation",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Participate in the \"Multimodal PPT Agent\" initiative",
				did: "Built NeuroVision, a multimodal PyTorch pipeline that turns video and audio into 20,000+ neural response signals per second.",
				item: "neurovision",
			},
		],
	},
	'braintrust-client-infrastructure': {
		short: "Client Infrastructure Engineer",
		questions: ["Has he built tools that record what AI agents do?","Has he worked in open-source code?"],
		matches: [
			{
				asked: "Integrate with major AI providers, frameworks, and platforms our customers rely on",
				did: "Built a proxy between AI agents and their model that logs every step, with 10,000+ runs saved to find why they fail.",
				item: "agentgym",
			},
			{
				asked: "contributed to popular open source projects",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "familiar with tracing and observability tools like OpenTelemetry",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'lambda-role': {
		short: "Software Engineer",
		questions: ["What did he run on Kubernetes at Shopify?","Has he been on call for a service?"],
		matches: [
			{
				asked: "Build the alerts, dashboards, and runbooks for what you ship, and hold it to its service level objective (SLO).",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Are fluent in Go, Python, or a comparable language, including its concurrency, error handling, and testing.",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Improve the latency, throughput, and reliability of the services you work on.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
		],
	},
	tractionrec: {
		short: "Mobile Developer",
		questions: ["What has he shipped on iOS and Android?","Has he put AI agents into a user-facing app?"],
		matches: [
			{
				asked: "Native iOS (Swift, SwiftUI) and/or Android (Kotlin) experience",
				did: "Shop App's photo search shipped on iOS and Android to 20M+ Shop App users, with Swift and Kotlin clients.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience integrating LLMs or AI agents into user-facing apps",
				did: "Built the AI agent behind Cherry Blossom, which designs circuit boards from plain English: 2,000+ monthly users, including people at Tesla, Microsoft, LEGO and Plaid.",
				item: "cherry-blossom",
			},
			{
				asked: "Design and ship new mobile features across our existing and emerging products",
				did: "Rebuilt Translator-AI as an Android app in Kotlin, with on-device ML Kit translating the text inside a photo.",
				item: "translator-ai",
			},
		],
	},
	mudflap: {
		short: "Rails Software Engineer",
		questions: ["Has he worked with Ruby on Rails?","What has he shipped to real users?"],
		matches: [
			{
				asked: "Build and scale production-grade web applications and APIs using Ruby on Rails.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Professional experience building web applications or APIs.",
				did: "Built a TypeScript backend on Convex for Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Solid understanding of SQL databases (we use Postgres/AWS Aurora).",
				did: "Found a critical privacy flaw in a database review at iA Financial Group and helped fix it, protecting 10,000+ clients' data.",
				item: "ia-financial",
			},
		],
	},
	'waymo-machine-learning': {
		short: "Machine Learning Intern",
		questions: ["How did he measure AgentGym against the base agent?","What did he build in NeuroVision's video pipeline?"],
		matches: [
			{
				asked: "Hands-on experience training deep learning models for computer vision or video understanding.",
				did: "Built NeuroVision, a multimodal PyTorch pipeline that handles 20,000+ neural response signals per second to predict how an audience responds to a video.",
				item: "neurovision",
			},
			{
				asked: "Experience designing experiments and evaluating models with quantitative metrics.",
				did: "Measured AgentGym over 24,000 traces and raised task success 38% over the base agent.",
				item: "agentgym",
			},
			{
				asked: "Experience with generative video or image models (for example diffusion models)",
				did: "Built Linea, which pairs diffusion models with search over 500K+ building-code and permit nodes.",
				item: "linea",
			},
		],
	},
	'cylndr-studios': {
		short: "Jr. Developer Intern",
		questions: ["What has he built in React and TypeScript?","Can he work in New York this summer?"],
		matches: [
			{
				asked: "Build and troubleshoot front-end components for sites, microsites, and interactive work",
				did: "Built Cherry Blossom in TypeScript and React: an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Pair with designers and producers to get builds from prototype to production",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Support integrations across content, data, and platform tools",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	tapestry: {
		short: "Backend Software Intern",
		questions: ["How did he speed up internal requests 10x?","Has he built backend services used by many people?"],
		matches: [
			{
				asked: "Design, develop, and test maintainable, production-quality software supported by automated unit and integration tests, well-defined APIs, and operational monitoring.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Strong foundation in computer science fundamentals, including data structures, algorithms, software design, and debugging.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Own and deliver a backend engineering project from technical design through deployment, with guidance from experienced mentors.",
				did: "Built Cherry Blossom on a TypeScript backend on Convex, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'amazon-early-career': {
		short: "Software Development Engineer",
		questions: ["How does he handle on-call and production issues?","What has he built in Python, C# or C++?"],
		matches: [
			{
				asked: "Experience with at least one general-purpose programming language such as Java, Python, C++, C#, Go, Rust, or TypeScript",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Contribute to the design and development of scalable, reliable services",
				did: "Cut internal request latency 10x at Shopify by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Demonstrate operational excellence through monitoring, troubleshooting, and resolving production issues.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals at Shopify, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'wispr-flow': {
		short: "Android Product Engineer",
		questions: ["What has he shipped on Android?","Has he built a voice product?"],
		matches: [
			{
				asked: "You know Kotlin and Android well, including app lifecycle, concurrency, performance, and debugging across devices.",
				did: "At Shopify he wrote the Kotlin Android and Swift iOS clients for photo search, which shipped on iOS and Android to 20M+ Shop App users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Independent apps and side projects count.",
				did: "He rebuilt Translator-AI as an Android app in Kotlin with Jetpack Compose and CameraX, and ML Kit translates the text in a photo on the phone.",
				item: "translator-ai",
			},
			{
				asked: "You’re comfortable taking an open-ended product problem, breaking it down, and getting a useful first version into people’s hands.",
				did: "He built Cherry Blossom, an AI agent that designs circuit boards from plain English, which has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	tailscale: {
		short: "Backend Engineer",
		questions: ["Has he built or run a backend service in Go?","What did he do on the gRPC move at Shopify?"],
		matches: [
			{
				asked: "Experience designing and building APIs, whether public, partner-facing or internal",
				did: "He wrote Cherry Blossom's TypeScript backend on Convex, with 10,000+ boards built and 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "Experience with distributed systems, microservices or event-driven architectures",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and got a security-feature PR merged into Redpanda's open-source C++ code.",
				item: "shopify-infra-security",
			},
			{
				asked: "Strong Go proficiency, or production experience in another language and a willingness to work in Go",
				did: "He rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine on Cloudflare Workers, and it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	oddball: {
		short: "Database Developer",
		questions: ["Has he built data pipelines?","Which databases has he used?"],
		matches: [
			{
				asked: "Develops ETL workflows to ingest and transform data across modern and legacy systems",
				did: "Built an AI document workflow for immigration law firms that 10+ law firms use, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Python for data processing and automation",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Experience with data modeling and schema design",
				did: "Wrote Cherry Blossom's TypeScript backend on Convex, with 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'tailscale-privileged-access': {
		short: "Software Engineer, PAM",
		questions: ["Has he written Go services?","Has he done on-call and monitoring work?"],
		matches: [
			{
				asked: "Strong software engineering fundamentals and professional experience with Go.",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Experience with DevOps or production operations, including infrastructure, deployment, observability, incident response, and troubleshooting.",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience building backend or networked services, with a solid understanding of TCP/IP, proxies, or application protocols.",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
		],
	},
	chime: {
		short: "Full Stack Engineer",
		questions: ["How did he take photo search to 20M+ users?","What did he build on Cherry Blossom's backend?"],
		matches: [
			{
				asked: "Proven experience with Ruby on Rails or comparable frameworks",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Familiarity with modern front-end technologies (e.g., React, React Native, or TypeScript-based frameworks)",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex, 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "You will own projects end-to-end, from shaping architecture and designing APIs to building polished front-end experiences",
				did: "Built a document workflow used by 10+ immigration law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	starbucks: {
		short: "Full Stack Engineer I",
		questions: ["How did he build Cherry Blossom's web app?","Has he shipped features to many users?"],
		matches: [
			{
				asked: "Foundational ability to build web interfaces with JavaScript or TypeScript; exposure to React or another modern front-end framework.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, in TypeScript and React; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Basic SQL and relational database concepts, such as writing queries and understanding tables and relationships",
				did: "Found a critical privacy flaw while reviewing SQL databases and helped fix it, protecting 10,000+ clients' personal data.",
				item: "ia-financial",
			},
			{
				asked: "Experience participating in code reviews, pairing, writing technical documentation or delivering software in a collaborative team or open-source project.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	'g2i-machine-learning': {
		short: "ML Task Engineer",
		questions: ["How did he build the coding tasks at Scale AI?","How did he measure AgentGym's 38% gain?"],
		matches: [
			{
				asked: "Design original coding tasks from your field",
				did: "Built 200+ coding tasks as AI training data: wrote problems and ranked model answers.",
				item: "scale-ai",
			},
			{
				asked: "Hands-on experience in at least one of these: applied machine learning, GPU programming, TPU and XLA, ML infrastructure",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Work with large codebases and real build, test and refine cycles",
				did: "Got a security-feature PR merged into Redpanda’s open-source C++ code, unblocking Shopify’s data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	'g2i-control-positioning': {
		short: "Software Engineer, AI Tasks",
		questions: ["What coding tasks has he written for AI models?","What hardware has he worked on?"],
		matches: [
			{
				asked: "Design original coding tasks from your field",
				did: "Built 200+ coding tasks as AI training data: wrote problems and ranked model answers.",
				item: "scale-ai",
			},
			{
				asked: "Work with large codebases and real build, test and refine cycles.",
				did: "Got a security-feature PR merged into Redpanda’s open-source C++ code, unblocking Shopify’s data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "You write code as part of that work. Python, TypeScript, Java and Go are especially useful",
				did: "Reviewed AI-written code in 4 languages (Python, JavaScript/React, Java, C++) at Scale AI, and wrote Cherry Blossom's backend in TypeScript on Convex.",
				item: "cherry-blossom",
			},
		],
	},
	'g2i-systems-compilers': {
		short: "Systems Software Engineer",
		questions: ["What systems or C++ code has he worked on?","How did he build the coding tasks at Scale AI?"],
		matches: [
			{
				asked: "Design original coding tasks from your field",
				did: "Built 200+ coding tasks as AI training data: wrote problems and ranked model answers.",
				item: "scale-ai",
			},
			{
				asked: "Work with large codebases and real build, test and refine cycles.",
				did: "Got a security-feature PR merged into Redpanda’s open-source C++ code, unblocking Shopify’s data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "You write code as part of that work. Python, TypeScript, Java and Go are especially useful",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'g2i-scientific-computing': {
		short: "Scientific Computing Engineer",
		questions: ["Which of the listed fields do your accepted tasks come from most often?","Is the contract open to people living in Canada?"],
		matches: [
			{
				asked: "Design original coding tasks from your field",
				did: "At Scale AI he built 200+ coding tasks as AI training data: wrote problems and ranked model answers.",
				item: "scale-ai",
			},
			{
				asked: "Hands-on experience in at least one of these: physics, chemistry and materials science, quantum computing, weather and climate, bioinformatics, electronic design automation",
				did: "Cherry Blossom's board agent edits, simulates and checks a circuit board before it is ordered, drawing on 15,000 past circuits.",
				item: "cherry-hardware-agent",
			},
			{
				asked: "You write code as part of that work. Python, TypeScript, Java and Go are especially useful",
				did: "Cherry Blossom has a TypeScript backend on Convex with a verification step that checks every AI edit, and 2,000+ monthly users.",
				item: "cherry-blossom",
			},
		],
	},
	'g2i-graphics-media': {
		short: "Graphics and Media Engineer",
		questions: ["What video or image work has he done?","How did he build AI coding tasks at Scale AI?"],
		matches: [
			{
				asked: "Hands-on experience in at least one of these: computer graphics, simulation and game engines, audio and video, computer vision, signal processing",
				did: "Built the image-matching engine behind Shop App's photo search: image embeddings and vector search find similar products across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
			{
				asked: "Design original coding tasks from your field",
				did: "At Scale AI he built 200+ coding tasks as AI training data: wrote problems and ranked model answers.",
				item: "scale-ai",
			},
			{
				asked: "You write code as part of that work. Python, TypeScript, Java and Go are especially useful",
				did: "He wrote Cherry Blossom's TypeScript backend on Convex for its React app, where an AI agent designs circuit boards for 2,000+ monthly users.",
				item: "cherry-blossom",
			},
		],
	},
	'g2i-data-databases': {
		short: "Data & Databases Engineer",
		questions: ["How did he build the payroll pipeline?","What kinds of coding tasks did he write at Scale AI?"],
		matches: [
			{
				asked: "Hands-on experience in at least one of these: databases and storage engines, distributed data processing, data pipelines and workflows",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline, and found a critical privacy flaw in a database review.",
				item: "ia-financial",
			},
			{
				asked: "Design original coding tasks from your field",
				did: "Built 200+ coding tasks as AI training data: wrote problems and ranked model answers.",
				item: "scale-ai",
			},
			{
				asked: "Work with large codebases and real build, test and refine cycles",
				did: "Got a security-feature PR merged into Redpanda’s open-source C++ code, unblocking Shopify’s data-streaming rollout.",
				item: "shopify-infra-security",
			},
		],
	},
	'mercor-member-of-3': {
		short: "Intelligence Index MTS",
		questions: ["How did he measure AgentGym's results?","What did he review at Scale AI?"],
		matches: [
			{
				asked: "Prior experience working on AI evaluations, benchmarks, or indices",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent across 24,000 traces measured.",
				item: "agentgym",
			},
			{
				asked: "an understanding of AI evaluation methodologies",
				did: "At Scale AI he wrote 200+ coding tasks as AI training data, ranked model answers and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
			{
				asked: "communicate complex technical concepts to a broad audience",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'granted-growth-full': {
		short: "Growth Engineer, Full-Stack",
		questions: ["What has he shipped to real consumer users?","Has he built a TypeScript backend and APIs?"],
		matches: [
			{
				asked: "Strong TypeScript and React skills, with a real eye for UX and product detail",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex, 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Turn AI capabilities into clear, intuitive product surfaces",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Comfort in fast-paced, high-autonomy environments, with clear communication and a hunger to grow into more scope",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine on Cloudflare Workers, now with 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'stuut-ai': {
		short: "Applied AI Fullstack",
		questions: ["How does he build and check AI agents?","Has he worked directly with customers?"],
		matches: [
			{
				asked: "Have built an agent that calls tools and takes real actions, at work or on your own.",
				did: "He built Cherry Blossom's AI agent, which designs circuit boards from plain English for 2,000+ monthly users, with a verification step that checks every AI edit before a board goes to manufacturing.",
				item: "cherry-blossom",
			},
			{
				asked: "Ask \"how would we know if this is wrong?\" before you ship, and answer it with evals and traces.",
				did: "He built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Work with customers to learn how AR teams actually work, and turn their edge cases into better agents.",
				did: "He scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
		],
	},
	'databricks-ai-forward': {
		short: "AI Forward Deployed Engineer",
		questions: ["What has he built for customers?","How does he measure AI agents?"],
		matches: [
			{
				asked: "design, build, and productionize first-of-its-kind AI applications",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "emerging techniques in generative AI, machine learning, information retrieval, and AI evaluation",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "ambiguous, high-stakes customer problems",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
		],
	},
	'thought-machine': {
		short: "Forward Deployed Engineer",
		questions: ["Has he run Kubernetes and Linux in production?","How does he work directly with clients?"],
		matches: [
			{
				asked: "Experience with automation/configuration management, e.g. Terraform, Puppet, Chef, Ansible",
				did: "At Shopify Infrastructure Security he wrote Terraform to manage infrastructure as code, and shipped through a Buildkite CI/CD pipeline.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience with observability tools, e.g. Prometheus, Grafana",
				did: "Wired 300+ telemetry signals through Prometheus into 9 Grafana dashboards and 50+ alerts across 10 Shop App products, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with AWS or GCP",
				did: "At Shopify he diagnosed and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
		],
	},
	'samsung-research-america-research-agentic': {
		short: "Agentic Browser Research",
		questions: ["How does AgentGym measure agent success?","Has he built agents that use tools over MCP?"],
		matches: [
			{
				asked: "Experience evaluating AI model, system performance and designing AI benchmarks",
				did: "Measured AgentGym's task success at +38% over the base agent, across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Experience with MCP, tool calling and agentic skills integrations",
				did: "Built an MCP server with GraphRAG and vector search over 500K+ building-code and permit nodes.",
				item: "linea",
			},
			{
				asked: "Proficiency in Python and JavaScript/TypeScript",
				did: "Built Cherry Blossom in TypeScript and React: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'tailscale-infrastructure-tooling': {
		short: "Infrastructure & Tooling Engineer",
		questions: ["How did he build the Grafana dashboards and alerts?","Where has he used Go and Terraform?"],
		matches: [
			{
				asked: "Improve observability through metrics, alerting, logging and telemetry integration.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with distributed systems and operating production workloads in a cloud environment (preferably AWS).",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience with the Go programming language (most of the non-front-end portions of the system are developed in Go)",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'g2i-electronic-design': {
		short: "EDA Software Engineer",
		questions: ["What EDA work has he done in Cherry Blossom?","Has he built coding tasks for AI models?"],
		matches: [
			{
				asked: "Hands-on experience in electronic design automation, in industry or research",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Build everything a task needs: a working reference solution, usually several thousand lines of code, plus the tests and grader that check an AI agent's attempt",
				did: "Built 200+ coding tasks as AI training data: wrote problems and ranked model answers.",
				item: "scale-ai",
			},
			{
				asked: "Experience building tasks or benchmarks for AI",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	toast: {
		short: "Backend Software Engineer",
		questions: ["How did he move services to gRPC?","What has he built on the backend?"],
		matches: [
			{
				asked: "Experience building with microservices architecture, understanding of modularity, reliability and observability.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Proficiency with databases, understanding of distributed datastores and knowledge of when to use what.",
				did: "Found a critical privacy flaw in a database review and helped fix it, protecting 10,000+ clients' data.",
				item: "ia-financial",
			},
			{
				asked: "2+ years experience building backend services and RESTFUL APIs.",
				did: "Built Cherry Blossom's TypeScript backend on Convex, with 10,000+ boards built and 2,000+ monthly users.",
				item: "cherry-blossom",
			},
		],
	},
	'electronic-arts': {
		short: "EA SPORTS Software Engineer",
		questions: ["Has he written C++ outside of class?","How does FlightO find the cheapest trip?"],
		matches: [
			{
				asked: "Use C/C++ to ship tested and high-quality technical implementations that meet design requirements.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Proficiency in C++ programming.",
				did: "Built FlightO, a C++17 program that finds the cheapest flights for a trip through several cities with an exact search that picks the visit order and the dates.",
				item: "flighto",
			},
			{
				asked: "Experience solving challenging engineering problems with creative technical solutions",
				did: "Built photo search over 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM writing 7 search queries per photo.",
				item: "shopify-visual-search",
			},
		],
	},
	'amazon-development-machine': {
		short: "Software Development Engineer",
		questions: ["How did he measure the +38% in AgentGym?","What did he fine-tune at Cherry Blossom?"],
		matches: [
			{
				asked: "Experience with at least one general-purpose programming language such as Java, Python, C++, C#, Go, Rust, or TypeScript",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "critically validate, verify, and integrate AI-generated code",
				did: "Built 200+ coding tasks as AI training data at Scale AI and reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Experience from previous technical internship(s) or demonstrated project experience",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	ibm: {
		short: "Application Modernization Intern",
		questions: ["How did he move Shopify services from HTTP/1 to gRPC?","What did he build at iA Financial in Python and C#?"],
		matches: [
			{
				asked: "Understanding of API specs and knowledge of how to create and integrate with REST services",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC at Shopify.",
				item: "shopify-infra-security",
			},
			{
				asked: "Competent & Working Knowledge with the following programming languages:",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Computer Engineering, Computer Science students with strong API and web development skills",
				did: "He builds whole products in TypeScript and React: Cherry Blossom, an AI agent that designs circuit boards from plain English, has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'ibm-microsoft-agentic-2': {
		short: "Agentic AI Engineer",
		questions: ["How did he build and measure AgentGym?","Has he built agents that call tools through MCP?"],
		matches: [
			{
				asked: "Foundational understanding of large language models: prompting, embeddings, context windows, and function/tool calling",
				did: "Built photo search over 55M+ images in under 3 seconds with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
			{
				asked: "Familiarity with agent interoperability standards such as Model Context Protocol (MCP)",
				did: "Built an MCP server that searches 500K+ building-code and permit nodes with GraphRAG and vector search.",
				item: "linea",
			},
			{
				asked: "A demonstrable portfolio: GitHub repositories, hackathon projects, or a personal agent build",
				did: "Built AgentGym, a self-improving agent framework that raised task success 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
		],
	},
	autodesk: {
		short: "Cloud Developer Intern",
		questions: ["How did he cut request latency 10x at Shopify?","What did he build full stack at Cherry Blossom?"],
		matches: [
			{
				asked: "Collaborate with team of excellent developers to design, plan, develop and test",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Experience with large scale, distributed application design",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience contributing as a full-stack developer is a very strong plus",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'autodesk-role': {
		short: "Software Developer Intern",
		questions: ["How did he ship photo search to 20M+ users?","Has he built backend services in Go or TypeScript?"],
		matches: [
			{
				asked: "Programming experience in one or more languages such as C++, C#, Java, JavaScript/TypeScript, Python, Go, or similar",
				did: "Rebuilt the Used-Car Deal Finder as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Exposure to cloud technologies, APIs, microservices, distributed systems, databases, data pipelines, or event-driven architectures",
				did: "At Shopify he cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Investigate and troubleshoot technical issues using debugging tools, logs, metrics, and other available data",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'deloitte-technology-and': {
		short: "AI & Data Intern",
		questions: ["How did he build the law-firm document workflow?","What AI agents has he put in front of real users?"],
		matches: [
			{
				asked: "Participer à la mise en œuvre de plateformes de données et à des initiatives de modernisation et de migration",
				did: "Rebuilt payroll processing as an automated Python/C# pipeline: 87% faster for 17,000+ weekly salaries.",
				item: "ia-financial",
			},
			{
				asked: "Explorer des possibilités liées à l’IA et à l’IA générative, comme des cas d’usage concrets, des prototypes et des solutions numériques intégrant l’IA",
				did: "Built an AI agent that designs circuit boards from plain English: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Connaissances de SQL, Python, des API, des technologies infonuagiques",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
		],
	},
	'deloitte-tech-transformation': {
		short: "Data Migration Intern",
		questions: ["What data pipelines has he built?","Has he worked directly with clients?"],
		matches: [
			{
				asked: "Contribute to data platform implementation, modernization and migration initiatives, including analysis, planning, testing and implementation.",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Familiarity with SQL, Python, APIs, cloud technologies, data platforms or AI tools.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Explore opportunities for AI and generative AI solutions, such as practical use cases, prototypes and AI-enabled digital products.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'sephora-ai-analyst': {
		short: "AI Analyst Intern",
		questions: ["How has he used data to find trends?","What has he built with generative AI?"],
		matches: [
			{
				asked: "Analyze merchandising, sales, inventory, and customer data to identify trends and opportunities.",
				did: "Built the Used-Car Deal Finder, which prices each listing against similar local cars to find underpriced ones, with 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "Leverage Generative AI to automate research, business analysis, and reporting processes.",
				did: "Built an AI document workflow used by 10+ immigration law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Build dashboards, reports, and visualizations to monitor category and brand performance.",
				did: "Built 9 Grafana dashboards and 50+ alerts from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'valley-national-bank': {
		short: "Data Engineering Intern",
		questions: ["How did he build the law-firm document workflow?","What did he automate at iA Financial?"],
		matches: [
			{
				asked: "Independently complete tasks that contribute to larger projects relevant to the assigned department.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries, with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Strong analytical and conceptual thinking.",
				did: "Fixed a firewall misconfiguration affecting 75+ Google Cloud resources, and cut internal request latency 10x by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Document and report on progress and results of projects and tasks.",
				did: "Turned 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	'clear-conversational-ai': {
		short: "Conversational AI Intern",
		questions: ["How does he measure whether an AI agent is doing well?","What did he learn from the hotel voice agent?"],
		matches: [
			{
				asked: "Demonstrated background in analytical problem solving, AI/LLM evaluation, or process engineering",
				did: "At Scale AI he built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
			{
				asked: "Design, test, and iterate AI agent training workflows and system tooling",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Thriving in a fast-paced environment where software, AI technology, and human operations intersect",
				did: "Hotel Jaro's front-desk voice AI agent handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
		],
	},
	neuroscale: {
		short: "Founding Software Engineer",
		questions: ["What has he built with MCP servers and AI agents?","Has he built search over very large collections?"],
		matches: [
			{
				asked: "Building MCP servers and tools so AI agents, ours and our customers', can search talent, run workflows and act inside Arbi",
				did: "Built an MCP server that lets AI agents search 500K+ building-code and permit nodes with GraphRAG and vector search.",
				item: "linea",
			},
			{
				asked: "The whole stack is TypeScript.",
				did: "Wrote Cherry Blossom's TypeScript backend on Convex; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "surface the strongest candidates from hundreds of millions of profiles",
				did: "Built photo search over 55M+ images in under 3 seconds with embeddings, vector search and a self-hosted LLM, reaching 20M+ Shop App users.",
				item: "shopify-visual-search",
			},
		],
	},
	xylem: {
		short: "AI & Automation Analyst",
		questions: ["How did he automate payroll at iA Financial?","What workflows has he built for clients?"],
		matches: [
			{
				asked: "Assist with building and testing simple workflows in Power Automate or comparable tools.",
				did: "Built an AI document workflow for immigration law firms; 10+ firms use it, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Create and update basic Power BI reports, dashboards, and data extracts with guidance.",
				did: "At Shopify he built 9 Grafana dashboards and 50+ alerts from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Write or adapt basic SQL queries, scripts, and formulas to support reporting and automation.",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline, working with SQL and MongoDB data.",
				item: "ia-financial",
			},
		],
	},
	arizent: {
		short: "Front-End Product Engineer",
		questions: ["How has he built Stripe checkout flows?","Has he turned a design into a responsive build?"],
		matches: [
			{
				asked: "Proficiency in modern HTML, CSS and JavaScript",
				did: "Builds whole products in TypeScript and React: Cherry Blossom has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "A/B tests instrumented from start to finish",
				did: "Shipped Shop App's photo search in 6 weeks behind feature flags with an A/B test, rolling it out to millions of users step by step.",
				item: "shopify-visual-search",
			},
			{
				asked: "A self-starter's drive to own projects and deliver results with minimal supervision",
				did: "Built the Used-Car Deal Finder at Hack the North 2026, now rebuilt as a Go crawler and a Rust pricing engine on Cloudflare Workers, with 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'perplexity-member-of-2': {
		short: "MTS, AI Policy",
		questions: ["Are you open to a 2-year minimum commitment before any law school or PhD plans?","Is this role on-site in San Francisco, and how much of it is in Washington D.C.?"],
		matches: [
			{
				asked: "Harness AI agents to research high-stakes policy and regulatory issues pertaining to Perplexity.",
				did: "He built an agent that checks building designs against the building code, using RAG over tens of thousands of rules and answering in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Work hands-on with our Legal team and outside counsel in support of high-tech litigation matters in U.S. federal court.",
				did: "He built a document workflow used by 10+ immigration law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "Engineer privacy and compliance systems that efficiently scale with our growing portfolio of frontier AI products",
				did: "At iA Financial Group he found a critical privacy flaw in a database review and helped fix it, protecting 10,000+ clients' personal data.",
				item: "ia-financial",
			},
		],
	},
	sieve: {
		short: "Forward Deployed Engineer",
		questions: ["What has he built directly for clients?","Has he worked with audio or video pipelines?"],
		matches: [
			{
				asked: "Rapidly build and deploy full-stack applications, internal tools, APIs, and data pipelines.",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "Work directly with customers and on-site teams to understand their workflows, identify bottlenecks, and define technical solutions.",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Experience with audio/video processing",
				did: "Built a PyTorch pipeline that processes video and audio into 20,000+ neural response signals per second.",
				item: "neurovision",
			},
		],
	},
	knoetic: {
		short: "Founding Technical PM",
		questions: ["How did he decide what to build first at Cherry Blossom?","How does he test an AI agent's answers?"],
		matches: [
			{
				asked: "investigate why an AI agent produced a disappointing answer, read its execution traces",
				did: "Built AgentGym, which logs every step of every agent run; task success rose 38% over the base agent, measured on 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "independently build working prototypes",
				did: "Built the Used-Car Deal Finder as a Go crawler and a Rust pricing engine on Cloudflare Workers; it has 2,000+ users.",
				item: "used-car-deal-finder",
			},
			{
				asked: "taking something from 1 to 10",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	xpansiv: {
		short: "DevOps Intern",
		questions: ["How did he ship changes through CI/CD at Shopify?","What did he build with Terraform and Grafana?"],
		matches: [
			{
				asked: "Use logs, metrics, and dashboards to investigate issues in test environments and document what you find.",
				did: "Turned 300+ telemetry signals into 9 Grafana dashboards and 50+ alerts, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Assist with reviewing and testing infrastructure-as-code changes in development or staging environments.",
				did: "Wrote Terraform to manage infrastructure as code and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Write and test small scripts that automate repetitive setup, validation, or deployment tasks.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	'perplexity-member-of-3': {
		short: "Agent Engine MTS",
		questions: ["How did he fine-tune and measure the Qwen board agent?","Has he built agents that drive a browser?"],
		matches: [
			{
				asked: "Proficiency in Python (bonus points for TypeScript, Go, and/or Rust).",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Model training and reinforcement learning",
				did: "Built AgentGym on Hindsight Experience Replay plus DPO, raising task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Designing frontier agent harnesses and systems to perform high-stakes, mission-critical work for our users",
				did: "Built Cherry Hardware Agent, which edits, simulates and checks a circuit board before it is ordered, using 15,000 past circuits in a vector database.",
				item: "cherry-hardware-agent",
			},
		],
	},
	bny: {
		short: "Full-Stack Engineer",
		questions: ["What has he shipped to real users at scale?","Has he worked in financial services?"],
		matches: [
			{
				asked: "Participate in the technical design, development, and implementation of application systems.",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Execute the full software development lifecycle and integrate software components into a fully functional system.",
				did: "Built Cherry Blossom's TypeScript backend on Convex, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Partner cross-functionally with data engineers, business users, project managers, and other engineers to deliver elegant solutions.",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	bpcs: {
		short: "Power Apps Developer",
		questions: ["Has he automated business processes?","Has he worked with SQL databases?"],
		matches: [
			{
				asked: "Ability to gather technical and business requirements and translate them into functional application solutions.",
				did: "Built AI tools end to end for 4 business clients, from immigration law firms to an architecture firm and Hotel Jaro.",
				item: "law-firm-workflow",
			},
			{
				asked: "implementing business process automation",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "Strong troubleshooting, analytical, and problem-solving skills.",
				did: "Fixed a firewall misconfiguration affecting 75+ Google Cloud resources at Shopify.",
				item: "shopify-infra-security",
			},
		],
	},
	altis: {
		short: "Engineering Intern",
		questions: ["How does he use Claude Code day to day?","What has he shipped to real users?"],
		matches: [
			{
				asked: "You've built and shipped something real: a project, a startup, an internship, or an open-source contribution.",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, with help from 10 experienced engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "You already build with AI coding tools, and you can tell when the agent is wrong.",
				did: "At Scale AI he built 200+ coding tasks as AI training data and reviewed AI-written code in 4 languages.",
				item: "scale-ai",
			},
			{
				asked: "You take ownership of outcomes, not just tasks.",
				did: "Cherry Blossom, his AI agent that designs circuit boards from plain English, has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	'bank-of-montreal': {
		short: "Data Science Analyst",
		questions: ["How did he build the law-firm workflow?","Has he built RAG over documents?"],
		matches: [
			{
				asked: "Strong foundation in Python and SQL, with familiarity with Git and collaborative software development practices.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "programmatic integration of LLMs into applications or workflows",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "configuring agents, connecting knowledge sources and automating workflows",
				did: "Built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: "architecture-rag-agent",
			},
		],
	},
	loop: {
		short: "AI Software Engineer Intern",
		questions: ["Has he built full-stack products with LLM agents?","What did he ship to production at Shopify?"],
		matches: [
			{
				asked: "Work across system boundaries, from frontend UX to LLM agents, database schemas, and event infrastructure",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with a TypeScript backend on Convex and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "Ship LLM-powered features and agents that automate real freight audit and payment workflows",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "You have a repo, a side hustle, or a project you built just because you are curious",
				did: "Built the Used-Car Deal Finder at Hack the North 2026, which has 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	egen: {
		short: "Product Manager",
		questions: ["What has he built for real clients?","Has he owned a product roadmap?"],
		matches: [
			{
				asked: "Experience gathering business requirements and translating them into actionable user stories and technical requirements",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Experience guiding the development and delivery of user-facing applications into production",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English; it has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "supporting live operational environments",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	glydways: {
		short: "Autonomy Software Intern",
		questions: ["Has he written C++ that shipped to production?","How does he test software that touches physical hardware?"],
		matches: [
			{
				asked: "Experience writing and debugging programs in C++ or Python",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Curiosity about how software behaves in the physical world",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English and has 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "an ability to break a problem into smaller, testable pieces",
				did: "Built photo search over 55M+ images in under 3 seconds, with image embeddings, vector search and a self-hosted LLM, and shipped it to 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	'robinhood-backend-credit': {
		short: "Backend Engineer",
		questions: ["Has he run a service in production with on-call alerts, and what did he do when one fired?","Has he worked on code that moves money, and how did he check the amounts were right?"],
		matches: [
			{
				asked: "Own your services in production, including testing, monitoring, alerting, and incident response",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Working knowledge of distributed systems, and interest in building services that handle money reliably",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Build core banking capabilities, such as money movement and direct deposit, with a high bar for accuracy and reliability",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	'simple-ai': {
		short: "Forward Deployed Engineer",
		questions: ["What voice agents has he deployed for customers?","How does he work directly with customers?"],
		matches: [
			{
				asked: "deploying agents",
				did: "Built a voice AI agent for Hotel Jaro's front desk that has handled 1,000+ guest calls, 80% of them with no staff involved.",
				item: "hotel-jaro-voice",
			},
			{
				asked: "A customer-first mindset with strong communication skills",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Previous experience with prompt engineering or working with AI/LLM-based platforms",
				did: "Built photo search over 55M+ images in under 3 seconds, with image embeddings, vector search and a self-hosted LLM.",
				item: "shopify-visual-search",
			},
		],
	},
	'loop-ai': {
		short: "AI Software Engineer",
		questions: ["How did he take photo search to 20M+ users?","How does he measure and improve AI agents?"],
		matches: [
			{
				asked: "Designing agents to solve critical workflows",
				did: "His self-improving agent framework AgentGym raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Work across system boundaries, from full-stack development to LLM agents to foundation models",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English, with 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
			{
				asked: "You can deliver a modern web app in hours, not days",
				did: "The Used-Car Deal Finder, rebuilt as a Go crawler and a Rust pricing engine (WebAssembly) on Cloudflare Workers, has 2,000+ users.",
				item: "used-car-deal-finder",
			},
		],
	},
	'royal-bank-of-canada-data-2': {
		short: "Data Engineer",
		questions: ["How did he build the ETL pipelines for the law firms?","What did he automate at iA Financial Group?"],
		matches: [
			{
				asked: "Contributing to defined projects or tasks under direct supervision.",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Documenting processes or upgrading existing procedure manuals.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Developing product or service knowledge and competence in tools and business processes used in the department.",
				did: "Built an AI document workflow used by 10+ immigration law firms, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
		],
	},
	visa: {
		short: "Software Engineer",
		questions: ["Has he built backend services in Java?","How did he move Shopify services to gRPC?"],
		matches: [
			{
				asked: "Consistently produce high-quality code, including modular and reusable components.",
				did: "Built 200+ coding tasks as AI training data at Scale AI and reviewed AI-written code in 4 languages, catching bugs, test gaps and Git issues.",
				item: "scale-ai",
			},
			{
				asked: "Ability to understand and author APIs.",
				did: "Cut internal request latency 10x at Shopify by moving services from HTTP/1 to gRPC.",
				item: "shopify-infra-security",
			},
			{
				asked: "Troubleshooting and resolving bugs as they come up.",
				did: "Found a critical privacy flaw in a database review at iA Financial Group and helped fix it, protecting 10,000+ clients' data.",
				item: "ia-financial",
			},
		],
	},
	bland: {
		short: "Internal Platform Engineer",
		questions: ["Has he built internal tools or business workflow automation?","What backend has he written in TypeScript or Python?"],
		matches: [
			{
				asked: "building APIs, backend services, and applications, and working with databases",
				did: "Wrote Cherry Blossom's TypeScript backend on Convex, with 10,000+ boards built and 2,000+ monthly users.",
				item: "cherry-blossom",
			},
			{
				asked: "replacing manual workflows with software",
				did: "Built an AI document workflow that 10+ immigration law firms use, with 10,000+ documents processed and about 8 hours saved per client.",
				item: "law-firm-workflow",
			},
			{
				asked: "automate workflows, and eliminate repetitive manual work",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
		],
	},
	'sieve-member-of': {
		short: "Internal Platform Engineer",
		questions: ["What has he run on Kubernetes and Google Cloud?","How did he make Shopify's services 10x faster?"],
		matches: [
			{
				asked: "Build observability into the systems you ship so engineers can diagnose failures and understand performance and cost.",
				did: "Built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
			{
				asked: "Hands-on work with Kubernetes, Terraform, GitOps, or multiple cloud providers.",
				did: "Cut internal request latency 10x by moving services from HTTP/1 to gRPC, and fixed a firewall misconfiguration affecting 75+ Google Cloud resources.",
				item: "shopify-infra-security",
			},
			{
				asked: "Experience building tools that other engineers use regularly.",
				did: "Built Cherry Blossom, an AI agent that designs circuit boards from plain English: 2,000+ monthly users and 10,000+ boards built.",
				item: "cherry-blossom",
			},
		],
	},
	kaizenlabs: {
		short: "Applied AI Engineer",
		questions: ["How did he build the law-firm workflow?","Has he built AI tools for non-technical teams?"],
		matches: [
			{
				asked: "document parsing and analysis, agentic workflows",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
			{
				asked: "tooling that turns hours of manual work into minutes",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "You've shipped with them, not just explored them",
				did: "Took Shop App's photo search from his hackathon win to 20M+ users, matching each photo across 55M+ images in under 3 seconds.",
				item: "shopify-visual-search",
			},
		],
	},
	'liquid-ai-member-of': {
		short: "Distributed ML Systems",
		questions: ["How did he fine-tune and serve models with vLLM?","What did AgentGym's DPO training change?"],
		matches: [
			{
				asked: "a training method, quantization technique, optimizer change, or RL improvement you developed and tested",
				did: "Built AgentGym, a self-improving agent framework using Hindsight Experience Replay and DPO, that raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Strong Python and PyTorch, and comfort changing large codebases",
				did: "Built NeuroVision, a multimodal PyTorch pipeline that handles 20,000+ neural response signals per second.",
				item: "neurovision",
			},
			{
				asked: "You take a bottleneck from profiling or hypothesis through to a measured result in a real training run",
				did: "At Shopify he ran a team of AI agents that tested search approaches overnight, hitting the under-3-second target in 1 week instead of the expected 3.",
				item: "shopify-visual-search",
			},
		],
	},
	'brooks-running-ai-and': {
		short: "AI & Data Intern",
		questions: ["Has he built data pipelines?","What ML models has he evaluated?"],
		matches: [
			{
				asked: "design data pipelines that integrate operational, senior, customer demand, and production capacity data",
				did: "Cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline at iA Financial Group.",
				item: "ia-financial",
			},
			{
				asked: "develop and evaluate analytical or machine-learning models to surface patterns, forecast risk, or optimize decisions",
				did: "His self-improving agent framework AgentGym raised task success 38% over the base agent, measured across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Create tools to visualize and communicate technical/complicated information to non-technical audiences.",
				did: "At Shopify he built 50+ alerts and 9 Grafana dashboards from 300+ telemetry signals, with runbooks for on-call engineers.",
				item: "shopify-visual-search",
			},
		],
	},
	nuro: {
		short: "Embedded Software Intern",
		questions: ["Has he written C++ for production systems?","What has he built that touches hardware?"],
		matches: [
			{
				asked: "Strong programming skills in C and/or C++.",
				did: "Got a security-feature PR merged into Redpanda's open-source C++ code, unblocking Shopify's data-streaming rollout.",
				item: "shopify-infra-security",
			},
			{
				asked: "Strong analytical and debugging skills, with an interest in solving problems at the intersection of hardware and software.",
				did: "Cherry Blossom's board agent edits, simulates and checks a circuit board before it is ordered, drawing on 15,000 past circuits.",
				item: "cherry-blossom",
			},
			{
				asked: "Strong communication skills and an ability to collaborate across engineering disciplines.",
				did: "Built Shop App's photo search with another intern, PMs, designers and help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
		],
	},
	'0g': {
		short: "Agent Platform PM",
		questions: ["How did he measure AgentGym's 38% gain?","What did he ship at Cherry Blossom?"],
		matches: [
			{
				asked: "Experience using evaluations, experiments or performance data to make product decisions",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
			{
				asked: "Experience with agent frameworks, memory systems, retrieval, tool execution or sandboxed environments",
				did: "Built an AI agent that uses RAG over tens of thousands of building-code rules and answers an architect's question in under 1 second.",
				item: "architecture-rag-agent",
			},
			{
				asked: "A track record of turning ambiguous customer needs into clear product requirements and shipped capabilities",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	eliseai: {
		short: "Associate Product Manager",
		questions: ["What has he built and shipped as a product owner?","Has he worked directly with customers?"],
		matches: [
			{
				asked: "Conduct customer discovery and translate insights into product opportunities",
				did: "Scoped a building-code agent with an architecture firm, visited their office to see how architects work, and iterated with them over a week.",
				item: "architecture-rag-agent",
			},
			{
				asked: "Own features and initiatives from discovery through launch and iteration",
				did: "Took Shop App's photo search from his hackathon win to launch in 6 weeks with help from 10 experienced engineers, reaching 20M+ users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Proven ownership of complex, cross-functional initiatives",
				did: "Built an AI workflow that reads and fills immigration forms; 10+ law firms use it, with 10,000+ documents processed.",
				item: "law-firm-workflow",
			},
		],
	},
	'eliseai-role': {
		short: "Full Stack and Mobile",
		questions: ["What did he build on the Shop App mobile clients?","Has he shipped a product to real users end to end?"],
		matches: [
			{
				asked: "Shipped scalable mobile applications to the app store",
				did: "Took Shop App's photo search from his hackathon win into the app: snap a photo, see similar products, reaching 20M+ Shop App users.",
				item: "shopify-visual-search",
			},
			{
				asked: "Has 2+ years of Java, C#, Go or Python experience",
				did: "At iA Financial Group he cut payroll processing time 87% for 17,000+ weekly salaries with an automated Python/C# pipeline.",
				item: "ia-financial",
			},
			{
				asked: "Understanding of machine learning and data",
				did: "AgentGym, his self-improving agent framework, raised task success 38% over the base agent across 24,000 traces.",
				item: "agentgym",
			},
		],
	},
}
