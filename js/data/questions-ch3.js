/* Chapter 3 – Managing Risks of Generative AI in Software Testing
 * Questions 1–20 = Test 1, 21–40 = Test 2, 41–60 = Test 3.
 */
window.QB = window.QB || {};
window.QB[3] = [
  // ---------------- Test 1 ----------------
  { lo: "3.1.1", q: "Which definition BEST describes a hallucination of an LLM?", o: [
    ["The LLM misinterprets cause-and-effect relationships in a multi-step calculation", "Incorrect. That describes a reasoning error."],
    ["The LLM generates output that appears factually incorrect or irrelevant to the given task", "Correct. This is the syllabus definition of a hallucination."],
    ["The LLM favors certain assumptions because of its training data", "Incorrect. That describes bias."],
    ["The LLM gives different answers to the same prompt", "Incorrect. That is non-deterministic behavior."]], a: 1 },
  { lo: "3.1.1", q: "What is the main source of LLM biases according to the syllabus?", o: [
    ["The data on which the model was trained", "Correct. LLM biases come from the training data and lead to outputs favoring certain information, approaches or assumptions."],
    ["The temperature setting", "Incorrect. Temperature affects randomness, not bias."],
    ["The size of the context window", "Incorrect. Context window size is not the source of bias."],
    ["The use of a system prompt", "Incorrect. System prompts do not create inherent model bias."]], a: 0 },
  { lo: "3.1.2", q: "An LLM is asked to generate test cases for a login user story with three acceptance criteria. The output contains a test case verifying 'password reset via SMS', which is not mentioned anywhere in the user story or other inputs. What kind of problem is this?", o: [
    ["A reasoning error", "Incorrect. Reasoning errors concern faulty logic, for example wrong conclusions in calculations or prioritization."],
    ["A bias", "Incorrect. Bias is a systematic preference coming from training data, not an invented criterion."],
    ["A hallucination", "Correct. Suggesting test cases that verify non-existent acceptance criteria is a typical hallucination."],
    ["Data exfiltration", "Incorrect. That is a security attack that extracts training data."]], a: 2 },
  { lo: "3.1.2", q: "An LLM is asked to prioritize test cases: TC3 depends on TC1, and TC1 depends on TC2. The LLM proposes the execution order TC3, TC1, TC2. What type of problem is this, and how is it BEST detected?", o: [
    ["Hallucination; detect by consulting the training data", "Incorrect. The issue is faulty logic over the given data, not invented content."],
    ["Bias; detect by reviewing data representativeness", "Incorrect. There is no systematic favoring of certain types of information."],
    ["Non-determinism; detect by lowering temperature", "Incorrect. The output is logically wrong. Variability is not the problem."],
    ["Reasoning error; detect by logical validation of the proposed order against the dependencies", "Correct. Dependencies are violated, which is a reasoning error. Logical validation (and output testing) detects reasoning errors."]], a: 3 },
  { lo: "3.1.2", q: "An LLM generates synthetic test data for a global e-commerce application. Almost all generated customer names and addresses are from English-speaking countries, although the test strategy requires international coverage. What should the tester conclude?", o: [
    ["The output shows bias, detected by reviewing how the test data is represented relative to the test strategy", "Correct. Bias detection includes reviewing whether generated testware such as synthetic data is fairly represented relative to the test strategy."],
    ["The output is a hallucination because the names are fictitious", "Incorrect. Synthetic data is supposed to be fictitious. The problem is the skewed distribution."],
    ["The output is a reasoning error in the calculation of addresses", "Incorrect. No logical reasoning task is involved."],
    ["The output is correct because English is the most common language", "Incorrect. The test strategy requires international coverage."]], a: 0 },
  { lo: "3.1.2", q: "Which approach is recommended for detecting hallucinations in LLM-generated testware?", o: [
    ["Increasing the temperature to get more varied answers", "Incorrect. Higher temperature increases variability and can make hallucinations worse."],
    ["Cross-verification against existing documentation, requirements and known system behavior", "Correct. Cross-verification is listed as a hallucination detection approach."],
    ["Reducing the number of acceptance criteria", "Incorrect. This does not detect hallucinations."],
    ["Data poisoning", "Incorrect. This is an attack vector."]], a: 1 },
  { lo: "3.1.3", q: "Which mitigation technique helps detect reasoning errors early in the generation process?", o: [
    ["Using ambiguous data formats", "Incorrect. Clear, interpretable formats are recommended."],
    ["Providing less context to the LLM", "Incorrect. Complete context is recommended."],
    ["Dividing prompts into manageable segments with prompt chaining and verifying each output before moving on", "Correct. The step-by-step approach can help detect reasoning errors early."],
    ["Always using the cheapest available model", "Incorrect. The appropriate model should be selected for the task."]], a: 2 },
  { lo: "3.1.3", q: "Which TWO of the following are mitigation techniques for hallucinations, reasoning errors and biases listed in the syllabus? (Select TWO)", o: [
    ["Provide complete context in the prompt", "Correct. A comprehensive context guides the AI to accurate results."],
    ["Increase the temperature", "Incorrect. This increases randomness."],
    ["Use the same single model for all tasks to be consistent", "Incorrect. The syllabus recommends selecting the appropriate model and comparing results across models."],
    ["Compare results across models", "Correct. Evaluating the prompt with several LLMs helps detect output errors."],
    ["Remove all constraints from the prompt", "Incorrect. Constraints help guide the output."]], a: [0, 3] },
  { lo: "3.1.4", q: "A team needs LLM-generated outputs to be as reproducible as possible for regression comparison. Which TWO measures does the syllabus recommend? (Select TWO)", o: [
    ["Lower the temperature parameter", "Correct. Lowering the temperature narrows the probability distribution and reduces randomness."],
    ["Use a longer output", "Incorrect. Long outputs increase the risk of variability."],
    ["Set a random seed, if the implementation supports it", "Correct. A fixed seed gives the same pseudo-random sequence and improves reproducibility."],
    ["Switch to a multimodal model", "Incorrect. Multimodality does not affect reproducibility."],
    ["Increase the context window", "Incorrect. This does not reduce randomness."]], a: [0, 2] },
  { lo: "3.1.4", q: "What is a disadvantage of lowering the temperature of an LLM?", o: [
    ["It increases hallucinations", "Incorrect. Lowering the temperature is not associated with increasing hallucinations in the syllabus."],
    ["It increases the energy consumption", "Incorrect. This is not mentioned as a consequence."],
    ["It makes the output fully reproducible in all cases", "Incorrect. Complete reproducibility cannot be guaranteed. Also, this would not be a disadvantage."],
    ["It limits creativity and diversity in responses, making outputs more repetitive", "Correct. The syllabus mentions this trade-off."]], a: 3 },
  { lo: "3.2.1", q: "Which is a data privacy concern when using GenAI tools in testing?", o: [
    ["Lack of control over data usage: tools may store and process sensitive data without explicit consent", "Correct. This is listed as a data privacy concern."],
    ["Too many test cases generated", "Incorrect. This is not a privacy concern."],
    ["Lower test coverage", "Incorrect. This is not a privacy concern."],
    ["Slow response times", "Incorrect. This is a performance issue, not a privacy concern."]], a: 0 },
  { lo: "3.2.1", q: "Which statement describes a specific SECURITY risk of testing with GenAI?", o: [
    ["Generated test cases may be redundant", "Incorrect. This is a quality issue, not a security risk."],
    ["Attackers can intentionally introduce malicious input data to mislead LLMs and compromise their accuracy or security", "Correct. This is one of the security risks listed in 3.2.1."],
    ["Testers may need training in prompt engineering", "Incorrect. This is a skills topic."],
    ["The LLM's context window may be too small", "Incorrect. This is a technical limitation, not a security risk."]], a: 1 },
  { lo: "3.2.2", q: "An attacker sends extremely long prompts that exceed the LLM's context window in order to make it reveal random snippets of its training data. Which attack vector is this?", o: [
    ["Data poisoning", "Incorrect. Data poisoning manipulates training data."],
    ["Malicious code generation", "Incorrect. That is about generating backdoors in code."],
    ["Data exfiltration", "Correct. The syllabus gives this exact example for data exfiltration."],
    ["Request manipulation", "Incorrect. Request manipulation disrupts the output, for example with luring images."]], a: 2 },
  { lo: "3.2.2", q: "An LLM used to generate test automation code is manipulated into including an external command call that opens a communication channel to a specific IP address. Which attack vector is this?", o: [
    ["Request manipulation", "Incorrect. That disrupts output by luring the AI into a different context."],
    ["Data exfiltration", "Incorrect. That extracts confidential training data."],
    ["Data poisoning", "Incorrect. That manipulates training data."],
    ["Malicious code generation", "Correct. Manipulating an LLM to generate backdoors, such as a channel to a malicious IP, is malicious code generation."]], a: 3 },
  { lo: "3.2.3", q: "A tester replaces all real customer names and account numbers with non-identifiable placeholders before sending defect logs to an LLM. Which mitigation strategy is this?", o: [
    ["Data anonymization and pseudonymization", "Correct. Masking or replacing sensitive information with non-identifiable data is anonymization/pseudonymization."],
    ["Data poisoning", "Incorrect. This is an attack vector."],
    ["A/B testing", "Incorrect. This is a prompt evaluation technique."],
    ["Fine-tuning", "Incorrect. This is model adaptation."]], a: 0 },
  { lo: "3.2.3", q: "A company handles highly confidential health data and wants to use GenAI for testing. Which mitigation strategy addresses the confidentiality requirement MOST directly?", o: [
    ["Increasing the context window", "Incorrect. This has no impact on confidentiality."],
    ["Choosing a secure operational environment, such as installing the LLM in the organization's own infrastructure", "Correct. Depending on the required confidentiality, organizations can choose a secure commercial offering, a secure cloud, or on-premise installation."],
    ["Using few-shot prompting", "Incorrect. This is a prompting technique, not a security measure."],
    ["Lowering the temperature", "Incorrect. This affects variability, not confidentiality."]], a: 1 },
  { lo: "3.3.1", q: "According to the syllabus, which task typically consumes the MOST energy?", o: [
    ["Generating a short text answer", "Incorrect. Generating text consumes only a small percentage of a smartphone's charge."],
    ["Counting tokens of a prompt", "Incorrect. This is computationally trivial."],
    ["Generating a single image with a powerful AI model", "Correct. Generating one image can consume as much energy as fully charging a smartphone."],
    ["Writing a system prompt", "Incorrect. Writing a prompt itself consumes no model inference energy."]], a: 2 },
  { lo: "3.3.1", q: "Which best practice does the syllabus recommend to mitigate the environmental risks of GenAI?", o: [
    ["Generating images instead of text for test reports", "Incorrect. Image generation is far more energy-intensive."],
    ["Always using the largest available model", "Incorrect. Right-sized models are preferred."],
    ["Repeating each prompt several times for confirmation", "Incorrect. This increases unnecessary interactions."],
    ["Limiting unnecessary model interactions", "Correct. The syllabus names limiting unnecessary model interactions as a critical best practice."]], a: 3 },
  { lo: "3.4.1", q: "Which of the following is a REGULATION (rather than a standard or framework) relevant to GenAI in software testing?", o: [
    ["EU AI Act", "Correct. The EU AI Act is a regulation that establishes a legal framework classifying AI applications by risk level."],
    ["ISO/IEC 42001:2023", "Incorrect. This is a standard."],
    ["NIST AI Risk Management Framework", "Incorrect. This is a framework."],
    ["ISO/IEC 23053:2022", "Incorrect. This is a standard."]], a: 0 },
  { lo: "3.4.1", q: "Which standard specifies requirements for managing AI systems within an organization (an AI management system)?", o: [
    ["ISO/IEC 23053:2022", "Incorrect. This provides a framework for AI systems using machine learning."],
    ["ISO/IEC 42001:2023", "Correct. ISO/IEC 42001 specifies requirements for an AI management system."],
    ["GDPR", "Incorrect. GDPR is a data protection regulation."],
    ["NIST AI RMF", "Incorrect. This is a US risk management framework, not a management system standard."]], a: 1 },

  // ---------------- Test 2 ----------------
  { lo: "3.1.1", q: "Which definition BEST describes a reasoning error of an LLM?", o: [
    ["Output that reveals confidential training data", "Incorrect. That is data exfiltration."],
    ["Output that favors English-language perspectives", "Incorrect. That is bias."],
    ["Misinterpretation of logical structures such as cause-and-effect, conditional logic or step-by-step problem solving, leading to incorrect conclusions", "Correct. This is the syllabus definition of reasoning errors."],
    ["Output that is irrelevant to the task", "Incorrect. That is a hallucination."]], a: 2 },
  { lo: "3.1.1", q: "Why do LLMs make reasoning errors, according to the syllabus?", o: [
    ["Because they are trained with too little data", "Incorrect. The syllabus does not give this as the reason."],
    ["Because the temperature is always too high", "Incorrect. Temperature is not presented as the cause of reasoning errors."],
    ["Because they use symbolic AI internally", "Incorrect. LLMs are not symbolic AI."],
    ["Because, unlike humans, LLMs lack true logical reasoning and rely on pattern matching", "Correct. The syllabus states that LLMs rely on pattern matching, which can lead to faulty logic."]], a: 3 },
  { lo: "3.1.2", q: "An LLM-generated Selenium test script references a method that does not exist in the framework and fails to run. Which problem type is this, and which detection approach would reveal it MOST directly?", o: [
    ["Hallucination; output testing by running the script", "Correct. Generating incorrect or non-functioning test scripts is a hallucination. Running the script (output testing) reveals it directly."],
    ["Bias; reviewing representativeness of test types", "Incorrect. There is no systematic preference in the output."],
    ["Data poisoning; performing a security audit", "Incorrect. Nothing indicates manipulated training data."],
    ["Non-determinism; setting a seed", "Incorrect. The script is wrong, not merely variable."]], a: 0 },
  { lo: "3.1.2", q: "An LLM produces a set of 50 test cases for a web application. All are functional; none covers performance, security or usability, although the test strategy requires them. Which detection approach identifies this problem?", o: [
    ["Cross-verification of names against documentation", "Incorrect. This targets hallucinations."],
    ["Assessing biases related to test types, such as underrepresented non-functional tests", "Correct. The syllabus explicitly lists underrepresented non-functional tests as a bias to assess."],
    ["Logical validation of cause-effect chains", "Incorrect. This targets reasoning errors."],
    ["Lowering the temperature", "Incorrect. That is a mitigation for variability, not detection."]], a: 1 },
  { lo: "3.1.2", q: "An LLM estimates the test effort: '12 test cases × 2 hours = 20 hours'. Which problem is this and how should it be handled?", o: [
    ["Bias; use more diverse training data", "Incorrect. This is a calculation error, not bias."],
    ["Hallucination; consult domain experts about the test object", "Incorrect. The logic and arithmetic are wrong. Nothing irrelevant was invented."],
    ["Reasoning error; validate the logic and calculation in review", "Correct. Mathematical reasoning is a typical area for LLM reasoning errors, detected through logical validation."],
    ["Data exfiltration; report a security incident", "Incorrect. No confidential data was extracted."]], a: 2 },
  { lo: "3.1.2", q: "Which TWO approaches are listed in the syllabus for detecting hallucinations? (Select TWO)", o: [
    ["Domain expertise consultation", "Correct. Subject matter experts validate the accuracy of generated content."],
    ["Setting a random seed", "Incorrect. This is a non-determinism mitigation, not a detection approach."],
    ["Consistency checks", "Correct. Verifying that outputs are consistent with each other and with known information is listed for hallucination detection."],
    ["Increasing the context window", "Incorrect. This is not a detection approach."],
    ["Data minimization", "Incorrect. This is a privacy measure."]], a: [0, 2] },
  { lo: "3.1.3", q: "Why does the syllabus recommend using clear, interpretable data formats in prompts?", o: [
    ["To reduce the risk that ambiguous or hard-to-interpret formats lead the model away from the essential aspects of the task", "Correct. Structured, straightforward formats help the model focus on the essential aspects."],
    ["To reduce the licensing cost", "Incorrect. Data formats do not change licensing costs."],
    ["To comply with the EU AI Act", "Incorrect. This is not the stated reason."],
    ["To increase the temperature", "Incorrect. Data formats do not affect temperature."]], a: 0 },
  { lo: "3.1.3", q: "When are hallucinations, reasoning errors and biases MORE likely to occur, according to the syllabus?", o: [
    ["When the tester uses a system prompt", "Incorrect. System prompts are part of good prompt design."],
    ["When the output is reviewed by a domain expert", "Incorrect. Review detects problems. It does not cause them."],
    ["When prompts are not properly designed or relevant contextual input data is lacking", "Correct. The syllabus states these problems are more likely in these situations."],
    ["When few-shot examples are provided", "Incorrect. Examples usually improve consistency."]], a: 2 },
  { lo: "3.1.4", q: "What is the cause of the non-deterministic behavior of LLMs, as described in Section 3.1.4?", o: [
    ["Data poisoning by attackers", "Incorrect. Non-determinism is inherent, not caused by attacks."],
    ["Tokenization errors", "Incorrect. Tokenization is deterministic."],
    ["Too small a context window", "Incorrect. This is not the cause."],
    ["Probabilistic sampling processes used during inference", "Correct. The variation arises from probabilistic sampling during inference."]], a: 3 },
  { lo: "3.1.4", q: "Which statement about reproducibility of LLM outputs is CORRECT?", o: [
    ["Complete reproducibility cannot be guaranteed, but strategies such as lowering the temperature and setting seeds can reduce variability", "Correct. This reflects the syllabus statement on 3.1.4."],
    ["Setting temperature to zero guarantees identical outputs in all cases", "Incorrect. The syllabus states that complete reproducibility cannot be guaranteed."],
    ["Short outputs are more variable than long outputs", "Incorrect. Long outputs increase the risk of variability."],
    ["Reproducibility is only a problem for multimodal models", "Incorrect. It affects LLMs in general."]], a: 0 },
  { lo: "3.2.1", q: "A tester pastes a production database extract containing customers' personal data into a public AI chatbot to generate test data. Which TWO risks are MOST directly created? (Select TWO)", o: [
    ["Compliance risks with data protection regulations such as GDPR", "Correct. Using GenAI tools without complying with data protection regulations can lead to legal disputes."],
    ["Lack of control over data usage, such as storage and processing without consent", "Correct. Public tools may store and process the data without explicit consent or control."],
    ["Increased reasoning errors in test prioritization", "Incorrect. This is unrelated to sharing the data."],
    ["Lower execution success rate of test scripts", "Incorrect. This is unrelated."],
    ["Lower diversity of generated test data", "Incorrect. This is not a direct consequence of sharing the data."]], a: [0, 1] },
  { lo: "3.2.1", q: "Which data privacy concern refers to GenAI models generating outputs that accidentally reveal sensitive information?", o: [
    ["Compliance risks", "Incorrect. Compliance risks concern breaking regulations such as GDPR."],
    ["Unintentional data exposure", "Correct. This is the definition of unintentional data exposure."],
    ["Request manipulation", "Incorrect. This is an attack vector."],
    ["Overfitting", "Incorrect. This is a fine-tuning challenge."]], a: 1 },
  { lo: "3.2.2", q: "A tester uploads an image that lures the AI into a different context, so it hallucinates acceptance criteria unrelated to the actual user story. Which attack vector does this correspond to?", o: [
    ["Data poisoning", "Incorrect. Data poisoning manipulates training data."],
    ["Malicious code generation", "Incorrect. No backdoor code is generated."],
    ["Data exfiltration", "Incorrect. No training data is extracted."],
    ["Request manipulation", "Correct. Introducing data that disrupts the AI's output, for example a luring image, is request manipulation."]], a: 3 },
  { lo: "3.2.2", q: "Users provide deliberately fake evaluations when rating the results of an AI-generated test report, and these ratings are used to further train the model. Which attack vector is this?", o: [
    ["Data poisoning", "Correct. Manipulating training data, for example with fake evaluations, is data poisoning."],
    ["Data exfiltration", "Incorrect. Nothing is being extracted."],
    ["Request manipulation", "Incorrect. Request manipulation disrupts a specific output via input data, not training data."],
    ["Malicious code generation", "Incorrect. No code is generated."]], a: 0 },
  { lo: "3.2.3", q: "Which mitigation strategy is described as 'avoiding the processing of sensitive data unless legally permitted and using only the necessary amount of non-sensitive data'?", o: [
    ["Secure data storage and transmission", "Incorrect. This is about encryption and access control."],
    ["Resources training", "Incorrect. This is about training programs and policies."],
    ["Data minimization", "Correct. This is the definition of data minimization in the syllabus."],
    ["Regular security audits", "Incorrect. This is about identifying weaknesses in GenAI systems."]], a: 2 },
  { lo: "3.2.3", q: "Which statement about GDPR and GenAI is CORRECT according to the syllabus?", o: [
    ["GDPR explicitly forbids the use of GenAI in testing", "Incorrect. GDPR does not explicitly restrict GenAI applications."],
    ["GDPR does not apply to test data", "Incorrect. GDPR applies to personal data, including in tests."],
    ["GDPR only applies to US companies", "Incorrect. GDPR is an EU regulation."],
    ["GDPR does not explicitly restrict GenAI, but provides safeguards such as lawfulness and purpose limitations that may limit what can be done", "Correct. This is the syllabus statement."]], a: 3 },
  { lo: "3.3.1", q: "Which statement about the environmental impact of GenAI is CORRECT?", o: [
    ["Since a single text generation consumes little energy, the overall impact of GenAI is negligible", "Incorrect. The cumulative effect across millions of users is substantial."],
    ["While a single task may seem negligible, the cumulative effect across millions of users results in significant CO₂ emissions", "Correct. The syllabus emphasizes the cumulative effect."],
    ["Accurate data on GenAI's environmental impact is easy to obtain", "Incorrect. The syllabus notes it is hard to get accurate data."],
    ["Energy consumption decreases as usage increases", "Incorrect. Energy consumption rises sharply as usage increases."]], a: 1 },
  { lo: "3.3.1", q: "Which factors influence the energy consumption of GenAI for a test task, according to the syllabus?", o: [
    ["The complexity of the task and the computational resources required", "Correct. The syllabus names these as the influencing factors."],
    ["The tester's experience level", "Incorrect. This is not listed."],
    ["The number of acceptance criteria only", "Incorrect. This is too narrow and not the syllabus statement."],
    ["The type of test management tool used", "Incorrect. This is not listed."]], a: 0 },
  { lo: "3.4.1", q: "Which framework offers guidelines for managing AI risks with a focus on fairness, transparency and security?", o: [
    ["ISO/IEC 23053:2022", "Incorrect. This is a framework standard for AI systems using ML, emphasizing fault tolerance and transparency."],
    ["EU AI Act", "Incorrect. This is a regulation."],
    ["NIST AI Risk Management Framework", "Correct. The NIST AI RMF offers guidelines focusing on fairness, transparency and security."],
    ["ISO/IEC 42001:2023", "Incorrect. This specifies an AI management system."]], a: 2 },
  { lo: "3.4.1", q: "Which source classifies AI applications by risk level and mandates transparency, accountability and bias mitigation?", o: [
    ["NIST AI RMF", "Incorrect. This is a voluntary risk management framework."],
    ["ISO/IEC 42001:2023", "Incorrect. This is a management system standard."],
    ["ISO/IEC 23053:2022", "Incorrect. This is a framework for ML-based AI systems."],
    ["EU AI Act", "Correct. The EU AI Act establishes a legal framework classifying applications by risk level."]], a: 3 },

  // ---------------- Test 3 ----------------
  { lo: "3.1.1", q: "Which of the following is an example of a hallucination in software testing?", o: [
    ["An LLM proposes a test order that violates dependencies", "Incorrect. That is a reasoning error."],
    ["An LLM generates test data that mostly represents one demographic group", "Incorrect. That is bias."],
    ["An LLM produces different test cases on two runs of the same prompt", "Incorrect. That is non-determinism."],
    ["An LLM creates fictitious test cases that are irrelevant to the given requirements", "Correct. Creating fictitious or irrelevant test cases is a hallucination."]], a: 3 },
  { lo: "3.1.1", q: "According to the syllabus, which TWO factors are the root causes of hallucinations, reasoning errors and biases in GenAI output? (Select TWO)", o: [
    ["The nature of the training data", "Correct. The syllabus attributes these defects to the nature of the training data."],
    ["The use of a GUI front-end", "Incorrect. The interface does not cause these defects."],
    ["The inherent limitations of the transformer model", "Correct. The syllabus names the transformer model's inherent limitations."],
    ["The use of the EU AI Act", "Incorrect. Regulations do not cause model defects."],
    ["Testers' use of meta prompting", "Incorrect. Meta prompting is a technique, not a root cause."]], a: [0, 2] },
  { lo: "3.1.2", q: "Which detection approach for reasoning errors involves running the generated test cases or test scripts against the test objects to verify results?", o: [
    ["Output testing", "Correct. Output testing runs the generated testware and can be partially or fully automated."],
    ["Consistency checks", "Incorrect. This is listed under hallucination detection."],
    ["Domain expertise consultation", "Incorrect. This is listed under hallucination detection."],
    ["Bias review", "Incorrect. This reviews representativeness."]], a: 0 },
  { lo: "3.1.2", q: "On what does the actual implementation of detection methods for hallucinations, reasoning errors and biases depend?", o: [
    ["The number of tokens in the system prompt", "Incorrect. This is not the deciding factor."],
    ["The licensing cost of the LLM", "Incorrect. This is not the criterion given."],
    ["The estimated risk level of these problems in the test task being performed", "Correct. The syllabus states that implementation depends on the estimated risk level."],
    ["The size of the test team", "Incorrect. This is not the criterion."]], a: 2 },
  { lo: "3.1.2", q: "An LLM refines acceptance criteria for an accessibility feature and consistently assumes that all users use a mouse, ignoring keyboard and screen reader users. What type of problem is MOST likely?", o: [
    ["Data exfiltration", "Incorrect. Nothing is extracted."],
    ["Bias", "Correct. The output favors certain assumptions (mouse users), which is characteristic of bias from the training data. It affects the refinement of acceptance criteria."],
    ["Malicious code generation", "Incorrect. No code is generated."],
    ["A reasoning error in arithmetic", "Incorrect. No calculation is involved."]], a: 1 },
  { lo: "3.1.2", q: "Which detection approach evaluates the consistency, coherence and structured reasoning within AI-generated content through review cycles?", o: [
    ["Cross-verification", "Incorrect. This compares output with documentation and known behavior (hallucinations)."],
    ["A/B testing", "Incorrect. This compares prompt versions."],
    ["Data anonymization", "Incorrect. This is a privacy measure."],
    ["Logical validation", "Correct. Logical validation evaluates the logical flow of the content and targets reasoning errors."]], a: 3 },
  { lo: "3.1.3", q: "A tester obtains a questionable test prioritization from one LLM. Which mitigation technique helps detect errors and select the most reliable result?", o: [
    ["Asking the same LLM to answer faster", "Incorrect. This does not mitigate errors."],
    ["Evaluating the prompt with several LLMs and comparing outputs", "Correct. Comparing results across models helps detect output errors and select the most reliable result."],
    ["Removing the context from the prompt", "Incorrect. Context should be complete."],
    ["Using an ambiguous output format", "Incorrect. Clear formats are recommended."]], a: 1 },
  { lo: "3.1.3", q: "Which TWO techniques does Chapter 4 introduce as complementary for improving LLM results and reducing such problems? (Select TWO)", o: [
    ["Retrieval-Augmented Generation", "Correct. Section 3.1.3 refers to RAG as a complementary technique introduced in Chapter 4."],
    ["Data poisoning", "Incorrect. This is an attack."],
    ["Fine-tuning", "Correct. Fine-tuning is the second complementary technique mentioned."],
    ["Shadow AI", "Incorrect. Shadow AI is a risk, not a technique."],
    ["Request manipulation", "Incorrect. This is an attack vector."]], a: [0, 2] },
  { lo: "3.1.4", q: "How does the syllabus suggest addressing non-deterministic behavior to reduce the risk of hallucinations and reasoning errors?", o: [
    ["By automating some aspects of output verification to ensure a structured and consistent evaluation process", "Correct. The syllabus recommends automating parts of output verification."],
    ["By increasing the temperature", "Incorrect. This increases randomness."],
    ["By avoiding the use of seeds", "Incorrect. Seeds improve reproducibility."],
    ["By making outputs as long as possible", "Incorrect. Long outputs increase variability."]], a: 0 },
  { lo: "3.1.4", q: "A defect in LLM output appears fixed after adjusting the prompt, but it reappears in a new conversation with the same LLM. What is the MOST likely explanation?", o: [
    ["Data poisoning by another user", "Incorrect. Nothing indicates an attack."],
    ["The system prompt was deleted", "Incorrect. This is not indicated."],
    ["The tokenizer changed", "Incorrect. Tokenizers do not change between conversations."],
    ["The non-deterministic behavior of LLMs makes such defects difficult to fix", "Correct. The syllabus notes defects may appear fixed for one output but reappear in another conversation."]], a: 3 },
  { lo: "3.2.1", q: "Which statement about LLM-powered test infrastructure and security is CORRECT?", o: [
    ["It is immune to security attacks because it runs in the cloud", "Incorrect. Cloud hosting does not make infrastructure immune."],
    ["It can be vulnerable to attacks such as data breaches or unauthorized access", "Correct. This is a security risk listed in 3.2.1."],
    ["Security risks only exist for on-premise LLMs", "Incorrect. Risks exist in all deployment models."],
    ["It cannot be manipulated by malicious input", "Incorrect. Malicious input is a listed risk."]], a: 1 },
  { lo: "3.2.1", q: "Why does GenAI in testing introduce data privacy risks?", o: [
    ["Because GenAI only works with encrypted data", "Incorrect. This is not true and not a cause of risk."],
    ["Because LLMs cannot process text", "Incorrect. This is false."],
    ["Because GenAI can process large amounts of data that may contain sensitive or personally identifiable information", "Correct. This is the root of the privacy concerns listed in the syllabus."],
    ["Because test data is always public", "Incorrect. This is false."]], a: 2 },
  { lo: "3.2.2", q: "Which attack vector is described as 'sending requests designed to extract confidential training data'?", o: [
    ["Data exfiltration", "Correct. This is the syllabus description."],
    ["Data poisoning", "Incorrect. That manipulates training data."],
    ["Request manipulation", "Incorrect. That disrupts output."],
    ["Malicious code generation", "Incorrect. That produces backdoors."]], a: 0 },
  { lo: "3.2.2", q: "Match the attack vector to its description: 'Manipulating training data'.", o: [
    ["Request manipulation", "Incorrect. This introduces disruptive data in requests, not training data."],
    ["Malicious code generation", "Incorrect. This is about backdoors."],
    ["Data exfiltration", "Incorrect. This is about extracting data."],
    ["Data poisoning", "Correct. Data poisoning is manipulating training data."]], a: 3 },
  { lo: "3.2.3", q: "Which mitigation is described as 'implementing strong encryption and access controls'?", o: [
    ["Data minimization", "Incorrect. That concerns processing only the necessary data."],
    ["Secure data storage and transmission", "Correct. This is the syllabus description."],
    ["Evaluation by comparison with another LLM", "Incorrect. That compares outputs."],
    ["Resources training", "Incorrect. That concerns training and policies."]], a: 1 },
  { lo: "3.2.3", q: "Which roles does the syllabus highly recommend involving when combining strategies to ensure data security while using GenAI?", o: [
    ["Only the testers who write prompts", "Incorrect. The syllabus recommends involving senior experts and leadership roles."],
    ["The LLM vendor's marketing team", "Incorrect. This is not mentioned."],
    ["Senior security engineers, legal counsel, the CTO or the CISO", "Correct. These roles are explicitly recommended in the syllabus."],
    ["End users of the system under test", "Incorrect. This is not mentioned."]], a: 2 },
  { lo: "3.3.1", q: "Why does the use of LLMs as web-based services increase energy consumption?", o: [
    ["Because web-based services do not use data centers", "Incorrect. They rely heavily on data centers."],
    ["Because their use increases the load on devices, networks and data centers", "Correct. The syllabus states this explicitly."],
    ["Because they require testers to print results", "Incorrect. This is irrelevant."],
    ["Because they reduce the computational resources required", "Incorrect. This is the opposite."]], a: 1 },
  { lo: "3.3.1", q: "A team uses a simulator (HO-3.3.1) to compare the CO₂ emissions of different GenAI test tasks. What should they expect to learn?", o: [
    ["How different task characteristics and model usage affect energy consumption and emissions", "Correct. The exercise shows the drivers of energy consumption with LLMs."],
    ["That all GenAI tasks have identical emissions", "Incorrect. Emissions vary by task and model."],
    ["That emissions depend only on the tester's location", "Incorrect. Task and model characteristics are key drivers."],
    ["That text generation always consumes more energy than image generation", "Incorrect. The syllabus states that image generation consumes much more."]], a: 0 },
  { lo: "3.4.1", q: "Which standard provides a framework for AI systems using machine learning, emphasizing fault tolerance and transparency?", o: [
    ["ISO/IEC 42001:2023", "Incorrect. This defines an AI management system."],
    ["NIST AI RMF", "Incorrect. This is a risk management framework."],
    ["EU AI Act", "Incorrect. This is a regulation."],
    ["ISO/IEC 23053:2022", "Correct. ISO/IEC 23053 is a framework for AI systems using ML, covering lifecycle processes with an emphasis on fault tolerance and transparency."]], a: 3 },
  { lo: "3.4.1", q: "What does the syllabus recommend regarding AI regulations, standards and frameworks?", o: [
    ["Test organizations should stay updated because the regulatory landscape continues to evolve", "Correct. The syllabus says it is imperative to stay updated on regulations, standards, national laws and frameworks."],
    ["Test organizations can ignore them because they only apply to AI developers", "Incorrect. They are relevant to the use of GenAI in testing."],
    ["Only ISO standards are relevant", "Incorrect. Regulations and frameworks such as the EU AI Act and NIST AI RMF are also relevant."],
    ["Regulations are fixed and will not change", "Incorrect. The landscape is evolving."]], a: 0 }
];
