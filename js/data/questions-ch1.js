/* Chapter 1 – Introduction to Generative AI for Software Testing
 * Format: { lo, q, o: [[optionText, whyCorrectOrIncorrect], ...], a: correctIndex | [indexes] }
 * Questions 1–20 = Test 1, 21–40 = Test 2, 41–60 = Test 3.
 */
window.QB = window.QB || {};
window.QB[1] = [
  // ---------------- Test 1 ----------------
  { lo: "1.1.1", q: "Which type of AI represents knowledge using symbols and logical rules to mimic human decision-making?", o: [
    ["Deep learning", "Incorrect. Deep learning uses neural networks that learn features automatically from data. It does not rely on explicit symbols and rules."],
    ["Symbolic AI", "Correct. The syllabus describes symbolic AI as a rule-based system that represents knowledge using symbols and logical rules."],
    ["Generative AI", "Incorrect. GenAI uses deep learning to create new content by mimicking patterns in its training data."],
    ["Classical machine learning", "Incorrect. Classical ML is data-driven and needs data preparation, feature selection and model training, not hand-written logical rules."]], a: 1 },
  { lo: "1.1.1", q: "A team wants to predict which software modules are likely to contain defects. They plan to prepare historical data, select features such as code churn and complexity, and train a model. Which type of AI does this describe?", o: [
    ["Symbolic AI", "Incorrect. Symbolic AI uses hand-coded rules and symbols, not training on prepared data with selected features."],
    ["Generative AI", "Incorrect. GenAI generates new content using pre-trained models. This scenario trains a predictive model from selected features."],
    ["Reasoning LLM", "Incorrect. A reasoning LLM is a kind of large language model, not a data-preparation and feature-selection approach."],
    ["Classical machine learning", "Correct. Classical ML is data-driven and needs data preparation, feature selection and model training. The syllabus cites predicting software problems and defect categorization as examples."]], a: 3 },
  { lo: "1.1.1", q: "According to the syllabus, what is the KEY advantage of using generative AI for software testing compared with other types of AI?", o: [
    ["Pre-trained models can be applied directly to test tasks without an additional training phase", "Correct. The syllabus states this as the key advantage, while noting that it comes with risks (Section 3.1)."],
    ["Its outputs are always deterministic and therefore reproducible", "Incorrect. LLMs are non-deterministic. The same input can produce different outputs."],
    ["It no longer requires human review of generated testware", "Incorrect. Human review remains essential because GenAI can hallucinate and make reasoning errors."],
    ["It represents knowledge as explicit logical rules that can be audited", "Incorrect. That describes symbolic AI, not generative AI."]], a: 0 },
  { lo: "1.1.2", q: "What is tokenization in the context of large language models?", o: [
    ["Converting tokens into high-dimensional vectors that capture meaning", "Incorrect. That describes embeddings. Tokenization comes first and only splits the text into units."],
    ["Limiting how much text the model considers at once", "Incorrect. That is the context window."],
    ["Breaking text into smaller units such as characters, sub-words or words", "Correct. Tokenization breaks text into tokens, which can be as small as a character or as large as a sub-word or word."],
    ["Encrypting the prompt before it is sent to the LLM provider", "Incorrect. Tokenization is not a security mechanism."]], a: 2 },
  { lo: "1.1.2", q: "Which statement BEST describes embeddings?", o: [
    ["Numerical vector representations of tokens in which tokens with similar meanings are positioned close together", "Correct. Embeddings encode semantic, syntactic and contextual relationships as vectors in a high-dimensional space. Similar tokens are close to each other."],
    ["The list of examples included in a few-shot prompt", "Incorrect. Few-shot examples are part of the prompt, not embeddings."],
    ["The maximum number of tokens the model can process at once", "Incorrect. That is the context window size."],
    ["A rule set that defines how the LLM should behave during a conversation", "Incorrect. That describes a system prompt."]], a: 0 },
  { lo: "1.1.2", q: "A tester asks an LLM the same question three times with identical prompts and gets three slightly different answers. What is the MAIN reason for this?", o: [
    ["The context window was exceeded each time", "Incorrect. Exceeding the context window loses information, but it does not explain variation for identical short prompts."],
    ["The model was re-trained between the requests", "Incorrect. Models are not re-trained between individual requests."],
    ["The tokenizer splits the same text differently every time", "Incorrect. Tokenization of the same text is deterministic."],
    ["LLMs are non-deterministic due to the probabilistic nature of inference and hyper-parameter settings", "Correct. The syllabus attributes non-deterministic behavior primarily to probabilistic inference and hyper-parameter settings."]], a: 3 },
  { lo: "1.1.2", q: "What does the context window of an LLM refer to?", o: [
    ["The graphical window in which the chatbot displays its answers", "Incorrect. The context window is not a user interface element."],
    ["The amount of preceding text, measured in tokens, that the model can consider when generating a response", "Correct. This is the definition given in the syllabus."],
    ["The time period covered by the model's training data", "Incorrect. That is sometimes called the knowledge cut-off, not the context window."],
    ["The number of parameters of the model", "Incorrect. Parameter count relates to model size (for example LLM vs. SLM), not the context window."]], a: 1 },
  { lo: "1.1.2", q: "A tester wants to analyze very large test execution logs in a single prompt. Which statement about choosing a model with a larger context window is CORRECT?", o: [
    ["A larger context window guarantees that the analysis will be free of hallucinations", "Incorrect. Context window size does not prevent hallucinations."],
    ["A larger context window reduces processing time because more data is handled at once", "Incorrect. The syllabus states the opposite: more tokens increase computational complexity and processing time."],
    ["A larger context window helps maintain coherence over long inputs, but increases computational complexity and processing time", "Correct. This is the trade-off described in the syllabus, with analyzing large test logs given as the example."],
    ["The context window size has no influence on long inputs; only the temperature matters", "Incorrect. The context window directly limits how much input the model can consider."]], a: 2 },
  { lo: "1.1.2", q: "Which statement about how LLMs generate text is CORRECT?", o: [
    ["During inference, the LLM predicts the next token in a sequence based on learned relationships, so the output is statistically plausible but not necessarily correct", "Correct. The syllabus explicitly states that plausible is not necessarily correct."],
    ["The LLM looks up the correct answer in a database of verified facts", "Incorrect. A plain LLM does not retrieve verified facts. It predicts tokens. Retrieval only happens with RAG (Chapter 4)."],
    ["The LLM applies hand-written logical rules to derive the answer", "Incorrect. That describes symbolic AI."],
    ["The LLM re-trains itself on each prompt to give a better answer", "Incorrect. Inference does not involve re-training."]], a: 0 },
  { lo: "1.1.3", q: "Which type of LLM is fine-tuned using datasets that pair prompts with expected responses in order to improve how well it follows human instructions?", o: [
    ["Foundation LLM", "Incorrect. Foundation LLMs are general-purpose models pre-trained on vast datasets. They usually need further adaptation."],
    ["Vision-language model", "Incorrect. VLMs combine visual and textual information. Instruction pairs are not what defines them."],
    ["Instruction-tuned LLM", "Correct. Instruction-tuned LLMs are derived from foundation models and fine-tuned on prompt/expected-response pairs."],
    ["Small language model", "Incorrect. An SLM is defined by having fewer parameters, not by instruction tuning."]], a: 2 },
  { lo: "1.1.3", q: "A test manager needs help with a complex test effort estimation that involves several dependent calculation steps. Which type of LLM is MOST suitable?", o: [
    ["A foundation LLM without further adaptation", "Incorrect. Foundation models are general-purpose and typically need adaptation for specific tasks."],
    ["A reasoning LLM", "Correct. Reasoning LLMs emphasize logical inference, multi-step problem-solving and chain-of-thought, which suits high-cognitive-load tasks."],
    ["An instruction-tuned LLM optimized for short conversational answers", "Incorrect. Instruction-tuned models can follow instructions, but multi-step reasoning tasks are better served by reasoning models."],
    ["A vision-language model", "Incorrect. VLMs are for combining images and text. Estimation is a reasoning task."]], a: 1 },
  { lo: "1.1.3", q: "Which statement about foundation LLMs is CORRECT?", o: [
    ["They are trained only on curated prompt/response pairs", "Incorrect. That describes instruction tuning."],
    ["They are designed to run only on small devices with few parameters", "Incorrect. That describes SLMs."],
    ["They cannot process any modality other than text", "Incorrect. The syllabus says foundation models are trained on text, code, images and other modalities."],
    ["They are general-purpose models trained on vast, diverse datasets, and typically require further adaptation for specific tasks", "Correct. This matches the syllabus description of foundation LLMs."]], a: 3 },
  { lo: "1.1.4", q: "How do multimodal LLMs typically handle image input before it is processed by the transformer model?", o: [
    ["Images are converted into embeddings using vision-language models", "Correct. Tokenization is adapted per data type. Images are converted into embeddings using VLMs before transformer processing."],
    ["Images are converted into plain text descriptions by the tester", "Incorrect. The model processes images itself. No manual description is required."],
    ["Images are ignored and only the text part of the prompt is used", "Incorrect. Multimodal models actually process the image modality."],
    ["Images are stored in a relational database and queried with SQL", "Incorrect. That is not how multimodal models process images."]], a: 0 },
  { lo: "1.1.4", q: "A tester provides a screenshot of a checkout page and the related user story to a multimodal LLM. Which test task does this BEST support?", o: [
    ["Measuring the energy consumption of the checkout page", "Incorrect. The model cannot measure energy consumption from a screenshot."],
    ["Guaranteeing that the checkout page has no defects", "Incorrect. No tool can guarantee the absence of defects, and LLM output must be verified."],
    ["Identifying discrepancies between expected results described in the user story and the actual visual elements on the screenshot", "Correct. The syllabus names exactly this use: comparing visual elements with textual descriptions such as user stories or defect reports."],
    ["Fine-tuning the model on the organization's GUI style guide", "Incorrect. Providing a screenshot in a prompt is not fine-tuning."]], a: 2 },
  { lo: "1.1.4", q: "Which of the following is a typical capability of vision-language models (VLMs)?", o: [
    ["Executing automated test scripts in a browser", "Incorrect. Executing scripts requires tools or agents. That is not a VLM capability as such."],
    ["Visual question answering and analyzing the consistency between textual and visual input", "Correct. The syllabus lists image captioning, visual question answering and text-visual consistency analysis."],
    ["Reducing the number of tokens in the prompt", "Incorrect. VLMs do not exist to reduce token counts."],
    ["Encrypting screenshots containing personal data", "Incorrect. Encryption is a security measure, not a VLM capability."]], a: 1 },
  { lo: "1.2.1", q: "A tester asks an LLM to review a set of requirements and to produce questions to clarify them with stakeholders. Which LLM capability is being used?", o: [
    ["Test oracle generation", "Incorrect. Test oracle generation means generating expected results."],
    ["Test result analysis", "Incorrect. That concerns summarizing test results and classifying anomalies."],
    ["Test automation support", "Incorrect. That concerns generating and improving test scripts."],
    ["Requirements analysis and improvement", "Correct. LLMs can identify ambiguities, inconsistencies or missing information and generate meaningful questions to clarify requirements."]], a: 3 },
  { lo: "1.2.1", q: "In the syllabus, what does 'test oracle generation' as an LLM capability refer to?", o: [
    ["Generating expected results", "Correct. The syllabus defines test oracle generation as LLMs helping to generate expected results."],
    ["Generating test data with boundary values", "Incorrect. That is test data generation."],
    ["Predicting the exact date when testing will be complete", "Incorrect. That is not a capability listed in the syllabus."],
    ["Selecting which LLM to use for a task", "Incorrect. Model selection is covered in Chapter 5, not as an LLM capability."]], a: 0 },
  { lo: "1.2.1", q: "Which of the following is an example of the LLM capability 'test result analysis'?", o: [
    ["Generating Gherkin scenarios from a user story", "Incorrect. That is test case creation support."],
    ["Creating summaries of test results and classifying anomalies by severity and priority", "Correct. This is how the syllabus describes test result analysis."],
    ["Creating combinations of input values for a form", "Incorrect. That is test data generation."],
    ["Writing a test plan and keeping it up to date", "Incorrect. That is testware creation."]], a: 1 },
  { lo: "1.2.2", q: "Which statement BEST describes LLM-powered testing applications compared to AI chatbots?", o: [
    ["They are mainly intended for non-technical stakeholders who want quick answers", "Incorrect. Accessibility for non-technical stakeholders is a strength of AI chatbots."],
    ["They cannot be customized because the LLM is accessed directly by the user", "Incorrect. LLM-powered applications offer greater customization."],
    ["They integrate LLM capabilities via APIs to perform well-defined, often automated test tasks with greater customization and scalability", "Correct. This is the distinction made in the syllabus."],
    ["They do not need prompt engineering because the tool handles everything", "Incorrect. Strong prompt engineering is required whichever interaction model is used."]], a: 2 },
  { lo: "1.2.2", q: "A new tester joins the team and needs quick explanations of testing concepts and help exploring requirements. Which approach is MOST appropriate?", o: [
    ["An AI chatbot, because its conversational interface gives fast feedback and supports onboarding", "Correct. The syllabus mentions chatbots for routine tasks, exploratory testing and onboarding new testers."],
    ["A fine-tuned SLM deployed in a CI/CD pipeline", "Incorrect. That is a heavy, automation-oriented solution that does not fit interactive onboarding."],
    ["A multi-agent architecture with autonomous agents", "Incorrect. Autonomous agents target automated task execution, not interactive learning."],
    ["An LLM-powered test tool integrated via API that runs nightly", "Incorrect. Batch API integrations do not provide the conversational, immediate interaction needed here."]], a: 0 },

  // ---------------- Test 2 ----------------
  { lo: "1.1.1", q: "Which statement about deep learning is CORRECT?", o: [
    ["It requires users to manually define all features before training", "Incorrect. Manual feature selection is typical of classical ML. Deep learning learns features automatically."],
    ["It represents knowledge exclusively with logical rules", "Incorrect. That describes symbolic AI."],
    ["It never requires any human involvement", "Incorrect. The syllabus notes that human involvement may still be needed for data annotation, model tuning or result validation."],
    ["It uses neural networks to automatically learn features from large and complex datasets", "Correct. Deep learning uses neural networks that learn features automatically from data such as images, audio or text."]], a: 3 },
  { lo: "1.1.1", q: "How is generative AI related to deep learning?", o: [
    ["Generative AI uses deep learning techniques to create new content by learning patterns from training data", "Correct. The syllabus states that GenAI uses deep learning techniques to create new content (text, images, code)."],
    ["Generative AI is a form of symbolic AI that replaced deep learning", "Incorrect. GenAI builds on deep learning and is not symbolic AI."],
    ["Generative AI and deep learning are unrelated technologies", "Incorrect. GenAI is based on deep learning techniques."],
    ["Deep learning is a subset of generative AI", "Incorrect. It is the other way round: GenAI uses deep learning techniques."]], a: 0 },
  { lo: "1.1.1", q: "Which is an example of a test-related use of classical machine learning mentioned in the syllabus?", o: [
    ["Generating test scripts from natural language test cases", "Incorrect. This is a typical GenAI/LLM capability."],
    ["Defect categorization", "Correct. The syllabus mentions defect categorization and predicting software problems as classical ML uses."],
    ["Creating acceptance criteria from a GUI wireframe", "Incorrect. This needs multimodal GenAI."],
    ["Visual question answering on screenshots", "Incorrect. This is a vision-language model capability."]], a: 1 },
  { lo: "1.1.2", q: "What are small language models (SLMs)?", o: [
    ["LLMs that have been fine-tuned on prompt/response pairs", "Incorrect. That describes instruction-tuned LLMs."],
    ["Models that can only process a single token at a time", "Incorrect. That is not the definition of SLMs."],
    ["Compact models with fewer parameters than LLMs, designed to provide lightweight and focused GenAI solutions", "Correct. This is the syllabus definition."],
    ["Rule-based chatbots with predefined answers", "Incorrect. SLMs are neural language models, not rule-based chatbots."]], a: 2 },
  { lo: "1.1.2", q: "Which neural network architecture do LLMs use that excels at processing the context of long text sequences and learning how tokens relate to each other?", o: [
    ["Decision tree", "Incorrect. Decision trees are a classical ML technique."],
    ["Expert system", "Incorrect. Expert systems are symbolic AI."],
    ["Relational database", "Incorrect. A database is not a neural network architecture."],
    ["Transformer", "Correct. LLMs use the transformer model, the basis of the generative pre-trained transformer (GPT)."]], a: 3 },
  { lo: "1.1.2", q: "A tester counts tokens before sending a long requirements document to an LLM. What is the MAIN reason this is useful?", o: [
    ["To anticipate whether the input fits within the model's context window and how it affects efficiency", "Correct. Token count evaluation (HO-1.1.2) shows how input length relates to context window limits and efficiency considerations."],
    ["To guarantee that the output is deterministic", "Incorrect. Token count does not make output deterministic."],
    ["To encrypt the document", "Incorrect. Counting tokens has nothing to do with encryption."],
    ["To determine which test design technique to use", "Incorrect. Token count does not determine the test technique."]], a: 0 },
  { lo: "1.1.2", q: "Why can embeddings help an LLM to generate contextually appropriate responses?", o: [
    ["Because they store the correct answer for each question", "Incorrect. Embeddings are representations, not stored answers."],
    ["Because tokens with similar meanings or contextual roles are close together in vector space, which lets the model understand word relationships", "Correct. This proximity helps LLMs understand relationships, retain context and generate coherent responses."],
    ["Because they reduce the number of tokens to one per sentence", "Incorrect. Embeddings represent tokens. They do not compress sentences into one token."],
    ["Because they make the model deterministic", "Incorrect. Embeddings do not remove the probabilistic nature of inference."]], a: 1 },
  { lo: "1.1.2", q: "Which statement about LLM training data is consistent with the syllabus?", o: [
    ["LLMs are trained only on the tester's own project documents", "Incorrect. LLMs are pre-trained on very large general datasets. Project documents may be supplied via the prompt or RAG."],
    ["LLMs are trained on very large datasets including books, articles and websites", "Correct. The syllabus names these as examples of training data."],
    ["LLMs are trained exclusively on source code", "Incorrect. Training data is much broader than source code."],
    ["LLMs do not need training data because they use logical rules", "Incorrect. This confuses LLMs with symbolic AI."]], a: 1 },
  { lo: "1.1.3", q: "Which statement BEST describes reasoning LLMs?", o: [
    ["They are the same as foundation models but with a larger context window", "Incorrect. Reasoning models differ in their training for structured reasoning, not only in context size."],
    ["They are trained exclusively on images and video", "Incorrect. That would describe a multimodal or vision model."],
    ["They extend instruction-tuned models by emphasizing logical inference, multi-step problem-solving and chain-of-thought reasoning", "Correct. This is how the syllabus characterizes reasoning LLMs."],
    ["They cannot follow instructions given in a prompt", "Incorrect. They build on instruction-tuned models, which follow instructions."]], a: 2 },
  { lo: "1.1.3", q: "In GenAI applications for software testing, how should a team decide between an instruction-tuned and a reasoning LLM?", o: [
    ["Always use a reasoning LLM because it is more accurate for every task", "Incorrect. Reasoning models are better for high-cognitive-load tasks, but not automatically the best choice for every task."],
    ["Always use an instruction-tuned LLM because reasoning LLMs cannot be used in testing", "Incorrect. Both types are used in testing."],
    ["Choose the model with the most recent release date", "Incorrect. Release date is not the selection criterion given in the syllabus."],
    ["Based on the complexity and reasoning demands of the specific test task", "Correct. The syllabus says the selection depends on the complexity and reasoning demands of the task."]], a: 3 },
  { lo: "1.1.3", q: "Instruction-tuned LLMs are sometimes referred to as:", o: [
    ["Non-reasoning models", "Correct. The syllabus mentions that instruction-tuned models are sometimes called non-reasoning LLMs."],
    ["Foundation models", "Incorrect. Instruction-tuned models are derived from foundation models but are not the same."],
    ["Symbolic models", "Incorrect. Symbolic AI is rule-based, not an LLM type."],
    ["Vision-language models", "Incorrect. VLMs are a subset of multimodal models."]], a: 0 },
  { lo: "1.1.4", q: "Which statement about multimodal LLMs is CORRECT?", o: [
    ["They can only process text, but in several languages", "Incorrect. Multimodal means multiple data types, not multiple languages."],
    ["They extend the transformer model to process multiple data modalities such as text, images, sound and video", "Correct. This is the syllabus definition."],
    ["They replace tokenization with manual feature selection", "Incorrect. Tokenization is adapted per modality, not replaced by manual features."],
    ["They are a subset of vision-language models", "Incorrect. It is the reverse: VLMs are a subset of multimodal LLMs."]], a: 1 },
  { lo: "1.1.4", q: "How can LLMs augmented with vision-language models increase test coverage?", o: [
    ["By executing every possible test case automatically", "Incorrect. Generating test cases does not mean exhaustive execution."],
    ["By removing the need for user stories", "Incorrect. Textual input such as user stories remains valuable alongside images."],
    ["By generating rich, realistic test cases that incorporate both textual data and visual cues", "Correct. The syllabus states that this capability increases overall coverage."],
    ["By lowering the temperature to zero", "Incorrect. Temperature affects variability, not coverage from multimodal input."]], a: 2 },
  { lo: "1.1.4", q: "A tester gives an LLM a GUI wireframe image and a user story and asks it to derive acceptance criteria. What kind of prompting is this?", o: [
    ["Multimodal prompting, using both textual and image input", "Correct. Combining text and images in a prompt is multimodal prompting (see HO-1.1.4 and HO-2.2.1a)."],
    ["Zero-shot prompting without input data", "Incorrect. Input data (wireframe and user story) is provided."],
    ["Retrieval-augmented generation", "Incorrect. RAG retrieves chunks from a vector database. Here the inputs are given directly."],
    ["Fine-tuning", "Incorrect. Fine-tuning further trains a model on a dataset. It is not a prompt."]], a: 0 },
  { lo: "1.2.1", q: "A tester asks an LLM to propose a dataset of customer records with boundary values for age and income fields. Which capability is this?", o: [
    ["Test oracle generation", "Incorrect. Test oracles are expected results."],
    ["Testware creation", "Incorrect. Testware creation in the syllabus refers to documents such as test plans and reports."],
    ["Requirements analysis and improvement", "Incorrect. No requirements are being analyzed."],
    ["Test data generation", "Correct. LLMs can generate datasets, set boundary values and create different combinations of test data."]], a: 3 },
  { lo: "1.2.1", q: "Which of the following is an example of 'test automation support' by an LLM?", o: [
    ["Generating test scripts from a test case description and suggesting improvements to existing scripts", "Correct. The syllabus describes test automation support as generating scripts from test case descriptions and improving existing scripts."],
    ["Classifying anomalies by severity", "Incorrect. That is test result analysis."],
    ["Generating questions to clarify a requirement", "Incorrect. That is requirements analysis and improvement."],
    ["Creating the test completion report", "Incorrect. That is testware creation."]], a: 0 },
  { lo: "1.2.1", q: "Which statement about LLM capabilities in software testing is MOST accurate?", o: [
    ["They are limited to generating unit test code", "Incorrect. The capabilities cover requirements, test cases, oracles, data, automation, results and testware."],
    ["They can support many test activities across the whole test process", "Correct. The syllabus concludes that LLM capabilities can impact many aspects of testing throughout the test process."],
    ["They can only be used after test execution", "Incorrect. They also support early activities such as requirements analysis."],
    ["They replace the need for a test basis", "Incorrect. LLMs interpret the test basis. They do not replace it."]], a: 1 },
  { lo: "1.2.2", q: "Which technique, mentioned for AI chatbots, allows testers to iteratively refine outputs?", o: [
    ["Data poisoning", "Incorrect. Data poisoning is an attack vector."],
    ["Fine-tuning", "Incorrect. Fine-tuning is model training, not interactive refinement in a chat."],
    ["Prompt chaining", "Correct. The syllabus says that through techniques such as prompt chaining, testers can iteratively refine outputs."],
    ["Pseudonymization", "Incorrect. This is a data privacy technique."]], a: 2 },
  { lo: "1.2.2", q: "Which statement about AI chatbots and LLM-powered testing applications is CORRECT?", o: [
    ["AI chatbots are always more accurate than LLM-powered applications", "Incorrect. The syllabus makes no such claim. Accuracy depends on prompts, models and verification."],
    ["LLM-powered applications cannot use AI agents", "Incorrect. More advanced implementations can create AI agents for specific testing roles."],
    ["Only AI chatbots require prompt engineering", "Incorrect. Prompt engineering is needed for both."],
    ["Regardless of the interaction model, successful use of GenAI in testing requires strong prompt engineering", "Correct. The syllabus emphasizes this for both chatbots and integrated applications."]], a: 3 },
  { lo: "1.2.2", q: "A tool vendor wants to embed GenAI into its existing test management framework to automatically generate test cases for thousands of requirements. Which interaction model fits BEST?", o: [
    ["An LLM-powered testing application integrated via APIs", "Correct. API integration supports well-defined, automated and scalable tasks inside existing frameworks."],
    ["A public AI chatbot used manually by each tester", "Incorrect. Manual chat interaction does not scale to thousands of requirements inside a tool."],
    ["A symbolic AI rule engine", "Incorrect. This is not a GenAI interaction model."],
    ["A vision-language model without text input", "Incorrect. Requirements are text, and this is not an interaction model."]], a: 0 },

  // ---------------- Test 3 ----------------
  { lo: "1.1.1", q: "Match the description to the type of AI: 'A data-driven approach that requires data preparation, feature selection and model training'.", o: [
    ["Generative AI", "Incorrect. GenAI uses pre-trained models to create content. It is not characterized by manual feature selection."],
    ["Symbolic AI", "Incorrect. Symbolic AI is rule-based."],
    ["Classical machine learning", "Correct. This is the syllabus definition of classical ML."],
    ["Deep learning", "Incorrect. Deep learning learns features automatically, without manual feature definition."]], a: 2 },
  { lo: "1.1.1", q: "Which statement about the different types of AI is CORRECT?", o: [
    ["Symbolic AI learns patterns automatically from large image datasets", "Incorrect. Symbolic AI uses symbols and logical rules."],
    ["Generative AI never requires deep learning", "Incorrect. GenAI uses deep learning techniques."],
    ["Classical machine learning creates new text, images and code", "Incorrect. Creating new content is characteristic of GenAI."],
    ["Each type has different strengths and limitations, and GenAI can be applied to test tasks without an additional training phase", "Correct. The syllabus summarizes that the AI field evolved in several directions with different strengths and limitations, and highlights the no-extra-training advantage of GenAI."]], a: 3 },
  { lo: "1.1.2", q: "Which pair of concepts converts language into a numerical form that an LLM can process?", o: [
    ["Temperature and random seed", "Incorrect. These are inference settings that affect variability."],
    ["Tokenization and embeddings", "Correct. The syllabus states that tokenization and embeddings convert language into a numerical form."],
    ["Prompt chaining and few-shot prompting", "Incorrect. These are prompting techniques."],
    ["Front-end and back-end", "Incorrect. These are architectural components of test infrastructure."]], a: 1 },
  { lo: "1.1.2", q: "An LLM generates a test case whose expected result sounds convincing but contradicts the specification. Which concept from the syllabus BEST explains why this can happen?", o: [
    ["The transformer model generates statistically plausible text, and plausible is not necessarily correct", "Correct. The output is based on statistical patterns from training data and the prompt, not on verified truth."],
    ["The tokenizer removed the expected result", "Incorrect. Tokenization does not remove content in this way."],
    ["The embedding vector was encrypted", "Incorrect. Embeddings are not encrypted as part of inference."],
    ["The model performed symbolic reasoning on the specification", "Incorrect. LLMs do not apply explicit symbolic rules."]], a: 0 },
  { lo: "1.1.2", q: "During a hands-on exercise, a tester tokenizes the sentence 'Login failed: invalid credentials!'. Which observation is MOST likely?", o: [
    ["The sentence is always represented as exactly one token", "Incorrect. Sentences are typically split into several tokens."],
    ["Each letter is always a separate token", "Incorrect. Tokens can be characters, but are often sub-words or words."],
    ["Words, sub-words and punctuation may be represented as separate tokens", "Correct. Tokens can range from characters to sub-words or words, and punctuation is typically tokenized as well."],
    ["Punctuation is always removed before tokenization", "Incorrect. Punctuation is generally represented in tokens. The exercise asks testers to examine how punctuation is represented."]], a: 2 },
  { lo: "1.1.2", q: "What is a consequence of increasing the number of tokens in the context window?", o: [
    ["Higher computational complexity and processing time", "Correct. The syllabus states that more tokens in the context window increase computational complexity and processing time."],
    ["The model becomes fully deterministic", "Incorrect. Context size does not remove non-determinism."],
    ["The model no longer needs embeddings", "Incorrect. Embeddings are always used."],
    ["Lower energy consumption", "Incorrect. More computation generally means more energy, not less."]], a: 0 },
  { lo: "1.1.3", q: "A team uses a foundation model directly for generating test cases in their company-specific format and is disappointed by the results. Based on the syllabus, what is the MOST likely explanation?", o: [
    ["Foundation models cannot generate text", "Incorrect. Foundation models can generate text."],
    ["Foundation models are general-purpose and typically require further adaptation to meet specific task requirements", "Correct. The syllabus notes that foundation models typically need further adaptation, for example instruction tuning or fine-tuning."],
    ["Foundation models only accept image input", "Incorrect. They are trained on many modalities, including text."],
    ["Foundation models are reasoning models that ignore output formats", "Incorrect. Foundation models are not reasoning models."]], a: 1 },
  { lo: "1.1.3", q: "Put the LLM categories in the order of progressively specialized training described in the syllabus.", o: [
    ["Reasoning → instruction-tuned → foundation", "Incorrect. This is the reverse order."],
    ["Instruction-tuned → foundation → reasoning", "Incorrect. Instruction-tuned models are derived from foundation models."],
    ["Foundation → reasoning → instruction-tuned", "Incorrect. Reasoning models extend instruction-tuned models."],
    ["Foundation → instruction-tuned → reasoning", "Correct. Instruction-tuned models are derived from foundation models, and reasoning models extend instruction-tuned models."]], a: 3 },
  { lo: "1.1.3", q: "Which characteristic is optimized during the instruction-tuning process?", o: [
    ["Image captioning accuracy", "Incorrect. That relates to vision-language models."],
    ["Task adherence, instruction following and response coherence", "Correct. The syllabus lists these as optimization goals of instruction tuning."],
    ["Reducing the size of the context window", "Incorrect. Instruction tuning does not aim to shrink the context window."],
    ["Encryption of user prompts", "Incorrect. Encryption is unrelated to instruction tuning."]], a: 1 },
  { lo: "1.1.3", q: "Which test task would MOST benefit from a reasoning LLM rather than an instruction-tuned LLM?", o: [
    ["Reformatting a list of test case titles into a table", "Incorrect. This is a simple formatting task that an instruction-tuned model handles well."],
    ["Translating a defect report into another language", "Incorrect. This is a standard language task without heavy multi-step reasoning."],
    ["Prioritizing test cases considering multiple risks and dependencies between them", "Correct. Multi-criteria reasoning with dependencies is a high-cognitive-load task suited to reasoning models."],
    ["Summarizing a short meeting note", "Incorrect. This is a simple summarization task."]], a: 2 },
  { lo: "1.1.4", q: "What are vision-language models?", o: [
    ["A subset of multimodal LLMs that specifically integrate visual and textual information", "Correct. This is the syllabus definition."],
    ["Models that convert speech into text only", "Incorrect. That is speech recognition, not the definition of VLMs."],
    ["Rule-based systems for GUI automation", "Incorrect. VLMs are neural models, not rule-based systems."],
    ["Small language models without visual capabilities", "Incorrect. VLMs by definition include visual capabilities."]], a: 0 },
  { lo: "1.1.4", q: "Which of the following is a realistic use of a multimodal LLM in software testing?", o: [
    ["Replacing all GUI test automation tools", "Incorrect. The syllabus describes supporting tasks, not replacing all tools."],
    ["Generating cryptographic keys for test environments", "Incorrect. This is not a multimodal LLM test use."],
    ["Computing exact code coverage from binaries", "Incorrect. Coverage measurement needs instrumentation tools."],
    ["Comparing a screenshot with a defect report to check whether the reported visual issue is present", "Correct. Analyzing screenshots alongside textual descriptions such as defect reports is a key multimodal use."]], a: 3 },
  { lo: "1.1.4", q: "In the hands-on exercise with a multimodal LLM (HO-1.1.4), what are the two main steps?", o: [
    ["Fine-tune the model, then deploy it", "Incorrect. The exercise does not involve fine-tuning."],
    ["Review the inputs (prompt, text and image), then execute the prompt and verify the result", "Correct. The exercise is to review the inputs and then execute and verify the LLM response."],
    ["Tokenize the image manually, then compute embeddings by hand", "Incorrect. These steps are done by the model."],
    ["Write a system prompt, then disable the image input", "Incorrect. The exercise requires both text and image input."]], a: 1 },
  { lo: "1.2.1", q: "Which of the following is an example of 'testware creation' as an LLM capability?", o: [
    ["Generating boundary values for an input field", "Incorrect. That is test data generation."],
    ["Generating expected results for test cases", "Incorrect. That is test oracle generation."],
    ["Creating test plans, test reports and defect reports and keeping them updated as the project evolves", "Correct. This is how the syllabus describes testware creation."],
    ["Converting a test case into a Selenium script", "Incorrect. That is test automation support."]], a: 2 },
  { lo: "1.2.1", q: "Which TWO of the following are LLM capabilities for test tasks listed in the syllabus? (Select TWO)", o: [
    ["Test case creation support", "Correct. LLMs can help generate test cases and suggest test objectives."],
    ["Guaranteed defect-free software releases", "Incorrect. No tool can guarantee defect-free software."],
    ["Hardware performance benchmarking of servers", "Incorrect. This is not listed as an LLM test capability."],
    ["Test result analysis", "Correct. LLMs can create summaries and classify anomalies by severity and priority."],
    ["Automatic legal approval of test plans", "Incorrect. Legal approval is a human and organizational responsibility."]], a: [0, 3] },
  { lo: "1.2.1", q: "A tester provides a user story and asks the LLM to propose test objectives and test cases. Which capability is used?", o: [
    ["Test case creation support", "Correct. LLMs can help generate test cases and suggest test objectives based on the test basis."],
    ["Test result analysis", "Incorrect. No results are being analyzed."],
    ["Test oracle generation only", "Incorrect. The request covers test objectives and test cases, not only expected results."],
    ["Testware creation (test plans)", "Incorrect. Test plans are not requested."]], a: 0 },
  { lo: "1.2.1", q: "Which kinds of input can LLMs interpret according to the syllabus, making them useful throughout the test process?", o: [
    ["Only source code", "Incorrect. The list is much broader."],
    ["Only natural-language requirements", "Incorrect. Screenshots, code, test cases and defect reports are also mentioned."],
    ["Requirements, specifications, screenshots, code, test cases and defect reports", "Correct. The syllabus lists these as inputs LLMs can interpret."],
    ["Only structured data from relational databases", "Incorrect. LLMs mainly process natural language, code and images."]], a: 2 },
  { lo: "1.2.2", q: "Which is a benefit of AI chatbots highlighted by the syllabus?", o: [
    ["They are the only way to build AI agents", "Incorrect. Agents are built in LLM-powered applications."],
    ["Their intuitive interface makes them accessible even to non-technical stakeholders, which encourages wider adoption", "Correct. The syllabus highlights this accessibility benefit."],
    ["They eliminate data privacy risks", "Incorrect. Chatbots still carry data privacy risks (Chapter 3)."],
    ["They always run inside the organization's infrastructure", "Incorrect. Chatbots can be third-party services."]], a: 1 },
  { lo: "1.2.2", q: "In more advanced implementations of LLM-powered testing applications, what can organizations create?", o: [
    ["Symbolic rule engines that replace LLMs", "Incorrect. This is not what the syllabus describes."],
    ["New programming languages for testers", "Incorrect. This is not mentioned."],
    ["Physical test labs", "Incorrect. This is not related to LLM-powered applications."],
    ["AI agents specifically designed to perform certain testing roles", "Correct. The syllabus mentions AI agents designed for certain testing roles (see Chapter 4)."]], a: 3 },
  { lo: "1.2.2", q: "Which situation is BEST suited to an AI chatbot rather than an LLM-powered testing application?", o: [
    ["A tester dynamically exploring a new requirement and brainstorming potential test cases", "Correct. Chatbots suit scenarios that need fast feedback, clarification and dynamic exploration of requirements and test cases."],
    ["Nightly automated generation of test data for every build in CI/CD", "Incorrect. Automated, repetitive pipeline tasks fit API-integrated applications."],
    ["Embedding defect analysis in a vendor's commercial test tool", "Incorrect. That is an integration via APIs."],
    ["Large-scale synthesis of test data for 200 microservices", "Incorrect. Scalability and automation favor LLM-powered applications."]], a: 0 }
];
