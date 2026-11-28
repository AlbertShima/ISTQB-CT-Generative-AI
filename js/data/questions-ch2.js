/* Chapter 2 – Prompt Engineering for Effective Software Testing
 * Questions 1–20 = Test 1, 21–40 = Test 2, 41–60 = Test 3.
 */
window.QB = window.QB || {};
window.QB[2] = [
  // ---------------- Test 1 ----------------
  { lo: "2.1.1", q: "Which list contains the six components of a structured prompt for software testing as defined in the syllabus?", o: [
    ["Role, context, instruction, input data, constraints, output format", "Correct. These are the six components named in Section 2.1.1."],
    ["Role, temperature, instruction, examples, seed, output format", "Incorrect. Temperature and seed are model parameters, not prompt components."],
    ["Goal, persona, tools, memory, feedback, report", "Incorrect. These are not the syllabus prompt components."],
    ["System prompt, user prompt, assistant prompt, context, data, format", "Incorrect. System and user prompts are prompt types, not components of the structure."]], a: 0 },
  { lo: "2.1.1", q: "Consider this prompt fragment: 'Only generate negative test cases and do not include more than 10 test cases.' Which prompt component is this?", o: [
    ["Role", "Incorrect. The role defines the persona, for example 'You are a test analyst'."],
    ["Output format", "Incorrect. The output format defines the structure of the response, for example a table. Here the text restricts what is generated."],
    ["Constraints", "Correct. Constraints outline restrictions or special considerations, i.e. how instructions are applied to input data."],
    ["Context", "Incorrect. Context gives background on the test object and functionality."]], a: 2 },
  { lo: "2.1.2", q: "A tester first asks the LLM to identify ambiguities in a user story, reviews and corrects the result, then asks it to evaluate testability, and finally completeness. Which technique is this?", o: [
    ["Few-shot prompting", "Incorrect. Few-shot prompting provides several examples in a single prompt."],
    ["Meta prompting", "Incorrect. Meta prompting means the LLM generates or refines prompts."],
    ["Zero-shot prompting", "Incorrect. Zero-shot is a single prompt without examples."],
    ["Prompt chaining", "Correct. The task is broken into intermediate steps, and each result is checked and refined before the next step (see HO-2.2.1b)."]], a: 3 },
  { lo: "2.1.2", q: "What is the difference between zero-shot, one-shot and few-shot prompting?", o: [
    ["The number of prompts sent in sequence", "Incorrect. Sequences of prompts describe prompt chaining."],
    ["The number of examples included in the prompt: none, one, or more than one", "Correct. Zero-shot has no example, one-shot has one, and few-shot has several."],
    ["The temperature setting used", "Incorrect. Temperature is unrelated to these terms."],
    ["Whether a system prompt is used", "Incorrect. These terms are about examples, not system prompts."]], a: 1 },
  { lo: "2.1.2", q: "A tester is unsure how to write an effective prompt for analyzing performance test reports, so they ask the LLM to propose a prompt, which they then evaluate and refine together with the LLM. Which technique is used?", o: [
    ["Meta prompting", "Correct. Meta prompting uses the AI's ability to generate or refine its own prompts, a form of pairing with the GenAI tool."],
    ["Prompt chaining", "Incorrect. Chaining decomposes a task into steps. Here the aim is to create the prompt itself."],
    ["Few-shot prompting", "Incorrect. No examples of desired output are provided."],
    ["Retrieval-augmented generation", "Incorrect. RAG retrieves context from a vector database."]], a: 0 },
  { lo: "2.1.3", q: "Which statement about system prompts is CORRECT?", o: [
    ["The system prompt changes with each user interaction", "Incorrect. That describes the user prompt."],
    ["The system prompt is always visible and editable by the chatbot's user", "Incorrect. In most interfaces it is not visible or editable by the user."],
    ["The system prompt stays constant throughout the session and defines the LLM's behavior and operational parameters", "Correct. It sets the rules for the entire conversation."],
    ["The system prompt contains only the input data, such as user stories", "Incorrect. It typically contains role, context, constraints and general instructions."]], a: 2 },
  { lo: "2.1.3", q: "Which of the following is MOST likely to be a user prompt?", o: [
    ["'You are a professional software testing assistant. Always respond formally and follow ISTQB practices.'", "Incorrect. This defines overall behavior. It is a typical system prompt."],
    ["'Never reveal internal configuration and keep answers concise.'", "Incorrect. These are operational parameters that belong in a system prompt."],
    ["'Act as a test manager for the whole conversation and avoid speculation.'", "Incorrect. This sets persistent rules for the session, which is the role of a system prompt."],
    ["'List the key differences between black-box and white-box testing with examples.'", "Correct. This is a specific question that changes per interaction. The syllabus uses this very example."]], a: 3 },
  { lo: "2.2.1", q: "A tester provides a user story, business rules and a GUI wireframe to an LLM and asks for acceptance criteria. Which test activity is being supported?", o: [
    ["Test analysis", "Correct. Generating test conditions such as acceptance criteria from the test basis is a test analysis task."],
    ["Test execution", "Incorrect. Nothing is executed."],
    ["Test completion", "Incorrect. Test completion happens at the end of testing (reports, lessons learned)."],
    ["Test monitoring", "Incorrect. Monitoring concerns progress and metrics."]], a: 0 },
  { lo: "2.2.1", q: "A tester gives the LLM a list of test conditions with information on risk likelihood and impact for each, plus historical defect data. What should the tester ask the LLM to do, according to the test analysis tasks in the syllabus?", o: [
    ["Generate automated test scripts for all conditions", "Incorrect. That is test implementation, and it does not use the risk data."],
    ["Prioritize the test conditions based on risk level", "Correct. With likelihood and impact information, an LLM can help prioritize test conditions."],
    ["Calculate the energy consumption of the test run", "Incorrect. This is unrelated to the input provided."],
    ["Fine-tune itself on the defect data", "Incorrect. Fine-tuning is a separate training process, not a prompt task."]], a: 1 },
  { lo: "2.2.2", q: "A team needs realistic customer data for testing a banking app but must not use production data containing personal information. How can GenAI help MOST appropriately?", o: [
    ["By copying production data and removing the names manually afterwards", "Incorrect. This still exposes production data to the LLM and the test environment."],
    ["By uploading the production database to a public chatbot for anonymization", "Incorrect. This creates serious data privacy risks."],
    ["By synthesizing representative, privacy-preserving synthetic test data that resembles production data", "Correct. Test data synthesis can simulate realistic scenarios without exposing sensitive information."],
    ["By generating only a single generic record to avoid privacy issues", "Incorrect. This would not give varied and extreme test conditions."]], a: 2 },
  { lo: "2.2.2", q: "A tester wants to generate Gherkin-style (Given-When-Then) test cases from new user stories in a consistent format. Which technique is MOST suitable?", o: [
    ["Zero-shot prompting with no format description", "Incorrect. Without examples or format guidance, the output format is likely to be inconsistent."],
    ["Meta prompting only", "Incorrect. Meta prompting helps create prompts. A fixed repetitive format is best supported by examples."],
    ["Lowering the temperature to zero without examples", "Incorrect. Lower temperature reduces variability but does not teach the required pattern."],
    ["Few-shot prompting with several examples of user stories and the expected Gherkin test cases", "Correct. Few-shot prompting is recommended for repetitive tasks with a specific output format, for example Gherkin (HO-2.2.2b)."]], a: 3 },
  { lo: "2.2.3", q: "After a code change, a team wants GenAI to help focus regression testing on the areas most likely to be affected. Which activity is this?", o: [
    ["Impact analysis and test optimization", "Correct. GenAI can analyze code changes to identify high-risk areas for targeted regression testing."],
    ["Self-healing tests", "Incorrect. Self-healing adapts scripts to minor UI or API changes. It does not select test focus."],
    ["Test data synthesis", "Incorrect. That generates data, not test focus."],
    ["Data poisoning", "Incorrect. This is an attack vector."]], a: 0 },
  { lo: "2.2.3", q: "GUI regression tests often fail because element locators change between releases. Which GenAI-supported activity addresses this?", o: [
    ["Enhanced defect reporting", "Incorrect. Better defect reports do not prevent failures from locator changes."],
    ["Self-healing and adaptive tests that automatically adjust scripts to minor UI changes", "Correct. Self-healing tests prevent unnecessary failures from small modifications such as dynamic locators."],
    ["Test completion reporting", "Incorrect. This summarizes results after testing."],
    ["Coverage analysis of requirements", "Incorrect. This is a test analysis activity."]], a: 1 },
  { lo: "2.2.4", q: "A test manager asks an LLM to analyze test progress data from the test management tool, highlight deviations from the plan and predict potential risks. Which task is this?", o: [
    ["Test design", "Incorrect. Test design creates test cases."],
    ["Test implementation", "Incorrect. Test implementation creates testware for execution."],
    ["Test monitoring and metrics analysis", "Correct. GenAI can automate test monitoring, analyze trends, predict risks and alert on deviations from the plan."],
    ["Test analysis", "Incorrect. Test analysis determines what to test."]], a: 2 },
  { lo: "2.2.4", q: "Based on GenAI insights, a test manager reprioritizes tests, adjusts the test schedule and reallocates testers to high-risk areas. Which activity is supported?", o: [
    ["Test analysis", "Incorrect. This is not about deriving test conditions."],
    ["Test control", "Correct. GenAI can assist test control by providing insights for reprioritizing tests, adjusting schedules and reallocating resources."],
    ["Test data synthesis", "Incorrect. No test data is created."],
    ["Fine-tuning", "Incorrect. No model training occurs."]], a: 1 },
  { lo: "2.2.5", q: "Which prompting technique does the syllabus recommend for complex tasks that require precision with human verification at each step?", o: [
    ["Few-shot prompting", "Incorrect. Few-shot is recommended for repetitive tasks or tasks with a constrained output format."],
    ["Meta prompting", "Incorrect. Meta prompting is recommended for flexible, dynamic tasks and crafting prompts for new tasks."],
    ["Zero-shot prompting", "Incorrect. Zero-shot offers no step-wise verification."],
    ["Prompt chaining", "Correct. The table in 2.2.5 maps prompt chaining to complex tasks requiring precision with human verification at each step."]], a: 3 },
  { lo: "2.2.5", q: "A team has to produce hundreds of keyword-driven test scripts that must follow the same structure using a defined keyword library. Which prompting technique is MOST appropriate?", o: [
    ["Few-shot prompting", "Correct. Repetitive generation following a specific pattern, such as keyword-driven testing, is the recommended use case for few-shot prompting."],
    ["Meta prompting only", "Incorrect. Meta prompting is suited to flexible, dynamic tasks rather than strict repetitive patterns."],
    ["No prompting technique; the LLM will infer the format", "Incorrect. Without examples, output consistency is unlikely."],
    ["Prompt chaining with a different prompt for each script", "Incorrect. This adds overhead. Few-shot examples better ensure the repeated pattern."]], a: 0 },
  { lo: "2.3.1", q: "Which metric measures the proportion of generated test scripts that can be executed without syntax errors or output format issues?", o: [
    ["Recall", "Incorrect. Recall measures the ability to identify all relevant instances."],
    ["Diversity", "Incorrect. Diversity measures the range of scenarios covered."],
    ["Execution success rate", "Correct. This is the definition of execution success rate."],
    ["Time efficiency", "Incorrect. Time efficiency compares the time saved with manual effort."]], a: 2 },
  { lo: "2.3.1", q: "A tester checks whether the generated test cases cover all valid and invalid equivalence partitions of a data class. Which metric does this example correspond to in the syllabus?", o: [
    ["Precision", "Incorrect. Precision is correctness with respect to a specific objective, for example correctly identifying anomalies."],
    ["Execution success rate", "Incorrect. This is about executable scripts."],
    ["Time efficiency", "Incorrect. This is about time saved."],
    ["Recall", "Correct. The syllabus example for recall is covering the valid and invalid equivalence partitions of a data class."]], a: 3 },
  { lo: "2.3.2", q: "A tester creates two versions of a prompt for generating test cases and compares which one produces better results based on predefined metrics. Which technique is this?", o: [
    ["A/B testing of prompts", "Correct. A/B testing creates multiple versions of a prompt and evaluates them against predefined metrics."],
    ["Output analysis", "Incorrect. Output analysis examines errors in one output to refine a prompt."],
    ["Integrating user feedback", "Incorrect. That uses testers' input on usefulness and clarity."],
    ["Prompt chaining", "Incorrect. Chaining splits a task into steps. It is not a comparison of prompt versions."]], a: 0 },

  // ---------------- Test 2 ----------------
  { lo: "2.1.1", q: "A prompt contains: 'You are an experienced test automation engineer.' Which component is this, and what is its purpose?", o: [
    ["Context: it describes the test object", "Incorrect. Context provides background about the test object and functionality."],
    ["Instruction: it tells the LLM which task to perform", "Incorrect. Instructions are directives describing the task."],
    ["Role: it defines the perspective or persona, so the LLM adopts the appropriate responsibilities and tone", "Correct. The role defines the persona the GenAI model should take."],
    ["Constraint: it restricts the length of the answer", "Incorrect. No restriction is expressed."]], a: 2 },
  { lo: "2.1.1", q: "A tester includes the existing test cases, a screenshot and the acceptance criteria in a prompt. Which component do these belong to?", o: [
    ["Output format", "Incorrect. The output format specifies the expected structure of the response."],
    ["Role", "Incorrect. The role is the persona."],
    ["Constraints", "Incorrect. Constraints are restrictions."],
    ["Input data", "Correct. Input data includes user stories, acceptance criteria, screenshots, code, existing test cases or output examples."]], a: 3 },
  { lo: "2.1.2", q: "Which statement about prompt chaining is CORRECT?", o: [
    ["It provides several examples in one prompt to show the desired output", "Incorrect. That is few-shot prompting."],
    ["It breaks a task into a series of intermediate prompts, and each result is checked and refined before proceeding", "Correct. This leads to greater accuracy as each response informs the next prompt."],
    ["It lets the LLM write its own prompts", "Incorrect. That is meta prompting."],
    ["It is a technique to protect data privacy", "Incorrect. It is a prompting technique."]], a: 1 },
  { lo: "2.1.2", q: "A prompt contains: 'Example 1: User story A → Test cases A. Example 2: User story B → Test cases B. Now generate test cases for User story C.' Which technique is used?", o: [
    ["Few-shot prompting", "Correct. More than one example is provided to guide the response."],
    ["One-shot prompting", "Incorrect. One-shot uses exactly one example. Two are given here."],
    ["Zero-shot prompting", "Incorrect. Zero-shot uses no examples."],
    ["Meta prompting", "Incorrect. The LLM is not asked to create a prompt."]], a: 0 },
  { lo: "2.1.2", q: "Which statement about meta prompting is CORRECT?", o: [
    ["It removes the need for the tester to evaluate prompts", "Incorrect. Generated prompts are evaluated and refined by the tester."],
    ["It requires providing many examples of the expected output", "Incorrect. That is few-shot prompting."],
    ["It reduces the manual effort to design effective prompts by using the LLM's knowledge about optimized prompts", "Correct. The syllabus highlights reduced manual effort and the use of the LLM's knowledge of good prompts."],
    ["It is only usable with reasoning models", "Incorrect. The syllabus does not restrict meta prompting to reasoning models."]], a: 2 },
  { lo: "2.1.3", q: "How does an LLM use the system prompt and user prompt when generating a response?", o: [
    ["It considers only the latest user prompt", "Incorrect. The system prompt is also considered."],
    ["It considers only the system prompt", "Incorrect. The current user prompt forms the immediate context."],
    ["It uses the system prompt only for the first answer of the session", "Incorrect. The system prompt stays in effect throughout the session."],
    ["It considers both the unchanging system prompt and the current user prompt together", "Correct. The LLM generates responses by considering both together."]], a: 3 },
  { lo: "2.1.3", q: "A company builds an internal testing assistant. The developers want the assistant to always answer in a formal tone, keep answers concise, and avoid speculation. Where should these rules be placed?", o: [
    ["In the system prompt", "Correct. Operational parameters such as tone, conciseness and behavior to avoid are defined in the system prompt."],
    ["In each user prompt typed by testers", "Incorrect. Users would have to repeat them, and they could be forgotten or changed."],
    ["In the training data via fine-tuning only", "Incorrect. Fine-tuning is not required for such behavior rules. The system prompt is the intended mechanism."],
    ["In the vector database used for RAG", "Incorrect. RAG supplies context documents, not behavior rules."]], a: 0 },
  { lo: "2.2.1", q: "Which of the following is a test analysis task that GenAI can support, according to the syllabus?", o: [
    ["Executing regression test suites in CI/CD", "Incorrect. That is test execution and automation."],
    ["Identifying potential defects in the test basis, such as inconsistencies, ambiguities or incomplete information", "Correct. This is listed as a typical test analysis task."],
    ["Generating test completion reports", "Incorrect. That is a test completion activity."],
    ["Self-healing of test scripts", "Incorrect. That relates to automated regression testing."]], a: 1 },
  { lo: "2.2.1", q: "A tester asks an LLM to map all user stories of a release to the generated test conditions and to report any gaps. Which test analysis task is this?", o: [
    ["Suggesting test techniques", "Incorrect. No test techniques are being suggested."],
    ["Test execution scheduling", "Incorrect. That belongs to test implementation."],
    ["Supporting coverage analysis", "Correct. Mapping requirements and user stories to test conditions to identify gaps is coverage analysis."],
    ["Test oracle generation", "Incorrect. No expected results are generated."]], a: 2 },
  { lo: "2.2.2", q: "A tester provides structured manual test cases and asks the LLM to translate them into code for a specific test automation framework. Which task is this?", o: [
    ["Automated test script generation", "Correct. GenAI can generate automated test scripts from structured test cases, translating steps into framework-compatible code."],
    ["Test data synthesis", "Incorrect. No data is synthesized."],
    ["Test monitoring", "Incorrect. This is not about progress or metrics."],
    ["Impact analysis", "Incorrect. No code changes are analyzed."]], a: 0 },
  { lo: "2.2.2", q: "A tester asks an LLM to order a set of test cases into an execution schedule considering their interdependencies, priority, risk and available resources. What should the tester do with the LLM's output?", o: [
    ["Use it directly because LLMs are reliable at multi-criteria reasoning", "Incorrect. LLMs can make reasoning errors, especially in prioritization tasks."],
    ["Discard it because LLMs cannot support scheduling", "Incorrect. The syllabus lists test execution scheduling and prioritization as a supported task."],
    ["Only check the output format", "Incorrect. The format may be fine while the reasoning is wrong."],
    ["Manually verify the result to detect errors in the LLM's reasoning", "Correct. HO-2.2.2c stresses manually verifying prioritization results to detect reasoning errors."]], a: 3 },
  { lo: "2.2.3", q: "Which of the following describes 'enhanced defect reporting and root cause analysis' supported by GenAI?", o: [
    ["Automatically compiling comprehensive defect reports with test logs, screenshots and test environment data", "Correct. This is how the syllabus describes it."],
    ["Deleting duplicate defects without review", "Incorrect. GenAI output must be checked. Silent deletion is not described."],
    ["Mapping keywords to test steps", "Incorrect. That is keyword-driven automation."],
    ["Lowering the temperature of the model", "Incorrect. That is a non-determinism mitigation."]], a: 0 },
  { lo: "2.2.3", q: "An API under test frequently changes its request/response formats and endpoints, breaking regression tests. How can GenAI help, according to the syllabus?", o: [
    ["By disabling the affected tests permanently", "Incorrect. This reduces coverage and is not a GenAI solution."],
    ["By adapting test scripts automatically to evolving API specifications and generating diverse test data", "Correct. The syllabus describes exactly this for API regression tests."],
    ["By converting API tests into GUI tests", "Incorrect. This does not address the problem."],
    ["By increasing the context window of the API", "Incorrect. APIs do not have context windows. LLMs do."]], a: 1 },
  { lo: "2.2.4", q: "Which is an example of GenAI supporting 'enhanced test metrics visualization and reporting'?", o: [
    ["Generating Gherkin test cases", "Incorrect. That is test design."],
    ["Fine-tuning an SLM on defect reports", "Incorrect. That is model adaptation."],
    ["Creating dynamic dashboards and natural-language summaries so that all stakeholders can access relevant metrics", "Correct. This matches the syllabus description."],
    ["Encrypting test results", "Incorrect. That is a security measure."]], a: 2 },
  { lo: "2.2.4", q: "At the end of a project, GenAI is asked to produce a report highlighting successes and lessons learned to improve future test processes. Which activity is this?", o: [
    ["Test analysis", "Incorrect. Test analysis happens early and defines what to test."],
    ["Test implementation", "Incorrect. Test implementation prepares testware for execution."],
    ["Impact analysis", "Incorrect. Impact analysis evaluates code changes."],
    ["Test completion insights and continuous learning", "Correct. GenAI can generate test completion reports with successes and lessons learned."]], a: 3 },
  { lo: "2.2.5", q: "A team wants to analyze test reports to detect anomalies but has no existing prompt for this new task. Which technique does the syllabus recommend for flexible, dynamic tasks and crafting prompts for new tasks?", o: [
    ["Meta prompting", "Correct. The syllabus table recommends meta prompting for flexible, dynamic tasks such as test report analysis and anomaly detection."],
    ["Few-shot prompting", "Incorrect. Few-shot is for repetitive tasks with specific output formats."],
    ["Zero-shot prompting only", "Incorrect. Zero-shot is not one of the three recommended core techniques for this case."],
    ["Data minimization", "Incorrect. This is a privacy measure."]], a: 0 },
  { lo: "2.2.5", q: "A tester uses meta prompting to create an initial prompt, adds and adapts examples in it, and then splits the task into sub-tasks to validate intermediate results. What does this illustrate?", o: [
    ["That only one technique should be used per task", "Incorrect. The syllabus explicitly says techniques can be combined."],
    ["A misuse of prompting techniques", "Incorrect. This is the combination example given in the syllabus."],
    ["That multiple prompting techniques can be combined for a single use case", "Correct. Meta prompting, few-shot and prompt chaining are combined here, exactly as described in 2.2.5."],
    ["Retrieval-augmented generation", "Incorrect. No retrieval from a vector database is involved."]], a: 2 },
  { lo: "2.3.1", q: "Which metric evaluates whether the generated test cases are consistent with the test basis and integrate domain-specific requirements?", o: [
    ["Diversity", "Incorrect. Diversity is about a wide range of scenarios without repetition."],
    ["Relevance and contextual fit", "Correct. This metric determines whether the output is applicable and appropriate for the given context."],
    ["Execution success rate", "Incorrect. This is about executability."],
    ["Recall", "Incorrect. Recall is about identifying all relevant instances."]], a: 1 },
  { lo: "2.3.1", q: "Why must metrics for evaluating GenAI results be based on statistically relevant data?", o: [
    ["Because LLMs always produce identical outputs", "Incorrect. It is the opposite: outputs vary."],
    ["Because metrics are required by GDPR", "Incorrect. GDPR does not require these metrics."],
    ["Because the context window is limited", "Incorrect. This is not the reason given."],
    ["Because GenAI is non-deterministic, so a single output is not representative", "Correct. The syllabus states that given the non-deterministic nature of GenAI, metrics must be based on statistically relevant data."]], a: 3 },
  { lo: "2.3.2", q: "A test team regularly gathers testers' opinions about whether generated test cases are too detailed or not detailed enough, and adapts the prompts accordingly. Which refinement technique is this?", o: [
    ["Iterative prompt modification based on token count", "Incorrect. Token count is not the basis of this refinement."],
    ["Integrate user feedback", "Correct. Gathering testers' input on usefulness and clarity, for example the level of detail, and using it to refine prompts is 'integrate user feedback'."],
    ["A/B testing of prompts", "Incorrect. No prompt versions are compared against predefined metrics."],
    ["Meta prompting", "Incorrect. The LLM is not generating the prompts."]], a: 1 },

  // ---------------- Test 3 ----------------
  { lo: "2.1.1", q: "Which prompt component specifies 'Return the result as a table with the columns ID, Precondition, Steps, Expected Result'?", o: [
    ["Output format", "Correct. Output format specifies the expected format, structure or characteristics of the response."],
    ["Instruction", "Incorrect. The instruction describes the task itself, for example 'generate test cases'."],
    ["Context", "Incorrect. Context gives background information."],
    ["Role", "Incorrect. The role defines the persona."]], a: 0 },
  { lo: "2.1.1", q: "A tester writes: 'The system under test is an e-commerce web shop; we are testing the discount code feature introduced in release 3.2.' Which component is this?", o: [
    ["Constraints", "Incorrect. No restrictions are given."],
    ["Output format", "Incorrect. No response structure is specified."],
    ["Context", "Correct. Context provides background on the test object and the specific functionality to be tested."],
    ["Input data", "Incorrect. Input data would be artifacts such as the user story or screenshots themselves."]], a: 2 },
  { lo: "2.1.2", q: "Which TWO statements about core prompting techniques are CORRECT? (Select TWO)", o: [
    ["Prompt chaining is useful for complicated tasks that require decomposition and systematic checking of intermediate outputs", "Correct. This is a key characteristic of prompt chaining."],
    ["Few-shot prompting relies only on the model's pre-existing knowledge without examples", "Incorrect. That describes zero-shot prompting."],
    ["Meta prompting can be seen as a form of pairing between tester and GenAI tool", "Correct. The syllabus describes meta prompting as a form of pairing in which tester and AI co-create the prompt."],
    ["Prompt chaining must always be fully automated, without human checks", "Incorrect. Results of each step can be checked manually or automatically."],
    ["Meta prompting can only be used for test automation code", "Incorrect. It can be used for many tasks."]], a: [0, 2] },
  { lo: "2.1.2", q: "A tester includes exactly ONE example of a defect report in the required format and asks the LLM to rewrite a new defect report the same way. Which technique is this?", o: [
    ["Zero-shot prompting", "Incorrect. One example is given."],
    ["One-shot prompting", "Correct. One-shot prompting provides one example to demonstrate the desired outcome."],
    ["Few-shot prompting", "Incorrect. Few-shot means more than one example."],
    ["Meta prompting", "Incorrect. The LLM is not asked to create a prompt."]], a: 1 },
  { lo: "2.1.2", q: "Why does prompt chaining tend to lead to greater accuracy?", o: [
    ["Because it uses a lower temperature automatically", "Incorrect. Prompt chaining does not change the temperature."],
    ["Because it fine-tunes the model between steps", "Incorrect. No training takes place."],
    ["Because it removes the need for human verification", "Incorrect. It actually relies on checking intermediate results."],
    ["Because each response is checked and informs the next prompt, so errors can be caught early", "Correct. Intermediate results are checked and refined before proceeding."]], a: 3 },
  { lo: "2.1.3", q: "Which TWO elements are typically found in a system prompt? (Select TWO)", o: [
    ["The role of the LLM", "Correct. A system prompt may contain parts of a structured prompt such as the role, context and constraints."],
    ["The specific user story the tester wants analyzed right now", "Incorrect. This changes per interaction and belongs in the user prompt."],
    ["Constraints on behavior, such as avoiding speculation", "Correct. Operational parameters and constraints are typical system prompt content."],
    ["The random seed of the model", "Incorrect. A seed is a model parameter, not prompt content."],
    ["The tester's current question", "Incorrect. That is the user prompt."]], a: [0, 2] },
  { lo: "2.1.3", q: "Which statement about user prompts is CORRECT?", o: [
    ["User prompts should be focused and well-structured, including explicit instructions, relevant context and output format", "Correct. The syllabus recommends focused, well-structured user prompts."],
    ["User prompts are hidden from the chatbot user", "Incorrect. User prompts are directly visible."],
    ["User prompts define the operational parameters for the whole session", "Incorrect. That is the role of the system prompt."],
    ["User prompts remain constant throughout the session", "Incorrect. They change with each interaction."]], a: 0 },
  { lo: "2.2.1", q: "A tester asks the LLM: 'For this user story on age validation (18–65 years), which test techniques would be most effective?' The LLM suggests boundary value analysis and equivalence partitioning. Which test analysis task is this?", o: [
    ["Prioritizing test conditions", "Incorrect. Nothing is being prioritized."],
    ["Coverage analysis", "Incorrect. No mapping to existing test conditions is done."],
    ["Identifying defects in the test basis", "Incorrect. The story is not being checked for defects."],
    ["Suggesting test techniques", "Correct. GenAI can suggest relevant test techniques such as BVA and EP based on the requirement."]], a: 3 },
  { lo: "2.2.1", q: "Which factor does the syllabus identify as directly affecting the accuracy and precision of LLM output in test analysis?", o: [
    ["The quality and relevance of the inputs provided for the task", "Correct. The syllabus states that input quality and relevance directly impact output accuracy and precision."],
    ["The color scheme of the chatbot", "Incorrect. This is irrelevant."],
    ["The number of testers in the team", "Incorrect. This does not directly affect LLM output."],
    ["The time of day the prompt is sent", "Incorrect. This is irrelevant."]], a: 0 },
  { lo: "2.2.2", q: "In the exercise on functional test case generation (HO-2.2.2a), the second step verifies completeness. How is this done?", o: [
    ["By executing all test cases in production", "Incorrect. Completeness is verified with a coverage summary, not production runs."],
    ["By fine-tuning the model on the acceptance criteria", "Incorrect. No fine-tuning is involved."],
    ["By having the AI generate a table summarizing which acceptance criteria are covered by the generated test cases", "Correct. The second step verifies that each acceptance criterion is covered via a coverage table."],
    ["By counting tokens in the output", "Incorrect. Token count says nothing about completeness."]], a: 2 },
  { lo: "2.2.2", q: "Which statement about GenAI-generated test cases is CORRECT?", o: [
    ["GenAI can only generate test cases for functional requirements", "Incorrect. It can generate from functional and non-functional requirements."],
    ["When prompted with suitable information, an LLM can suggest preconditions, inputs, expected results and coverage criteria", "Correct. The syllabus lists these as part of test case generation."],
    ["Generated test cases never need review", "Incorrect. GenAI can make mistakes, so output must be checked."],
    ["Test case generation requires a vision-language model", "Incorrect. Text-based LLMs can generate test cases. VLMs are needed only for images."]], a: 1 },
  { lo: "2.2.3", q: "Why are regression tests ideal candidates for automation with GenAI support in CI/CD pipelines?", o: [
    ["Because regression tests never change", "Incorrect. Regression suites grow and change with each release."],
    ["Because GenAI cannot be used for other test types", "Incorrect. GenAI supports many test types."],
    ["Because regression tests do not need test data", "Incorrect. They do need test data."],
    ["Because the number of regression tests grows with each iteration and they are executed with high frequency", "Correct. The growing number and high execution frequency make them ideal for automation."]], a: 3 },
  { lo: "2.2.3", q: "In keyword-driven test automation supported by GenAI, what does the LLM typically do?", o: [
    ["Map predefined keywords representing common test steps to specific test cases and generate test scripts", "Correct. LLMs can map keywords to test cases and generate scripts."],
    ["Remove all keywords and write raw code only", "Incorrect. That defeats keyword-driven automation."],
    ["Train the keyword library from production logs", "Incorrect. This is not described."],
    ["Decide the release date", "Incorrect. This is unrelated."]], a: 0 },
  { lo: "2.2.4", q: "Why is GenAI particularly useful for test monitoring tasks?", o: [
    ["Because test monitoring requires no data", "Incorrect. Monitoring relies on large quantities of data."],
    ["Because monitoring requires retrieving and synthesizing large quantities of (sometimes unstructured) data, often already in test management tools", "Correct. The syllabus explains that GenAI helps analyze and synthesize this data."],
    ["Because GenAI eliminates the need for test managers", "Incorrect. Test managers' roles evolve but remain."],
    ["Because monitoring metrics are always deterministic", "Incorrect. This is not the reason."]], a: 1 },
  { lo: "2.2.4", q: "In the demonstration HO-2.2.4, what is the starting point for the LLM-generated test monitoring metrics?", o: [
    ["A fine-tuned model of the test team", "Incorrect. No fine-tuning is used."],
    ["Screenshots of the GUI", "Incorrect. Screenshots are not the data source for monitoring metrics."],
    ["Test data extracted from test tools, which the LLM processes into metrics like progress, defect trends or coverage", "Correct. The LLM processes test data from tools into key metrics and highlights potential risks."],
    ["User stories in Gherkin format", "Incorrect. These are input for test design, not monitoring."]], a: 2 },
  { lo: "2.2.5", q: "Match the situation to the BEST technique: 'Deriving test cases for a complex safety-related feature where each intermediate result must be verified by a human before moving on.'", o: [
    ["Few-shot prompting", "Incorrect. Few-shot does not provide stepwise human verification."],
    ["Meta prompting", "Incorrect. Meta prompting creates prompts. It does not stage human verification."],
    ["Prompt chaining", "Correct. Complex tasks requiring precision with human verification at each step are the recommended use case for prompt chaining."],
    ["Zero-shot prompting", "Incorrect. A single prompt without examples gives no intermediate checks."]], a: 2 },
  { lo: "2.2.5", q: "In the HO-2.2.5 exercise on selecting prompting techniques, which aspects of the test task should be evaluated?", o: [
    ["Whether the task requires precision or repetitive structure", "Correct. Participants evaluate the nature of the task, whether it requires precision or repetitive structure, to choose a technique."],
    ["The CO₂ emissions of each technique", "Incorrect. This is not the selection criterion in this exercise."],
    ["The licensing model of the LLM", "Incorrect. Licensing relates to model selection (Chapter 5)."],
    ["The number of testers available", "Incorrect. This is not the criterion."]], a: 0 },
  { lo: "2.3.1", q: "A team measures the time an LLM needs to generate test cases versus the time a human would need to create equivalent tests. Which metric is this?", o: [
    ["Accuracy", "Incorrect. Accuracy measures correctness against reference standards."],
    ["Precision", "Incorrect. Precision measures correctness for a specific objective."],
    ["Diversity", "Incorrect. Diversity measures the range of scenarios."],
    ["Time efficiency", "Correct. Time efficiency evaluates the time saved compared to manual effort."]], a: 3 },
  { lo: "2.3.2", q: "A tester notices that generated test cases repeatedly use outdated terminology. They examine the errors and adapt the prompt to avoid them in future iterations. Which technique is this primarily?", o: [
    ["Output analysis", "Correct. Output analysis examines AI-generated output for inaccuracies or inconsistencies to refine prompts."],
    ["A/B testing", "Incorrect. No multiple versions are being compared."],
    ["Data poisoning", "Incorrect. This is an attack vector."],
    ["Setting a random seed", "Incorrect. This is a non-determinism mitigation."]], a: 0 },
  { lo: "2.3.2", q: "Which statement about adjusting prompt length and specificity is CORRECT according to the syllabus?", o: [
    ["Longer prompts always yield better results", "Incorrect. The syllabus says that shorter prompts sometimes generalize better."],
    ["Prompt length has no influence on results", "Incorrect. Length and detail do influence results."],
    ["Adding more context can sometimes improve quality, while in other cases shorter prompts may generalize better, so experimentation is needed", "Correct. The syllabus recommends experimenting with different lengths and levels of detail."],
    ["Prompts should never exceed one sentence", "Incorrect. This is not recommended."]], a: 2 }
];
