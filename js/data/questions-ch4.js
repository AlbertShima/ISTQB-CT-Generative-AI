/* Chapter 4 – LLM-Powered Test Infrastructure for Software Testing
 * Questions 1–20 = Test 1, 21–40 = Test 2, 41–60 = Test 3.
 */
window.QB = window.QB || {};
window.QB[4] = [
  // ---------------- Test 1 ----------------
  { lo: "4.1.1", q: "In a typical LLM-powered test infrastructure, which component handles authentication, data retrieval, prompt preparation and interaction with the LLM?", o: [
    ["The front-end", "Incorrect. The front-end is the user interface where testers input queries or commands."],
    ["The back-end", "Correct. The back-end processes user input and manages these critical functions."],
    ["The vector database", "Incorrect. The vector database stores embeddings for semantic retrieval. It does not handle authentication or prompt preparation."],
    ["The tokenizer", "Incorrect. The tokenizer splits text into tokens inside the model pipeline."]], a: 1 },
  { lo: "4.1.1", q: "Which TWO data sources does the syllabus mention as typically integrated by the back-end of an LLM-powered test infrastructure? (Select TWO)", o: [
    ["Relational databases for structured data such as test cases", "Correct. Relational databases hold structured test data."],
    ["Spreadsheets printed on paper", "Incorrect. This is not a data source in this architecture."],
    ["Vector databases for semantic retrieval using embeddings", "Correct. Vector databases support semantic retrieval of related content."],
    ["The tester's personal e-mail inbox", "Incorrect. This is not mentioned and would raise privacy concerns."],
    ["Blockchain ledgers", "Incorrect. This is not mentioned."]], a: [0, 2] },
  { lo: "4.1.1", q: "How does an LLM-powered test infrastructure go beyond a traditional client-server model?", o: [
    ["It removes the need for a back-end", "Incorrect. The back-end remains essential."],
    ["It replaces the user interface with command-line tools only", "Incorrect. A front-end is still part of the architecture."],
    ["It only stores test results without processing them", "Incorrect. It actively processes and reasons on test products."],
    ["The LLM acts as a smart processing component that interprets and reasons on test products, generating insights dynamically from context", "Correct. The LLM is not just a server, and unlike rule-based chatbots it generates insights dynamically."]], a: 3 },
  { lo: "4.1.1", q: "What is the purpose of post-processing LLM output in the back-end?", o: [
    ["To ensure the responses align with the test conditions of the test process before they are presented in the front-end", "Correct. The back-end enhances raw output through post-processing."],
    ["To increase the temperature of the model", "Incorrect. Post-processing does not change model parameters."],
    ["To train the LLM on each response", "Incorrect. Post-processing is not training."],
    ["To encrypt the prompt", "Incorrect. This is not the purpose described."]], a: 0 },
  { lo: "4.1.2", q: "During RAG preprocessing, what happens to large documents?", o: [
    ["They are sent in full with every prompt", "Incorrect. RAG retrieves only relevant chunks."],
    ["They are used to fine-tune the LLM's weights", "Incorrect. That would be fine-tuning, not RAG."],
    ["They are broken into smaller chunks (e.g. 256–512 tokens), cleaned, encoded into embeddings and stored, for example in a vector database", "Correct. This is the preprocessing described in the syllabus."],
    ["They are translated into symbolic rules", "Incorrect. This is not how RAG works."]], a: 2 },
  { lo: "4.1.2", q: "What are the two steps of a RAG system in the user prompt processing phase?", o: [
    ["Tokenization, then fine-tuning", "Incorrect. Fine-tuning is not part of RAG runtime processing."],
    ["Retrieval of relevant information based on semantic similarity, then generation of a response using the retrieved information", "Correct. Retrieval and generation are the two steps."],
    ["Encryption, then decryption", "Incorrect. These are not RAG steps."],
    ["Discovery, then utilization", "Incorrect. These are adoption phases (Chapter 5)."]], a: 1 },
  { lo: "4.1.2", q: "A test team wants an LLM to generate test conditions that are always aligned with the latest version of the company's internal specifications, which change weekly. Which approach is MOST appropriate?", o: [
    ["Retrieval-Augmented Generation connected to the company's documentation", "Correct. RAG gives access to enterprise data sources in real time, keeping test analysis aligned with the latest specifications."],
    ["Fine-tuning the LLM once on last year's specifications", "Incorrect. A one-time fine-tune would quickly become outdated."],
    ["Increasing the temperature", "Incorrect. This adds randomness and does not provide current knowledge."],
    ["Using a foundation model without any additional context", "Incorrect. The model would not know the internal specifications."]], a: 0 },
  { lo: "4.1.2", q: "On what basis does a RAG system retrieve relevant chunks for a user query?", o: [
    ["Alphabetical order of document titles", "Incorrect. Retrieval is semantic, not alphabetical."],
    ["The date the documents were created", "Incorrect. Recency is not the retrieval mechanism described."],
    ["Random selection", "Incorrect. Retrieval is targeted."],
    ["Semantic similarity between the embeddings of the prompt and those of the chunks", "Correct. The query is encoded and chunks are retrieved by semantic similarity."]], a: 3 },
  { lo: "4.1.3", q: "What distinguishes LLM-powered agents from traditional AI chatbots?", o: [
    ["Agents do not use LLMs", "Incorrect. Agents are powered by LLMs."],
    ["Agents can only answer questions", "Incorrect. That describes chatbots. Agents can act."],
    ["Agents can perform tasks or 'act' by invoking a predefined set of functions, called tools, to interact with external systems", "Correct. This is the key distinction in the syllabus."],
    ["Agents never make mistakes", "Incorrect. Agents suffer from the same hallucinations, reasoning errors and biases."]], a: 2 },
  { lo: "4.1.3", q: "What is 'orchestration' in the context of LLM-powered agents?", o: [
    ["Coordinated effort among multiple AI agents with specialized roles that communicate to solve complex problems", "Correct. The syllabus calls this coordination in multi-agent architectures orchestration."],
    ["Fine-tuning an agent on music data", "Incorrect. This is unrelated."],
    ["Lowering the temperature of an agent", "Incorrect. This is unrelated."],
    ["The process of splitting documents into chunks", "Incorrect. That is RAG preprocessing."]], a: 0 },
  { lo: "4.1.3", q: "A team wants to use an LLM-powered agent to automatically update test cases in the test management tool for a safety-critical system. How can the risks of incorrect agent results BEST be mitigated?", o: [
    ["Use a fully autonomous agent so that humans don't introduce errors", "Incorrect. Autonomy increases risk for critical tasks."],
    ["Increase the agent's temperature", "Incorrect. This increases randomness."],
    ["Disable all tools of the agent", "Incorrect. Then the agent cannot perform the task."],
    ["Use a semi-autonomous agent with human oversight and/or automated verification procedures for the agent's results", "Correct. The syllabus recommends automated verification or semi-autonomous agents for critical tasks."]], a: 3 },
  { lo: "4.1.3", q: "Which statement BEST describes semi-autonomous agents?", o: [
    ["They operate completely independently using reinforcement learning", "Incorrect. That describes autonomous agents."],
    ["They perform tasks with periodic human oversight to ensure the output meets user-defined goals", "Correct. This is the syllabus definition."],
    ["They cannot call any tools", "Incorrect. Semi-autonomous agents can use tools."],
    ["They are rule-based chatbots", "Incorrect. They are LLM-powered."]], a: 1 },
  { lo: "4.2.1", q: "What is fine-tuning of a language model?", o: [
    ["Further training a pre-trained model on a targeted dataset to adapt it to specific tasks or domains", "Correct. This is the syllabus definition."],
    ["Adding retrieved document chunks to the prompt at runtime", "Incorrect. That is RAG."],
    ["Lowering the temperature during inference", "Incorrect. That is a parameter setting."],
    ["Writing a better system prompt", "Incorrect. That is prompt engineering."]], a: 0 },
  { lo: "4.2.1", q: "An organization wants an LLM to generate test cases from user stories in its own specific output format and terminology. Which approach does the syllabus give as an example for this?", o: [
    ["Using a larger context window", "Incorrect. This does not teach organization-specific formats."],
    ["Setting a random seed", "Incorrect. This only affects reproducibility."],
    ["Fine-tuning the model on the organization's user stories and corresponding test cases", "Correct. The syllabus uses this example: fine-tuning aligns the model with the organization's process and terminology."],
    ["Using a vision-language model", "Incorrect. Images are not involved."]], a: 2 },
  { lo: "4.2.1", q: "Which challenge of fine-tuning refers to a model becoming too specialized to its training data, which hurts its performance on new, unseen data?", o: [
    ["Opacity", "Incorrect. Opacity is a lack of transparency in how the model makes decisions."],
    ["Data exfiltration", "Incorrect. This is a security attack."],
    ["Hallucination", "Incorrect. Hallucinations are factually incorrect or irrelevant output."],
    ["Overfitting", "Correct. This is the definition of overfitting given in the syllabus."]], a: 3 },
  { lo: "4.2.1", q: "Why might an organization choose to fine-tune an SLM rather than an LLM for a specific test task?", o: [
    ["Because an SLM can achieve high performance for specific tasks without the computational overhead required for LLMs", "Correct. Fine-tuning SLMs is less resource-intensive and can still yield high task-specific performance."],
    ["Because SLMs cannot be fine-tuned", "Incorrect. The syllabus states SLMs can be fine-tuned."],
    ["Because SLMs have larger context windows than LLMs", "Incorrect. This is not stated."],
    ["Because SLMs never overfit", "Incorrect. Overfitting can affect any fine-tuned model."]], a: 0 },
  { lo: "4.2.2", q: "What does LLMOps refer to?", o: [
    ["A prompting technique for generating test scripts", "Incorrect. LLMOps is not a prompting technique."],
    ["A regulation for AI in the EU", "Incorrect. That would be the EU AI Act."],
    ["The set of practices, tools and processes to streamline development, deployment and maintenance of LLMs in production", "Correct. This is the syllabus definition."],
    ["A type of vector database", "Incorrect. LLMOps is about operations."]], a: 2 },
  { lo: "4.2.2", q: "An organization uses a commercial test tool with GenAI capabilities. According to the syllabus, what must it evaluate IN ADDITION to considerations similar to those for AI chatbots?", o: [
    ["Only the color scheme of the tool", "Incorrect. This is irrelevant."],
    ["The data security and performance assurances offered by the test tool provider", "Correct. This is the additional consideration for test tools with GenAI capabilities."],
    ["The number of tokens in each user story", "Incorrect. This is not the main LLMOps consideration here."],
    ["Whether the tool uses symbolic AI", "Incorrect. This is not mentioned."]], a: 1 },
  { lo: "4.2.2", q: "Which LLMOps approach emphasizes comprehensive control of data privacy and security risks but requires expertise and careful planning for operating costs such as computational resources, storage and staff training?", o: [
    ["Using a public AI chatbot", "Incorrect. This gives less control."],
    ["Using a commercial test tool with GenAI capabilities", "Incorrect. Control is partly with the vendor."],
    ["Shadow AI", "Incorrect. This is a risk, not an approach."],
    ["In-house development of a test tool based on generative AI", "Correct. In-house development offers comprehensive control but needs expertise and planning."]], a: 3 },
  { lo: "4.2.2", q: "Which statement about the three LLMOps approaches (AI chatbot, test tool with GenAI, in-house development) is CORRECT?", o: [
    ["They are not mutually exclusive; an organization may use them simultaneously for different test activities", "Correct. The syllabus states the approaches can be implemented simultaneously."],
    ["An organization must choose exactly one approach", "Incorrect. The syllabus states the opposite."],
    ["Only in-house development can use RAG", "Incorrect. All approaches can incorporate RAG and fine-tuning."],
    ["AI chatbots have no data privacy considerations", "Incorrect. Data privacy is a primary consideration for chatbots."]], a: 0 },

  // ---------------- Test 2 ----------------
  { lo: "4.1.1", q: "In an LLM-powered test infrastructure, what is the role of the front-end?", o: [
    ["It hosts the LLM model weights", "Incorrect. The LLM may be a third-party service or in-house model, not the front-end."],
    ["It serves as the user interface where testers interact with the system by entering queries or commands", "Correct. This is the front-end role."],
    ["It performs embeddings for semantic search", "Incorrect. That is done in the back-end and data layer."],
    ["It manages authentication and prompt preparation", "Incorrect. That is the back-end's role."]], a: 1 },
  { lo: "4.1.1", q: "How can the LLM be provided in an LLM-powered test infrastructure, according to the syllabus?", o: [
    ["Only as a local file on the tester's machine", "Incorrect. This is too restrictive."],
    ["Only as a rule-based engine", "Incorrect. That is not an LLM."],
    ["As a third-party service accessed via API, or as a custom in-house model", "Correct. Both options are mentioned."],
    ["Only embedded in the front-end", "Incorrect. The LLM is a separate component."]], a: 2 },
  { lo: "4.1.1", q: "Which statement BEST contrasts an LLM-powered test tool with a traditional AI chatbot?", o: [
    ["An LLM-powered test tool is designed to support software testing by processing test-related queries, analyzing requirements, generating test cases and evaluating outputs, whereas a chatbot focuses primarily on conversation", "Correct. This is the distinction made in 4.1.1."],
    ["A chatbot cannot use an LLM", "Incorrect. AI chatbots use LLMs."],
    ["An LLM-powered test tool cannot be accessed by testers", "Incorrect. Testers interact via the front-end."],
    ["There is no difference", "Incorrect. The syllabus explicitly distinguishes them."]], a: 0 },
  { lo: "4.1.1", q: "Unlike rule-based chatbots that follow scripted responses, how does an LLM-powered test infrastructure generate test insights?", o: [
    ["From a fixed list of predefined answers", "Incorrect. That is how rule-based chatbots work."],
    ["Randomly, without context", "Incorrect. Insights are context-based."],
    ["Only from the tester's last message", "Incorrect. It uses broader context such as requirements, code and results."],
    ["Dynamically from context such as requirements, code or test results", "Correct. This is stated in the syllabus."]], a: 3 },
  { lo: "4.1.2", q: "What is the main benefit of RAG for LLM outputs?", o: [
    ["It increases the relevance and accuracy of outputs by incorporating additional data sources into response generation", "Correct. This is the purpose of RAG."],
    ["It eliminates the need for prompts", "Incorrect. Prompts are still needed."],
    ["It permanently changes the model weights", "Incorrect. That is fine-tuning."],
    ["It reduces the need for any data storage", "Incorrect. RAG requires storage of embeddings."]], a: 0 },
  { lo: "4.1.2", q: "Why are documents split into chunks of e.g. 256–512 tokens during RAG preprocessing?", o: [
    ["To make the documents unreadable for attackers", "Incorrect. Chunking is not a security measure."],
    ["To reduce licensing costs of the documents", "Incorrect. This is unrelated."],
    ["To ensure focused retrieval and compatibility with the model's context window", "Correct. The syllabus gives these two reasons."],
    ["To fine-tune the model faster", "Incorrect. RAG does not fine-tune the model."]], a: 2 },
  { lo: "4.1.2", q: "In the RAG hands-on exercise (HO-4.1.2), what do participants compare?", o: [
    ["The cost of two different vector databases", "Incorrect. Cost comparison is not the focus."],
    ["The output of the LLM with and without RAG on the given test task", "Correct. Participants compare LLM output with and without RAG to identify its strengths and limitations."],
    ["The speed of two tokenizers", "Incorrect. This is not part of the exercise."],
    ["Two different system prompts", "Incorrect. This is not the focus."]], a: 1 },
  { lo: "4.1.2", q: "What is a 'grounded' response in a RAG system?", o: [
    ["A response generated with temperature set to zero", "Incorrect. Grounding is about relevant retrieved information, not temperature."],
    ["A response that refuses to answer", "Incorrect. This is not grounding."],
    ["A response based only on the model's pre-existing training", "Incorrect. Grounded responses are enriched with retrieved data."],
    ["A response rooted in relevant, accurate and contextually appropriate information retrieved during the retrieval process", "Correct. This is how the syllabus describes a relevant, grounded response."]], a: 3 },
  { lo: "4.1.3", q: "Which statement about autonomous LLM-powered agents is CORRECT?", o: [
    ["They operate independently with minimal human intervention, using predefined rules, reinforcement learning and adaptive feedback loops", "Correct. This is the syllabus description of autonomous agents."],
    ["They always need a human to approve each action", "Incorrect. That would be semi-autonomous or even manual operation."],
    ["They are immune to hallucinations", "Incorrect. They have the same risks as LLMs."],
    ["They can only be used for chat", "Incorrect. Agents can act via tools."]], a: 0 },
  { lo: "4.1.3", q: "A test team builds a system in which one agent analyzes requirements, another generates test cases, and a third reviews them, with all agents communicating with each other. What is this called?", o: [
    ["Retrieval-Augmented Generation", "Incorrect. RAG is about retrieving context, not multiple cooperating agents."],
    ["Fine-tuning", "Incorrect. No model training is involved."],
    ["A multi-agent architecture with orchestration", "Correct. Specialized agents that communicate and coordinate form a multi-agent architecture. The coordination is called orchestration."],
    ["Prompt chaining in a chatbot", "Incorrect. This involves several agents, not just a sequence of prompts in one chatbot."]], a: 2 },
  { lo: "4.1.3", q: "Which risk applies to LLM-powered agents used in test processes?", o: [
    ["They cannot interact with external systems", "Incorrect. They can, via tools."],
    ["They only work with images", "Incorrect. This is false."],
    ["They always require fine-tuning", "Incorrect. This is not stated."],
    ["They can produce incorrect or misleading results due to hallucinations, reasoning errors and biases, which weakens the reliability of automated test processes", "Correct. The syllabus warns of these risks."]], a: 3 },
  { lo: "4.1.3", q: "In the demonstration HO-4.1.3, what kind of task is performed by the LLM-powered agent?", o: [
    ["A repetitive test task", "Correct. The demonstration shows an agent assisting in automating a repetitive test task."],
    ["Legal approval of contracts", "Incorrect. This is not a test task."],
    ["Hardware repair", "Incorrect. This is not relevant."],
    ["Training a new foundation model", "Incorrect. This is not the demonstration content."]], a: 0 },
  { lo: "4.2.1", q: "Which fine-tuning challenge refers to the lack of transparency in how an LLM makes its decisions, which complicates debugging and validation?", o: [
    ["Overfitting", "Incorrect. Overfitting is excessive specialization to training data."],
    ["Opacity", "Correct. This is the definition of opacity in the syllabus."],
    ["Data minimization", "Incorrect. This is a privacy measure."],
    ["Hallucination", "Incorrect. This is an output problem, not a fine-tuning challenge defined this way."]], a: 1 },
  { lo: "4.2.1", q: "Which TWO are challenges of fine-tuning a GenAI model for software testing listed in the syllabus? (Select TWO)", o: [
    ["Ensuring high-quality, task-specific training datasets to avoid biased or inaccurate results", "Correct. Training data quality is a key challenge."],
    ["Lack of any available language models", "Incorrect. Many models are available."],
    ["Managing the significant computational resources required (for LLMs)", "Correct. Fine-tuning LLMs is resource-intensive."],
    ["Inability to use domain vocabulary", "Incorrect. Fine-tuning helps adopt domain vocabulary."],
    ["The requirement to use symbolic AI", "Incorrect. This is not related."]], a: [0, 2] },
  { lo: "4.2.1", q: "What is fine-tuning particularly suitable for, according to the syllabus?", o: [
    ["Providing access to the latest documents in real time", "Incorrect. That is a strength of RAG."],
    ["Making the model's output fully deterministic", "Incorrect. Fine-tuning does not remove non-determinism."],
    ["Equipping generic LLMs with specialized reasoning abilities for a specific domain or adopting a vocabulary unique to that field", "Correct. This is what fine-tuning is suitable for."],
    ["Reducing the size of the context window", "Incorrect. This is not a purpose of fine-tuning."]], a: 2 },
  { lo: "4.2.1", q: "In the fine-tuning demonstration (HO-4.2.1), which key aspect is particularly addressed?", o: [
    ["The quality of training data", "Correct. The demonstration addresses in particular the quality of training data."],
    ["The design of the front-end", "Incorrect. This is not the focus."],
    ["GDPR fines", "Incorrect. This is not the focus."],
    ["The number of testers in the team", "Incorrect. This is not the focus."]], a: 0 },
  { lo: "4.2.2", q: "When using an AI chatbot in test processes, what are the PRIMARY LLMOps considerations according to the syllabus?", o: [
    ["Managing data privacy and security risks while optimizing cost", "Correct. These are the primary considerations for the chatbot approach."],
    ["Writing new programming languages", "Incorrect. This is not relevant."],
    ["Minimizing the number of test cases", "Incorrect. This is not an LLMOps consideration."],
    ["Maximizing the temperature", "Incorrect. This is not relevant."]], a: 0 },
  { lo: "4.2.2", q: "An organization wants to use an AI chatbot but needs greater control over its data. Which option does the syllabus mention?", o: [
    ["Using shadow AI tools", "Incorrect. Shadow AI increases risk."],
    ["Sharing data with as many vendors as possible", "Incorrect. This increases risk."],
    ["Turning off all security procedures", "Incorrect. This is obviously wrong."],
    ["Deploying in-house infrastructure using open-source licensed LLMs", "Correct. The syllabus mentions in-house deployment with open-source LLMs for greater control."]], a: 3 },
  { lo: "4.2.2", q: "Which statement about in-house development of a GenAI-based test tool is CORRECT?", o: [
    ["It needs no expertise because LLMs configure themselves", "Incorrect. It requires expertise in implementing and deploying LLM-powered test infrastructure."],
    ["It requires structured processes for validating and maintaining GenAI-specific developments", "Correct. The syllabus mentions establishing structured validation and maintenance processes."],
    ["It has no operating costs", "Incorrect. Computational resources, storage and staff training are costs."],
    ["It cannot be combined with RAG", "Incorrect. RAG and fine-tuning can be incorporated."]], a: 1 },
  { lo: "4.2.2", q: "Which additional technologies can enhance the effectiveness and adaptability of GenAI test processes in any of the three LLMOps approaches?", o: [
    ["RAG and fine-tuning of LLMs/SLMs", "Correct. The syllabus mentions incorporating RAG and fine-tuning in all approaches."],
    ["Data poisoning and exfiltration", "Incorrect. These are attack vectors."],
    ["Symbolic AI and decision tables only", "Incorrect. This is not mentioned."],
    ["Shadow AI", "Incorrect. This is a risk."]], a: 0 },

  // ---------------- Test 3 ----------------
  { lo: "4.1.1", q: "A vector database in an LLM-powered test infrastructure is primarily used for:", o: [
    ["Storing user passwords", "Incorrect. This is not its purpose."],
    ["Executing automated test scripts", "Incorrect. That is the role of the test execution tool."],
    ["Semantic retrieval of related content using embeddings", "Correct. Vector databases support semantic retrieval based on embeddings."],
    ["Storing structured test cases in tables", "Incorrect. That is typically a relational database."]], a: 2 },
  { lo: "4.1.1", q: "Which components does the typical architecture of an LLM-powered test infrastructure consist of?", o: [
    ["Only an LLM accessed directly by testers", "Incorrect. This omits the front-end, back-end and data sources."],
    ["Front-end, back-end, external data sources and an integrated LLM", "Correct. This is the multi-component design described in 4.1.1."],
    ["A tokenizer and a printer", "Incorrect. This is not the architecture."],
    ["Only a vector database", "Incorrect. This is incomplete."]], a: 1 },
  { lo: "4.1.1", q: "What are AI chatbots and LLM-powered test tools, according to Section 4.1?", o: [
    ["Two types of test infrastructures using LLMs", "Correct. Section 4.1 states that both are types of test infrastructures using LLMs."],
    ["Two types of regulations", "Incorrect. They are not regulations."],
    ["Two prompting techniques", "Incorrect. They are not prompting techniques."],
    ["Two phases of GenAI adoption", "Incorrect. Adoption phases are in Chapter 5."]], a: 0 },
  { lo: "4.1.1", q: "A tester submits a query in an LLM-powered test tool. Put these steps in the MOST plausible order according to the architecture described in the syllabus: (1) back-end retrieves relevant data and prepares the prompt, (2) tester enters the query in the front-end, (3) back-end post-processes the LLM response, (4) LLM generates a response, (5) result is shown in the front-end.", o: [
    ["1, 2, 3, 4, 5", "Incorrect. The tester must enter the query first."],
    ["2, 4, 1, 3, 5", "Incorrect. The prompt must be prepared before the LLM generates a response."],
    ["2, 1, 3, 4, 5", "Incorrect. Post-processing happens after the LLM response."],
    ["2, 1, 4, 3, 5", "Correct. Input via the front-end, then back-end preparation, LLM generation, back-end post-processing, and display."]], a: 3 },
  { lo: "4.1.2", q: "Which statement about RAG versus fine-tuning is CORRECT?", o: [
    ["RAG enriches prompts with retrieved external data at runtime, whereas fine-tuning further trains the model on a targeted dataset", "Correct. This is the essential difference between the two techniques."],
    ["RAG and fine-tuning are the same technique", "Incorrect. They differ fundamentally."],
    ["RAG changes the model weights permanently", "Incorrect. Fine-tuning does that. RAG does not."],
    ["Fine-tuning requires a vector database at runtime", "Incorrect. Vector databases are typical for RAG."]], a: 0 },
  { lo: "4.1.2", q: "In a RAG system, what is done with each chunk during preprocessing so that it can be efficiently retrieved at runtime?", o: [
    ["It is printed and archived", "Incorrect. This is irrelevant."],
    ["It is encoded into a high-dimensional vector (embedding) using pre-trained models", "Correct. Chunks are encoded as embeddings, which enables similarity-based retrieval."],
    ["It is translated into Gherkin", "Incorrect. This is not part of RAG."],
    ["It is sent to the user for approval", "Incorrect. This is not part of preprocessing."]], a: 1 },
  { lo: "4.1.2", q: "During the generation step of RAG, how does the LLM produce its response?", o: [
    ["It only copies the retrieved chunks verbatim", "Incorrect. It combines retrieved information with its own knowledge."],
    ["It ignores the retrieved information", "Incorrect. That would defeat the purpose of RAG."],
    ["It combines its existing knowledge with the newly retrieved data, resulting in more accurate and contextually appropriate output", "Correct. This is the generation step."],
    ["It retrains itself on the chunks first", "Incorrect. There is no retraining in RAG."]], a: 2 },
  { lo: "4.1.2", q: "Which enterprise data sources can RAG make accessible to an LLM-powered test infrastructure?", o: [
    ["Only public websites", "Incorrect. RAG is especially valuable for enterprise-internal data."],
    ["Only the LLM's training data", "Incorrect. RAG adds data beyond the training data."],
    ["None; RAG works without external data", "Incorrect. RAG depends on external data sources."],
    ["Databases, documentation and repositories of the company", "Correct. The syllabus lists these enterprise data sources."]], a: 3 },
  { lo: "4.1.3", q: "LLM-powered agents are designed for which kind of processing of defined tasks?", o: [
    ["Semi-autonomous or autonomous processing", "Correct. Agents are designed for semi-autonomous or autonomous processing of defined tasks."],
    ["Purely manual processing", "Incorrect. Agents automate tasks."],
    ["Only batch printing", "Incorrect. This is irrelevant."],
    ["Only offline processing without tools", "Incorrect. Agents use tools to interact with external systems."]], a: 0 },
  { lo: "4.1.3", q: "In the context of LLM-powered agents, what are 'tools'?", o: [
    ["The tester's IDE plugins only", "Incorrect. This is too narrow and not the definition."],
    ["A predefined set of functions the agent can invoke to interact with and manipulate external systems", "Correct. This is how the syllabus describes tools."],
    ["Physical hardware for testing", "Incorrect. This is not meant."],
    ["The training data of the LLM", "Incorrect. This is not meant."]], a: 1 },
  { lo: "4.1.3", q: "Which capabilities complement the LLM's natural language understanding and generation at the core of an LLM-powered agent?", o: [
    ["Printing reports and sending faxes", "Incorrect. These are not mentioned."],
    ["Encrypting data and creating backups only", "Incorrect. These are not the core capabilities."],
    ["Processing instructions, retrieving context and taking intelligent actions", "Correct. The syllabus lists these complementary capabilities."],
    ["Writing regulations", "Incorrect. This is unrelated."]], a: 2 },
  { lo: "4.1.3", q: "How can LLM-powered agents automate test tasks, according to the syllabus?", o: [
    ["By guaranteeing defect-free execution", "Incorrect. Agents can produce incorrect results."],
    ["By replacing all test documentation", "Incorrect. This is not stated."],
    ["By avoiding any interaction with external systems", "Incorrect. They interact via tools."],
    ["By emulating human reasoning and decision making", "Correct. The syllabus states that agents can automate test tasks by emulating human reasoning and decision making."]], a: 3 },
  { lo: "4.2.1", q: "Which models can be fine-tuned, according to the syllabus?", o: [
    ["Both LLMs and SLMs", "Correct. Fine-tuning adapts a pre-trained LM, such as an LLM or SLM."],
    ["Only LLMs with more than 100 billion parameters", "Incorrect. SLMs can also be fine-tuned."],
    ["Only symbolic AI systems", "Incorrect. Fine-tuning applies to language models."],
    ["No models; fine-tuning is a prompting technique", "Incorrect. Fine-tuning is training, not prompting."]], a: 0 },
  { lo: "4.2.1", q: "A team fine-tunes a model on 200 test cases from a single project. It works well on that project but performs poorly on a new project with different requirements. Which challenge does this illustrate?", o: [
    ["Opacity", "Incorrect. Opacity is about transparency of decisions, not poor generalization."],
    ["Data exfiltration", "Incorrect. No data is extracted."],
    ["Overfitting", "Correct. The model became too specialized to its training data, which hurts its performance on new, unseen data."],
    ["Request manipulation", "Incorrect. No attack is described."]], a: 2 },
  { lo: "4.2.1", q: "What is the main effect of fine-tuning on a model's performance for specialized applications?", o: [
    ["It makes the model slower but less accurate", "Incorrect. The aim is better accuracy and relevance."],
    ["It enhances performance, making the model more accurate and relevant to the intended use case", "Correct. The syllabus states fine-tuning enhances performance for specialized applications."],
    ["It removes the need to verify outputs", "Incorrect. Outputs still need verification."],
    ["It turns an LLM into a vector database", "Incorrect. This is nonsense."]], a: 1 },
  { lo: "4.2.1", q: "In the fine-tuning demonstration (HO-4.2.1), what is the FIRST step?", o: [
    ["Sending a prompt to the fine-tuned model", "Incorrect. That is the final step."],
    ["Presenting a dataset tailored to the test task", "Incorrect. That comes after model selection."],
    ["Showing a machine learning framework", "Incorrect. That is the fine-tuning solution step."],
    ["Selecting an appropriate LLM or SLM", "Correct. The demonstration starts with selecting an appropriate LLM or SLM."]], a: 3 },
  { lo: "4.2.2", q: "Which statement describes the role of LLMOps in software testing with GenAI?", o: [
    ["It is used to streamline development, deployment and maintenance of LLMs used for test tasks in production environments", "Correct. LLMOps covers the operational lifecycle of LLMs."],
    ["It replaces test management", "Incorrect. LLMOps does not replace test management."],
    ["It is a type of attack vector", "Incorrect. LLMOps is a set of practices."],
    ["It only applies to image generation models", "Incorrect. It applies to LLMs in general."]], a: 0 },
  { lo: "4.2.2", q: "What does the syllabus say is critical when organizations use LLM-as-a-Service platforms for AI chatbots?", o: [
    ["Avoiding any documentation of usage", "Incorrect. This increases risk."],
    ["Using the platform without any contract", "Incorrect. This is not recommended."],
    ["A rigorous assessment of vendor assurances (or internal capabilities) to mitigate data privacy and security risks", "Correct. The syllabus emphasizes this rigorous assessment."],
    ["Increasing the number of prompts as much as possible", "Incorrect. This is unrelated and wasteful."]], a: 2 },
  { lo: "4.2.2", q: "An organization integrates a test tool with GenAI capabilities into its existing test process. Which analysis does the syllabus say is required?", o: [
    ["No analysis, because the vendor handles everything", "Incorrect. The organization must evaluate the vendor's assurances."],
    ["Only a token count analysis", "Incorrect. This is insufficient."],
    ["Only an energy analysis", "Incorrect. This is not the main analysis mentioned."],
    ["A thorough cost-benefit analysis and risk assessment", "Correct. Test tools complement existing processes and require a thorough cost-benefit analysis and risk assessment."]], a: 3 },
  { lo: "4.2.2", q: "A large organization uses a public chatbot for brainstorming test ideas while developing an in-house GenAI tool for analyzing confidential defect data. How does this relate to the syllabus?", o: [
    ["It is consistent: the approaches are not mutually exclusive and may be implemented simultaneously depending on the test activities", "Correct. The syllabus explicitly allows combining approaches."],
    ["It violates the syllabus, which requires a single approach", "Incorrect. The syllabus states the opposite."],
    ["It is only allowed for SLMs", "Incorrect. This is not a restriction."],
    ["It is shadow AI by definition", "Incorrect. Shadow AI means unapproved tools. These are approved approaches."]], a: 0 }
];
