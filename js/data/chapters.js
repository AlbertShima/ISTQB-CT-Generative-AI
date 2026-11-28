/* Chapter metadata, learning objectives and summaries.
 * Based on: ISTQB® Certified Tester – Testing with Generative AI (CT-GenAI) Syllabus v1.0 (25/07/2025).
 */
window.CHAPTERS = [
  {
    id: 1,
    title: "Introduction to Generative AI for Software Testing",
    minutes: 100,
    los: [
      { code: "1.1.1", k: "K1", text: "Recall different types of AI: symbolic AI, classical machine learning, deep learning, and generative AI" },
      { code: "1.1.2", k: "K2", text: "Explain the basics of generative AI and large language models" },
      { code: "1.1.3", k: "K2", text: "Distinguish between foundation, instruction-tuned and reasoning LLMs" },
      { code: "1.1.4", k: "K2", text: "Summarize the basic principles of multimodal LLMs and vision-language models" },
      { code: "1.2.1", k: "K2", text: "Give examples of key LLM capabilities for test tasks" },
      { code: "1.2.2", k: "K2", text: "Compare interaction models when using GenAI for software testing" }
    ],
    keywords: ["AI chatbot", "context window", "deep learning", "embedding", "feature", "foundation LLM", "generative AI", "generative pre-trained transformer", "instruction-tuned LLM", "large language model", "machine learning", "multimodal model", "reasoning LLM", "symbolic AI", "tokenization", "transformer"],
    summary: `
<h3>1.1 Generative AI Foundations and Key Concepts</h3>
<p><b>Generative AI (GenAI)</b> uses large, <b>pre-trained</b> models to generate human-like output (text, images, code). <b>LLMs</b> are GenAI models pre-trained on large text datasets, so they can determine context and respond to prompts.</p>

<h4>1.1.1 The AI spectrum</h4>
<table>
<tr><th>Type</th><th>How it works</th><th>Testing example</th></tr>
<tr><td>Symbolic AI</td><td>Rule-based. Knowledge is represented with <b>symbols and logical rules</b> that mimic human decisions.</td><td>Expert/rule systems</td></tr>
<tr><td>Classical ML</td><td>Data-driven. Needs <b>data preparation, feature selection and model training</b>.</td><td>Defect categorization, predicting software problems</td></tr>
<tr><td>Deep learning</td><td><b>Neural networks</b> learn features automatically from large, complex data. No manual feature definition, though humans may still annotate, tune and validate.</td><td>Image, audio and text patterns</td></tr>
<tr><td>Generative AI</td><td>Uses deep learning to <b>create new content</b> by mimicking patterns in its training data.</td><td>Generating test cases, scripts, data</td></tr>
</table>
<div class="tip"><b>Key advantage of GenAI for testing:</b> pre-trained models can be applied <b>directly</b> to test tasks <b>without an additional training phase</b>. This comes with risks, covered in Chapter 3.</div>

<h4>1.1.2 Basics of GenAI and LLMs</h4>
<ul>
<li>LLMs are based on the <b>generative pre-trained transformer (GPT)</b> model and trained on books, articles and websites.</li>
<li><b>SLMs</b> (small language models) have fewer parameters and offer lightweight, focused solutions.</li>
<li><b>Tokenization</b> breaks text into <b>tokens</b>, which can be a character, a sub-word or a word.</li>
<li><b>Embeddings</b> are numerical <b>vectors</b> in a high-dimensional space that encode the semantic, syntactic and contextual relationships of tokens. Similar meanings sit <b>close together</b>.</li>
<li>The <b>transformer</b> learns how tokens relate across long sequences. During <b>inference</b>, the LLM <b>predicts the next token</b>. Its output is statistically plausible, but <i>plausible is not necessarily correct</i>.</li>
<li><b>Non-deterministic behavior</b> comes from probabilistic inference and hyper-parameter settings, so the same input can give different outputs.</li>
<li>The <b>context window</b> is the amount of preceding text, <b>measured in tokens</b>, that the model can consider. A larger window keeps longer passages coherent (for example, large test logs) but increases computational complexity and processing time.</li>
</ul>

<h4>1.1.3 Foundation, instruction-tuned and reasoning LLMs</h4>
<ul>
<li><b>Foundation LLMs</b> are general-purpose and trained on vast, diverse data (text, code, images and other modalities). They usually <b>need further adaptation</b> for specific tasks.</li>
<li><b>Instruction-tuned LLMs</b> are derived from foundation models and fine-tuned on <b>prompt / expected-response pairs</b>. They are better at following instructions and match user intent more closely. They are also called <i>non-reasoning</i> models.</li>
<li><b>Reasoning LLMs</b> extend instruction-tuned models with <b>logical inference, multi-step problem-solving and chain-of-thought</b>. They suit high-cognitive-load tasks.</li>
<li>Testing uses both instruction-tuned and reasoning LLMs. The choice depends on <b>the complexity and reasoning demands of the task</b>.</li>
</ul>

<h4>1.1.4 Multimodal LLMs and vision-language models (VLMs)</h4>
<ul>
<li><b>Multimodal LLMs</b> process text, images, sound and video. Tokenization is adapted to each data type. For example, images are converted into embeddings by VLMs before the transformer processes them.</li>
<li><b>VLMs</b> are a subset of multimodal LLMs that combine visual and textual information: image captioning, visual question answering, and checking consistency between text and images.</li>
<li>In testing they can analyze <b>screenshots and GUI wireframes</b> alongside defect reports or user stories, find <b>discrepancies between expected results and actual visual elements</b>, and generate richer test cases that increase coverage.</li>
</ul>

<h3>1.2 Leveraging GenAI in Software Testing</h3>
<h4>1.2.1 Key LLM capabilities for test tasks</h4>
<ul>
<li><b>Requirements analysis and improvement</b>: find ambiguities, inconsistencies and missing information, and generate clarifying questions for stakeholders.</li>
<li><b>Test case creation support</b>: generate test cases and suggest test objectives from the test basis.</li>
<li><b>Test oracle generation</b>: generate expected results.</li>
<li><b>Test data generation</b>: create datasets, boundary values and combinations.</li>
<li><b>Test automation support</b>: generate scripts from test case descriptions, improve existing scripts, and identify appropriate test design techniques.</li>
<li><b>Test result analysis</b>: write summaries and classify anomalies by severity and priority.</li>
<li><b>Testware creation</b>: write test plans, test reports and defect reports, and keep them updated.</li>
</ul>

<h4>1.2.2 AI chatbots vs. LLM-powered testing applications</h4>
<table>
<tr><th>AI chatbots</th><th>LLM-powered testing applications</th></tr>
<tr><td>Conversational, user-friendly interface with direct interaction with the LLM</td><td>LLM capabilities integrated <b>via APIs</b> into test tools and frameworks</td></tr>
<tr><td>Iterative refinement with <b>prompt chaining</b>. Good for routine tasks, exploratory testing and <b>onboarding</b> new testers</td><td>Well-defined, often <b>automated</b> tasks with greater <b>customization and scalability</b></td></tr>
<tr><td>Fast feedback and clarification of concepts. Accessible to <b>non-technical stakeholders</b></td><td>Automates repetitive or complex tasks (test generation, defect analysis, data synthesis). Can grow into <b>AI agents</b> (Chapter 4)</td></tr>
</table>
<div class="tip">Whichever interaction model is used, <b>strong prompt engineering</b> (Chapter 2) is essential for accurate, relevant output.</div>
`
  },
  {
    id: 2,
    title: "Prompt Engineering for Effective Software Testing",
    minutes: 365,
    los: [
      { code: "2.1.1", k: "K2", text: "Give examples of the structure of prompts used in generative AI for software testing" },
      { code: "2.1.2", k: "K2", text: "Differentiate core prompting techniques for software testing" },
      { code: "2.1.3", k: "K2", text: "Distinguish between system prompts and user prompts" },
      { code: "2.2.1", k: "K3", text: "Apply generative AI to test analysis tasks" },
      { code: "2.2.2", k: "K3", text: "Apply generative AI to test design and test implementation tasks" },
      { code: "2.2.3", k: "K3", text: "Apply generative AI to automated regression testing" },
      { code: "2.2.4", k: "K3", text: "Apply generative AI to test control and monitoring tasks" },
      { code: "2.2.5", k: "K3", text: "Select and apply appropriate prompting techniques for a given context and test task" },
      { code: "2.3.1", k: "K2", text: "Understand the metrics for evaluating the results of generative AI on test tasks" },
      { code: "2.3.2", k: "K2", text: "Give examples of techniques for evaluating and iteratively refining prompts" }
    ],
    keywords: ["few-shot prompting", "meta prompting", "natural language processing", "one-shot prompting", "prompt", "prompt chaining", "prompt engineering", "system prompt", "user prompt", "zero-shot prompting", "acceptance criteria", "test script", "test case", "test condition", "test data", "test design", "test report"],
    summary: `
<div class="tip">Chapter 2 is the <b>largest chapter (365 minutes)</b> and the only one with <b>K3 (apply)</b> objectives. Expect many scenario questions here.</div>
<h3>2.1 Effective Prompt Development</h3>
<h4>2.1.1 The six components of a structured prompt</h4>
<table>
<tr><th>Component</th><th>Purpose</th><th>Example</th></tr>
<tr><td><b>Role</b></td><td>Perspective or persona, which sets responsibilities and tone</td><td>"You are a test automation engineer…"</td></tr>
<tr><td><b>Context</b></td><td>Background needed to determine test conditions: the test object, the functionality, relevant details</td><td>"The app is a banking web portal; we test the transfer feature…"</td></tr>
<tr><td><b>Instruction</b></td><td>Clear, imperative, concise task description and task requirements</td><td>"Generate test cases for…"</td></tr>
<tr><td><b>Input data</b></td><td>Information needed to do the task</td><td>User stories, acceptance criteria, screenshots, code, existing test cases, output examples</td></tr>
<tr><td><b>Constraints</b></td><td>Restrictions or special considerations, i.e. <i>how</i> the instructions are applied to the input data</td><td>"Only cover negative scenarios; max 10 cases"</td></tr>
<tr><td><b>Output format</b></td><td>Expected format, structure or characteristics</td><td>"Return a table with ID, steps, expected result"</td></tr>
</table>

<h4>2.1.2 Core prompting techniques</h4>
<ul>
<li><b>Prompt chaining</b>: break a task into a series of intermediate steps (<b>multiple prompts</b>). Each result is <b>checked and refined (manually or automatically) before the next step</b>. Use it for complicated tasks that need decomposition and checking.</li>
<li><b>Few-shot prompting</b>: give <b>more than one example</b> in the prompt. <b>Zero-shot</b> means no example and relies on pre-existing knowledge. <b>One-shot</b> means one example. Examples lead to consistent output in line with expectations.</li>
<li><b>Meta prompting</b>: the AI <b>generates or refines its own prompts</b>, iteratively, while the tester evaluates and refines them. It reduces manual prompt-design effort and is a form of <b>pairing</b> with the GenAI tool, i.e. co-creating the prompt.</li>
<li>Techniques can be <b>combined</b>.</li>
</ul>

<h4>2.1.3 System prompt vs. user prompt</h4>
<table>
<tr><th>System prompt</th><th>User prompt</th></tr>
<tr><td>Defined by the developer or tester. Usually <b>not visible or editable</b> by the chatbot user</td><td>The actual input or question from the user, <b>directly visible</b></td></tr>
<tr><td>Defines behavior, personality and <b>operational parameters</b> (tone, conciseness, domain rules, behavior to avoid)</td><td>Specific instructions, questions or tasks</td></tr>
<tr><td><b>Constant</b> through the session and sets the rules for the whole conversation. May contain role, context and constraints</td><td><b>Changes with each interaction</b> and forms the immediate context</td></tr>
</table>
<p>The LLM considers the <b>system prompt and the current user prompt together</b>.</p>

<h3>2.2 Applying Prompt Engineering to Test Tasks</h3>
<h4>2.2.1 Test analysis</h4>
<ul>
<li>Identify potential <b>defects in the test basis</b> (inconsistencies, ambiguities, incomplete information).</li>
<li><b>Generate test conditions</b> from requirements and user stories, using NLP to produce measurable, testable statements.</li>
<li><b>Prioritize test conditions by risk level</b> (likelihood and impact, regulatory compliance, user-facing features, historical defects).</li>
<li><b>Support coverage analysis</b> by mapping requirements to test conditions.</li>
<li><b>Suggest test techniques</b> such as BVA and EP.</li>
<li>Output: test analysis work products, e.g. prioritized test conditions or acceptance criteria. <b>Input quality directly affects output accuracy.</b></li>
</ul>
<h4>2.2.2 Test design and implementation</h4>
<ul>
<li><b>Test case generation</b> (preconditions, inputs, expected results, coverage criteria) from functional and non-functional requirements.</li>
<li><b>Test data synthesis</b>: representative, <b>privacy-preserving synthetic data</b> that resembles production, including extreme situations.</li>
<li><b>Automated test script generation</b> from structured test cases for various frameworks.</li>
<li><b>Test execution scheduling and prioritization</b> based on dependencies, priority, risk, resources and objectives.</li>
</ul>
<h4>2.2.3 Automated regression testing</h4>
<ul>
<li><b>Keyword-driven</b> script implementation, mapping predefined keywords to test cases.</li>
<li><b>Impact analysis and test optimization</b>: analyze code changes to find high-risk areas for targeted regression testing.</li>
<li><b>Self-healing and adaptive tests</b>: adjust scripts automatically for minor UI or API changes, such as dynamic locators or changed request/response formats.</li>
<li><b>Automated test reporting and insights</b>: dashboards, trends, predictive insights.</li>
<li><b>Enhanced defect reporting and root cause analysis</b>: compile logs, screenshots and environment data.</li>
<li>GenAI makes mistakes, so check its output <b>according to risk</b>.</li>
</ul>
<h4>2.2.4 Test monitoring and test control</h4>
<ul>
<li>Monitoring and metrics analysis: trends, predicting risks, alerting on deviations from the plan.</li>
<li>Test control: reprioritize tests, adjust schedules, reallocate resources.</li>
<li>Test completion insights: completion reports, lessons learned.</li>
<li>Metrics visualization: dynamic dashboards and natural-language summaries for all stakeholders.</li>
</ul>
<h4>2.2.5 Choosing a technique</h4>
<table>
<tr><th>Technique</th><th>Recommended use case</th><th>Typical applications</th></tr>
<tr><td>Prompt chaining</td><td>Complex tasks that need <b>precision with human verification at each step</b></td><td>Test analysis, test design, test automation</td></tr>
<tr><td>Few-shot</td><td><b>Repetitive</b> tasks or tasks with a <b>specific or constrained output format</b></td><td>Gherkin test cases, keyword-driven testing, formatted reports</td></tr>
<tr><td>Meta prompting</td><td><b>Flexible, dynamic</b> tasks; <b>crafting prompts for new tasks</b></td><td>Test report analysis, anomaly detection</td></tr>
</table>
<p>A combined example: <b>meta prompting</b> creates the initial prompt, adapted <b>examples</b> are added (few-shot), and the task is split into validated sub-steps (chaining).</p>

<h3>2.3 Evaluate Results and Refine Prompts</h3>
<h4>2.3.1 Metrics</h4>
<table>
<tr><th>Metric</th><th>Meaning</th></tr>
<tr><td>Accuracy</td><td>Overall correctness against expert-written test cases, requirements or standards (e.g. how well the generated tests cover all specified requirements)</td></tr>
<tr><td>Precision</td><td>Correctness with respect to a <b>specific objective</b> (e.g. how well the generated tests correctly identify anomalies)</td></tr>
<tr><td>Recall</td><td>Ability to identify <b>all relevant instances</b> (e.g. coverage of valid and invalid equivalence partitions)</td></tr>
<tr><td>Relevance &amp; contextual fit</td><td>Consistency with the test basis and domain-specific requirements</td></tr>
<tr><td>Diversity</td><td>A wide range of inputs and scenarios without repetition (user behaviors, edge cases)</td></tr>
<tr><td>Execution success rate</td><td>Proportion of generated tests or scripts that <b>execute successfully</b> (no syntax or format errors)</td></tr>
<tr><td>Time efficiency</td><td>Time saved compared to manual effort</td></tr>
</table>
<p>Evaluate by manual review or automatically, e.g. against a predefined reference. Because GenAI is non-deterministic, metrics must rest on <b>statistically relevant data</b>.</p>
<h4>2.3.2 Refinement techniques</h4>
<ul>
<li><b>Iterative prompt modification</b>: start from a base prompt and add context or adjust wording step by step.</li>
<li><b>A/B testing of prompts</b>: compare prompt versions using <b>predefined metrics</b>.</li>
<li><b>Output analysis</b>: examine errors and inconsistencies (e.g. against the test basis) to refine the prompt.</li>
<li><b>Integrate user feedback</b> from testers on usefulness, clarity and level of detail.</li>
<li><b>Adjust prompt length and specificity</b>: more context can help, but shorter prompts sometimes generalize better.</li>
<li>Share practices and <b>prompt libraries</b> across the team.</li>
</ul>
`
  },
  {
    id: 3,
    title: "Managing Risks of Generative AI in Software Testing",
    minutes: 160,
    los: [
      { code: "3.1.1", k: "K1", text: "Recall the definitions of hallucinations, reasoning errors and biases in Generative AI systems" },
      { code: "3.1.2", k: "K3", text: "Identify hallucinations, reasoning errors and biases in LLM output" },
      { code: "3.1.3", k: "K2", text: "Summarize mitigation techniques for GenAI hallucinations, reasoning errors and biases in software test tasks" },
      { code: "3.1.4", k: "K1", text: "Recall mitigation techniques for non-deterministic behavior of LLMs" },
      { code: "3.2.1", k: "K2", text: "Explain key data privacy and security risks associated with using generative AI in software testing" },
      { code: "3.2.2", k: "K2", text: "Give examples of data privacy and vulnerabilities in using Generative AI in software testing" },
      { code: "3.2.3", k: "K2", text: "Summarize mitigation strategies to protect data privacy and enhance security in Generative AI for software testing" },
      { code: "3.3.1", k: "K2", text: "Explain the impact of task characteristics and model usage on the energy consumption of Generative AI in software testing" },
      { code: "3.4.1", k: "K1", text: "Recall examples of AI regulations, standards and best practice frameworks relevant to Generative AI in software testing" }
    ],
    keywords: ["hallucination", "temperature", "reasoning error", "bias", "security", "vulnerability", "data privacy"],
    summary: `
<h3>3.1 Hallucinations, Reasoning Errors and Biases</h3>
<p>These defects reduce the quality of the testware GenAI produces. <b>Non-determinism</b> makes them hard to fix: a defect can seem fixed in one output and <b>reappear in another conversation</b>.</p>
<h4>3.1.1 Definitions</h4>
<table>
<tr><th>Defect</th><th>Definition</th><th>Testing examples</th></tr>
<tr><td><b>Hallucination</b></td><td>Output that is <b>factually incorrect or irrelevant</b> to the task</td><td>Fictitious or irrelevant test cases, non-functioning scripts, tests for <b>non-existent acceptance criteria</b></td></tr>
<tr><td><b>Reasoning error</b></td><td>Misinterpreting <b>logical structures</b> (cause-effect, conditional logic, step-by-step problem solving). LLMs <b>rely on pattern matching</b>, not true logic</td><td>Mathematical reasoning, <b>test planning, test case prioritization</b>, effort estimation</td></tr>
<tr><td><b>Bias</b></td><td>Comes from the <b>training data</b> and favors certain information, approaches or assumptions</td><td>English-centric data underrepresents other perspectives; skewed test data; biased refinement of acceptance criteria</td></tr>
</table>
<p>Root causes are the nature of the <b>training data</b> and the <b>inherent limitations of the transformer model</b>.</p>

<h4>3.1.2 Detection</h4>
<ul>
<li><b>Hallucinations</b>: <b>cross-verification</b> against documentation, requirements and known behavior; <b>domain expert consultation</b>; <b>consistency checks</b>.</li>
<li><b>Reasoning errors</b>: <b>logical validation</b> of the flow (consistency, coherence, structured reasoning) in review cycles; <b>output testing</b>, i.e. actually running the generated tests or scripts.</li>
<li><b>Biases</b>: review whether generated testware (e.g. synthetic data) is <b>fairly represented relative to the test strategy</b>; assess bias in <b>test types</b> (e.g. underrepresented non-functional tests).</li>
<li>How much detection to do depends on the <b>estimated risk level</b> of the task.</li>
</ul>

<h4>3.1.3 Mitigation (hallucinations, reasoning errors, biases)</h4>
<ul>
<li>Provide <b>complete context</b> (all six prompt components).</li>
<li><b>Divide prompts</b> into manageable segments with prompt chaining and verify each step. This catches reasoning errors early.</li>
<li>Use <b>clear, interpretable data formats</b>.</li>
<li>Select the <b>appropriate model</b> for the task.</li>
<li><b>Compare results across models</b>.</li>
<li>Also: RAG and fine-tuning (Chapter 4).</li>
</ul>

<h4>3.1.4 Non-deterministic behavior</h4>
<ul>
<li>Caused by <b>probabilistic sampling during inference</b>. Long outputs vary more. Complete reproducibility <b>cannot be guaranteed</b>.</li>
<li><b>Lower the temperature</b>: a narrower probability distribution gives more consistent output but <b>less creativity and diversity</b>.</li>
<li><b>Set random seeds</b>: the same pseudo-random sequence improves reproducibility.</li>
<li><b>Automate parts of output verification</b> so evaluation is structured and consistent.</li>
</ul>

<h3>3.2 Data Privacy and Security Risks</h3>
<h4>3.2.1 Risks</h4>
<ul>
<li>Privacy: <b>unintentional data exposure</b>, <b>lack of control over data usage</b> (stored or processed without consent), <b>compliance risks</b> (e.g. GDPR, Regulation (EU) 2016/679).</li>
<li>Security: attacks on LLM-powered test infrastructure (breaches, unauthorized access), exploitation of LLM vulnerabilities, and <b>malicious input data</b> designed to mislead the LLM.</li>
</ul>
<h4>3.2.2 Attack vectors</h4>
<table>
<tr><th>Attack vector</th><th>Description</th><th>Example</th></tr>
<tr><td><b>Data exfiltration</b></td><td>Requests designed to <b>extract confidential training data</b></td><td>Overloading the context window with very long prompts so the model reveals snippets of its training data</td></tr>
<tr><td><b>Request manipulation</b></td><td>Introducing data that <b>disrupts the AI's output</b></td><td>Images that lure the AI into a different context and provoke hallucinated acceptance criteria</td></tr>
<tr><td><b>Data poisoning</b></td><td><b>Manipulating training data</b></td><td><b>Fake evaluations</b> when rating the results of an AI-generated test report</td></tr>
<tr><td><b>Malicious code generation</b></td><td>Manipulating the LLM to generate <b>backdoors</b> (e.g. external command calls)</td><td>Code that opens a channel to a malicious IP</td></tr>
</table>
<h4>3.2.3 Mitigation</h4>
<ul>
<li>Privacy measures: <b>data minimization</b>, <b>anonymization and pseudonymization</b>, <b>secure storage and transmission</b> (encryption, access control), <b>resources training</b> (policies, ethics).</li>
<li>Additional measures: <b>systematic human review</b> of output, <b>comparison with another LLM</b>, a <b>secure operational environment</b> (a commercial secure offering, a secure cloud, or <b>on-premise</b>), <b>regular security audits</b>, <b>staying updated</b> with best practices.</li>
<li>GDPR does not explicitly restrict GenAI, but it provides safeguards (lawfulness, purpose limitation for collection, processing and storage).</li>
<li>Involve <b>senior security engineers, legal counsel, the CTO and the CISO</b>.</li>
</ul>

<h3>3.3 Energy Consumption and Environmental Impact</h3>
<ul>
<li>Training and using LLMs needs intensive computing resources, which load devices, networks and data centers.</li>
<li>Energy consumption depends on <b>task complexity</b> and the <b>computational resources</b> required. Generating <b>one image ≈ fully charging a smartphone</b>; text generation uses only a small percentage of a charge.</li>
<li>Small individual tasks add up across millions of users, so the cumulative CO₂ impact is significant.</li>
<li>Best practice: <b>limit unnecessary model interactions</b> and use right-sized models.</li>
</ul>

<h3>3.4 AI Regulations, Standards and Frameworks</h3>
<table>
<tr><th>Name</th><th>Type</th><th>Key point</th></tr>
<tr><td><b>ISO/IEC 42001:2023</b></td><td>Standard</td><td>Requirements for an <b>AI management system</b> in an organization, for consistency and reliability</td></tr>
<tr><td><b>ISO/IEC 23053:2022</b></td><td>Standard</td><td>Framework for <b>AI systems using ML</b>, covering the lifecycle with emphasis on <b>fault tolerance and transparency</b></td></tr>
<tr><td><b>EU AI Act</b></td><td>Regulation</td><td>A <b>legal framework</b> that classifies applications <b>by risk level</b> and mandates transparency, accountability and bias mitigation</td></tr>
<tr><td><b>NIST AI RMF</b> (US)</td><td>Framework</td><td>Guidelines for managing AI risk with a focus on <b>fairness, transparency and security</b></td></tr>
</table>
`
  },
  {
    id: 4,
    title: "LLM-Powered Test Infrastructure for Software Testing",
    minutes: 110,
    los: [
      { code: "4.1.1", k: "K2", text: "Explain key architectural components and concepts of LLM-powered test infrastructure" },
      { code: "4.1.2", k: "K2", text: "Summarize Retrieval-Augmented Generation" },
      { code: "4.1.3", k: "K2", text: "Explain the role and application of LLM-powered agents in automating test processes" },
      { code: "4.2.1", k: "K2", text: "Explain the fine-tuning of language models for specific test tasks" },
      { code: "4.2.2", k: "K2", text: "Explain LLMOps and its role in deploying and managing LLMs for test tasks" }
    ],
    keywords: ["fine-tuning", "LLM-powered agent", "Large Language Model Operations (LLMOps)", "retrieval-augmented generation", "vector database", "test infrastructure"],
    summary: `
<h3>4.1 Architectural Approaches</h3>
<h4>4.1.1 Key components</h4>
<ul>
<li>An LLM-powered test infrastructure <b>integrates an LLM into the test process</b> to improve automation, reasoning and decision-making. A chatbot focuses on conversation; an LLM-powered test tool processes test queries, analyzes requirements, generates test cases and evaluates outputs.</li>
<li><b>Front-end</b>: the user interface where testers enter queries or commands.</li>
<li><b>Back-end</b>: processes input and handles <b>authentication, data retrieval, prompt preparation and interaction with the LLM</b>.</li>
<li><b>LLM</b>: a <b>third-party service via API</b> or a <b>custom in-house model</b>.</li>
<li>Beyond client-server:
<ol>
<li>The LLM is a <b>smart processing component</b> that interprets and reasons on test products, not just a server.</li>
<li>Unlike rule-based chatbots with scripted responses, it generates insights <b>dynamically from context</b>.</li>
<li>The back-end integrates <b>multiple data sources</b>: <b>relational databases</b> (structured data such as test cases) and <b>vector databases</b> (semantic retrieval with embeddings).</li>
<li>The back-end <b>post-processes</b> raw LLM output so it fits the test conditions before showing it in the front-end.</li>
</ol></li>
</ul>

<h4>4.1.2 Retrieval-Augmented Generation (RAG)</h4>
<ul>
<li>RAG adds <b>additional data sources</b> to response generation, which makes output more <b>relevant and accurate</b>.</li>
<li><b>Preprocessing</b>: split documents into <b>chunks (e.g. 256–512 tokens)</b>, clean them, encode them into <b>embeddings</b> with pre-trained models, and store them in a <b>vector database</b>.</li>
<li><b>At runtime</b>: encode the user query and retrieve relevant chunks by <b>semantic similarity</b>.
<ol><li><b>Retrieval</b>: fetch relevant information from the vector database.</li><li><b>Generation</b>: the LLM combines its existing knowledge with the retrieved data, producing a <b>grounded</b> response.</li></ol></li>
<li>In testing, RAG gives access to <b>enterprise data</b> (databases, documentation, repositories) <b>in real time</b>, so test analysis and design stay aligned with the <b>latest specifications</b>.</li>
</ul>

<h4>4.1.3 LLM-powered agents</h4>
<ul>
<li>Specialized GenAI applications for <b>semi-autonomous or autonomous</b> processing of defined tasks.</li>
<li>Unlike chatbots, agents can <b>act</b> by invoking a predefined set of functions called <b>tools</b>, which lets them work with external systems.</li>
<li><b>Autonomous</b>: minimal human intervention, using predefined rules, reinforcement learning and adaptive feedback loops. <b>Semi-autonomous</b>: periodic <b>human oversight</b>.</li>
<li><b>Multi-agent</b> architectures have specialized agents that communicate and coordinate; this coordination is called <b>orchestration</b>.</li>
<li>Agents have the same risks (hallucinations, reasoning errors, biases). Mitigate with <b>automated verification of agent results</b> or <b>semi-autonomous agents for critical tasks</b>.</li>
</ul>

<h3>4.2 Fine-Tuning and LLMOps</h3>
<h4>4.2.1 Fine-tuning</h4>
<ul>
<li>Adapts a pre-trained LM (LLM or SLM) to <b>specific tasks or domains</b> by <b>further training on a targeted dataset</b>.</li>
<li>Gives specialized reasoning abilities and a domain vocabulary. Example: generating test cases in the <b>organization's specific output format and terminology</b>.</li>
<li>Fine-tuning an <b>SLM</b> can give high task performance <b>without the computational overhead of an LLM</b>.</li>
<li>Challenges: <b>high-quality, task-specific training data</b> (avoiding bias and inaccuracy), <b>overfitting</b> (too specialized, poor on unseen data), <b>opacity</b> (hard to see how decisions are made, which complicates debugging), and <b>computational resources</b>.</li>
</ul>
<h4>4.2.2 LLMOps</h4>
<ul>
<li>Practices, tools and processes that streamline the <b>development, deployment and maintenance of LLMs in production</b>.</li>
<li>Three approaches (<b>not mutually exclusive</b>):
<ol>
<li><b>AI chatbot</b>: data privacy and security versus cost. Use LLM-as-a-Service if assurances are given, or in-house with <b>open-source</b> LLMs for control.</li>
<li><b>Test tool with GenAI capabilities</b>: similar concerns, plus evaluation of the <b>tool provider's data security and performance assurances</b>. Needs cost-benefit analysis and risk assessment.</li>
<li><b>In-house development</b>: <b>comprehensive control</b> of privacy and security, planning for operating costs (compute, storage, staff training), structured validation and maintenance processes, and <b>expertise</b> to build and deploy.</li>
</ol></li>
<li>All three can be combined with RAG and fine-tuning.</li>
</ul>
`
  },
  {
    id: 5,
    title: "Deploying and Integrating Generative AI in Test Organizations",
    minutes: 80,
    los: [
      { code: "5.1.1", k: "K1", text: "Recall the risks of shadow AI" },
      { code: "5.1.2", k: "K2", text: "Explain the key aspects to consider when defining a Generative AI strategy for software testing" },
      { code: "5.1.3", k: "K2", text: "Summarize key criteria for selecting LLMs/SLMs for software test tasks in a given context" },
      { code: "5.1.4", k: "K1", text: "Recall key phases in the adoption of Generative AI in a test organization" },
      { code: "5.2.1", k: "K2", text: "Explain the essential skills and knowledge areas required for testers to work effectively with generative AI in test processes" },
      { code: "5.2.2", k: "K1", text: "Recall strategies for cultivating AI skills within test teams to support the adoption of Generative AI in test activities" },
      { code: "5.2.3", k: "K1", text: "Recognize how test processes and responsibilities shift within a test organization when adopting Generative AI" }
    ],
    keywords: ["shadow AI"],
    summary: `
<h3>5.1 Roadmap for Adoption</h3>
<p>A GenAI test strategy covers <b>test objectives</b>, <b>LLM selection</b>, <b>input data issues</b> and <b>compliance</b> with standards and regulations. The roadmap is built from it and progress is monitored.</p>
<h4>5.1.1 Shadow AI risks</h4>
<p><b>Shadow AI</b> is the use of personal or <b>unapproved</b> AI tools.</p>
<ul>
<li><b>Information security and data privacy weaknesses</b>: personal tools may lack robust security, which can lead to breaches.</li>
<li><b>Compliance and regulatory issues</b>: unapproved tools can break standards and regulations and lead to legal consequences.</li>
<li><b>Vague intellectual property</b>: unclear licensing creates IP disputes, especially with copyrighted data.</li>
<li>Remedy: a <b>strategy and steps for integrating and deploying GenAI</b>.</li>
</ul>
<h4>5.1.2 Key aspects of a GenAI strategy</h4>
<ul>
<li><b>Measurable test objectives</b> (productivity, shorter test cycles, quality).</li>
<li><b>Selecting the right LLMs</b> aligned with objectives, <b>compatible with existing infrastructure</b>, and meeting <b>scalability</b> needs.</li>
<li><b>Data quality</b>: accurate, relevant input data protected by robust security.</li>
<li><b>Comprehensive training</b> in technical <b>and ethical</b> skills.</li>
<li><b>Metrics</b> to measure the effectiveness of GenAI results (see 2.3.1).</li>
<li><b>Process guidelines</b>: rules for sensitive data, <b>transparency obligations</b> (what was generated by GenAI), <b>quality gates with review</b> of generated testware.</li>
</ul>
<h4>5.1.3 Selecting LLMs/SLMs</h4>
<p>Models differ in functional capabilities (multimodal, reasoning), technical features (context window size) and licensing (commercial or open source). <b>Few benchmarks are specific to software testing</b>.</p>
<ul>
<li><b>Model performance</b> on the targeted test tasks against the <b>organization's own benchmarks</b>, using metrics from 2.3.1.</li>
<li><b>Fine-tuning potential</b> with domain-specific data.</li>
<li><b>Recurring cost</b>: licensing fees and operational expenses. Estimate it from <b>input and output tokens, the prompts used, and task frequency</b>.</li>
<li><b>Community and support</b>: active community and detailed documentation.</li>
</ul>
<h4>5.1.4 Adoption phases</h4>
<ol>
<li><b>Discovery</b>: awareness and capability building. Training, <b>access to LLMs/SLMs</b>, experimenting with initial use cases, building confidence.</li>
<li><b>Initiation and usage definition</b>: <b>identify and prioritize practical use cases</b>, evaluate LLM-powered test infrastructure, develop expertise, align with the organization's needs.</li>
<li><b>Utilization and iteration</b>: <b>full integration</b> into test processes, <b>continuous monitoring</b>, measurement and management of the transformation for sustainable benefits and scalability.</li>
</ol>
<p>The phases can <b>run in parallel for different use cases</b>. Address early concerns such as <b>fear of job displacement</b>.</p>

<h3>5.2 Manage Change</h3>
<h4>5.2.1 Essential skills and knowledge</h4>
<ul>
<li>Master <b>prompt engineering</b>, understand <b>context windows</b>, and develop <b>review methods</b> for AI output.</li>
<li>Combine <b>domain and test expertise with AI skills</b>.</li>
<li>Competencies: assessing LLM capabilities, prompt refinement, evaluating AI-generated testware.</li>
<li>Knowledge: <b>inherent risks and mitigations</b>, data security implications, <b>data sanitization</b> (removing or masking sensitive data), privacy-preserving prompting.</li>
<li>Environmental: <b>right-sized models</b> and usage patterns that balance benefits against cost and energy.</li>
</ul>
<h4>5.2.2 Building capabilities</h4>
<ul>
<li>A <b>hands-on</b> approach: practice with various LLMs/SLMs, structured learning paths, sharing know-how.</li>
<li>Guided exercises, <b>peer learning</b>, gradual integration into daily tasks.</li>
<li>Progression from basic prompts to <b>test-specific prompts</b>. A <b>prompt pattern</b> is a <b>reusable template</b> for crafting effective prompts.</li>
<li><b>Internal communities of practice</b> share <b>prompt pattern libraries</b> and lessons learned.</li>
</ul>
<h4>5.2.3 Evolving roles</h4>
<ul>
<li><b>Testers</b> move from test design and execution specialists to <b>AI-assisted test specialists</b>. They guide and <b>verify</b> AI testware, review AI output, refine prompts and <b>maintain test-specific prompt libraries</b>.</li>
<li><b>Test managers</b> take on an <b>AI-based test strategy</b>, <b>AI-based risk management</b>, and monitoring and control of AI-based processes. They balance human and AI capabilities, set up <b>AI governance frameworks</b>, keep both traditional skills and AI literacy in the team, and coordinate <b>hybrid teams of people and GenAI agents</b>.</li>
</ul>
`
  }
];
