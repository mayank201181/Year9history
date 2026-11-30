import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "modern-protest-movements-m1",
    title: "MCQ Paper 1: Digital Protests & Why Movements Succeed",
    questions: [
      {
        id: "modern-protest-movements-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "modern-protests-digital-age",
        question: "Which 21st-century youth protest movement grew out of Greta Thunberg's August 2018 solo school strike outside the Swedish Parliament?",
        options: [
          "Fridays for Future climate strikes",
          "The Montgomery Bus Boycott network",
          "The Indian Non-Cooperation campaign",
          "The United Democratic Front coalition",
        ],
        answerIndex: 0,
        explanation:
          "Greta Thunberg's solo protest inspired Fridays for Future, which mobilised millions of school students worldwide by September 2019. The other organisations belonged to 20th-century campaigns in Alabama, India, and South Africa.",
        hints: ["Focus on the 2018–19 global youth climate movement started in Sweden."],
      },
      {
        id: "modern-protest-movements-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "modern-protests-digital-age",
        question: "What do historians and sociologists mean by the term 'slacktivism' in modern digital protest?",
        options: [
          "Organising long local strikes that halt factory production",
          "Low-effort online sharing that avoids sustained offline action",
          "Filming police misconduct and sending footage to courts",
          "Holding formal talks between protest leaders and ministers",
        ],
        answerIndex: 1,
        explanation:
          "Slacktivism describes quick online gestures—like clicking 'like' or reposting a hashtag—that make users feel supportive without creating sustained political or economic pressure. Strikes, legal evidence, and formal talks require sustained offline effort.",
        hints: ["Break the word into 'slacker' + 'activism'."],
      },
      {
        id: "modern-protest-movements-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "Why did smartphone footage play such a decisive role in globalising anti-racism protests in May–June 2020?",
        options: [
          "It allowed governments to censor television broadcasts quickly",
          "It eliminated the need for any public marches in cities worldwide",
          "It provided instant eyewitness proof bypassing media gatekeepers",
          "It created a single elected committee to negotiate police budgets",
        ],
        answerIndex: 2,
        explanation:
          "A teenager's smartphone recording of George Floyd's murder provided undeniable eyewitness proof that spread globally before official statements could shape the story. It sparked huge offline rallies rather than eliminating marches or creating one committee.",
        hints: [
          "Think about what citizen journalism changes compared with waiting for official press releases.",
          "How did ordinary eyewitness video affect official narratives around the world?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "What is the main structural drawback of a completely leaderless, horizontal digital protest movement?",
        options: [
          "It prevents protesters from sharing event posters on social media",
          "It stops young people under voting age from joining online campaigns",
          "It makes it impossible for crowds to gather in public squares",
          "It lacks recognised representatives able to negotiate binding reforms",
        ],
        answerIndex: 3,
        explanation:
          "While leaderless networks are harder for police to decapitate by arresting one spokesperson, they struggle to agree unified demands or sit across the table from ministers to negotiate binding legal changes.",
        hints: [
          "Compare arresting one leader versus bargaining with a government after the protests peak.",
          "Who speaks for the movement when lawmakers ask what concrete compromise would end the protests?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "How does the history of #MeToo illustrate the relationship between offline grassroots work and viral digital protest?",
        options: [
          "Tarana Burke built grassroots support in 2006 before 2017 hashtags amplified it",
          "The phrase first appeared as a 2017 government law before activists copied it",
          "The movement ended within one week because social media platforms banned it",
          "Activists refused to use social media and relied strictly on printed leaflets",
        ],
        answerIndex: 0,
        explanation:
          "Tarana Burke coined 'Me Too' in 2006 to support survivors through community organising; eleven years later, viral hashtags in October 2017 gave that grassroots work global scale and triggered legal reforms in several countries.",
        hints: [
          "Check when the phrase 'Me Too' was originally founded versus when the hashtag went viral.",
          "Did the movement start from scratch in 2017 or build on earlier grassroots organising?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "Which state countermeasure specifically threatens protest movements that rely heavily on smartphones and social media platforms?",
        options: [
          "Printing extra paper newspapers for rural villages",
          "Internet shutdowns, algorithmic censorship, and digital surveillance",
          "Passing laws that require every citizen to attend rallies",
          "Replacing television broadcasts with radio speeches",
        ],
        answerIndex: 1,
        explanation:
          "Modern governments can disrupt digital organising rapidly through internet blackouts, blocking apps, tracking phones, or flooding platforms with disinformation—vulnerabilities that 20th-century print and church networks did not face in the same form.",
        hints: [
          "Think about how governments today counter encrypted apps and viral hashtags.",
          "Which tools specifically disrupt online coordination and anonymity?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-protest-success",
        question: "Which example best illustrates 'economic leverage' in a 20th-century protest movement?",
        options: [
          "Delivering a televised speech at the Lincoln Memorial",
          "Drafting a shared manifesto of ideals at Kliptown",
          "Withholding around 75% of bus fares in Montgomery",
          "Marching silently past a war memorial in London",
        ],
        answerIndex: 2,
        explanation:
          "Black commuters provided roughly 75% of Montgomery's bus revenues, so their 381-day boycott hit the city transport company's finances directly. Speeches, manifestos, and marches build moral pressure rather than direct revenue loss.",
        hints: ["Look for the tactic that directly hurt an opponent's revenue or trade."],
      },
      {
        id: "modern-protest-movements-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Why did India's 1930 Salt March succeed so effectively in winning both mass participation and global sympathy?",
        options: [
          "Salt was a luxury jewel purchased only by wealthy colonial officials",
          "British newspapers praised the march and refused to cover arrests",
          "Gandhi promised immediate armed rebellion if the tax stayed in place",
          "Salt affected every Indian household and exposed peaceful marchers to brutality",
        ],
        answerIndex: 3,
        explanation:
          "Everyone in India needed salt regardless of caste or religion, making the British monopoly a unifying grievance; when disciplined non-violent marchers faced police beatings, international press reports shattered British moral legitimacy.",
        hints: [
          "Think about why Gandhi chose salt rather than an abstract constitutional clause.",
          "Combine mass everyday relevance with moral contrast under media scrutiny.",
        ],
      },
      {
        id: "modern-protest-movements-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "How did international Cold War politics act as 'favourable external timing' for the US Civil Rights Movement in the 1960s?",
        options: [
          "Images of Southern police brutality embarrassed Washington in Cold War propaganda",
          "The Soviet Union sent troops to desegregate high schools across Alabama",
          "Cold War trade embargoes forced US southern states to close all public buses",
          "European colonial empires ordered President Johnson to pass the Voting Rights Act",
        ],
        answerIndex: 0,
        explanation:
          "When televised footage of fire hoses in Birmingham (1963) and beatings in Selma (1965) aired globally, Soviet propaganda mocked US claims to champion freedom—pushing Presidents Kennedy and Johnson to back federal civil rights laws.",
        hints: [
          "Think about how the USA wanted to look to newly independent nations in Africa and Asia during the Cold War.",
          "How did televised police violence affect America's international credibility?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Why did Britain's exhaustion after the Second World War matter alongside Indian protest movements in achieving 1947 independence?",
        options: [
          "Britain handed India over to France after losing the Battle of Britain",
          "Bankruptcy and Attlee's 1945 government made holding a rebellious Raj unaffordable",
          "Indian protesters stopped all demonstrations between 1939 and 1947",
          "The United Nations banned all European trade with South Asia in 1945",
        ],
        answerIndex: 1,
        explanation:
          "WWII left Britain heavily indebted and short of troops while electing Clement Attlee's Labour government in 1945, which favoured decolonisation. That external context combined with mass Indian resistance to make continued rule untenable.",
        hints: [
          "Consider both Britain's post-1945 finances and the change of British government.",
          "How did WWII interact with Quit India and decades of Indian nationalism?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Why did ending apartheid in South Africa (1948–94) take much longer than passing US federal Civil Rights laws (1954–65)?",
        options: [
          "South African activists never organised boycotts, strikes, or rallies",
          "Apartheid had already been declared illegal by South Africa's parliament in 1955",
          "Apartheid controlled the national state, courts, and army with no federal court above it",
          "International media refused to report on Sharpeville or the Soweto uprising",
        ],
        answerIndex: 2,
        explanation:
          "US activists could appeal to the federal Supreme Court and US Congress to override Southern state laws, whereas South Africa's white minority parliament controlled the entire national state, police, and judiciary until sustained resistance and 1980s sanctions forced talks.",
        hints: [
          "Compare Alabama's position inside the United States with South Africa's sovereign National Party government.",
          "Could South African protesters appeal to a higher national constitution or federal court?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Which factor helps explain why modern global climate strikes have struggled to win immediate binding emissions cuts compared with the 1955 Montgomery boycott?",
        options: [
          "Climate activists lack smartphones and cannot coordinate protests across countries",
          "Young people today are banned from holding placards outside national parliaments",
          "Montgomery protesters had access to faster global internet than modern students",
          "Decarbonising global industry spans hundreds of rival states rather than one city bus firm",
        ],
        answerIndex: 3,
        explanation:
          "The Montgomery boycott targeted one city transport system with a clear, winnable goal and immediate fare leverage, whereas halting climate change requires simultaneous economic transformation across nearly 200 sovereign nations and entrenched energy sectors.",
        hints: [
          "Compare the clarity and scale of the target in Montgomery versus global climate policy.",
          "Which of the five protest ingredients—goal scope and economic leverage—differs most sharply?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "How did the end of the Cold War in 1989 shift external timing against South Africa's apartheid government?",
        options: [
          "Western powers no longer needed Pretoria as an anti-communist bulwark in southern Africa",
          "The Soviet Union signed a military alliance to defend apartheid in Pretoria",
          "The United Nations lifted all arms embargoes and sports boycotts against South Africa",
          "South Africa's gold mines suddenly doubled exports to Eastern European states",
        ],
        answerIndex: 0,
        explanation:
          "Throughout the Cold War, apartheid leaders portrayed the banned ANC as Soviet-backed to keep Western governments reluctant to impose full sanctions. Once communism collapsed in Eastern Europe in 1989, Western pressure surged and de Klerk unbanned the ANC in 1990.",
        hints: [
          "Why had leaders like Reagan and Thatcher earlier hesitated to back total sanctions on South Africa?",
          "What diplomatic excuse vanished when the Berlin Wall fell in 1989?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "modern-protests-digital-age",
        question: "Why does sociologist Zeynep Tufekci warn that ultra-fast digital protest growth can produce a 'tactical freeze'?",
        options: [
          "Fast internet connections permanently lock social media accounts after three days",
          "Movements scale before building offline committees able to adapt when states resist",
          "Protesters refuse to march in winter climates once online petitions close",
          "Encrypted messaging apps automatically delete every protest demand after sunset",
        ],
        answerIndex: 1,
        explanation:
          "Older movements spent years building local chapters, decision-making committees, and legal funds before staging peak protests. Movements that explode overnight via hashtags often lack the organisational muscle needed to negotiate or change tactics under state pushback.",
        hints: [
          "Compare the slow groundwork behind Montgomery or the INC with an overnight viral surge.",
          "What happens after a massive viral march if the government simply refuses to resign or pass laws?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "Which judgement best reflects a balanced Year 9 historical evaluation of 'success' across Indian Independence, US Civil Rights, and Anti-Apartheid?",
        options: [
          "All three movements failed completely because poverty still exists in those countries",
          "Non-violent speeches alone achieved instant total equality in all three nations",
          "All three won major legal breakthroughs, yet each left deep unfinished social or economic challenges",
          "Only armed revolution ever achieved political rights in any of the three campaigns",
        ],
        answerIndex: 2,
        explanation:
          "Top-band historical judgements qualify success: India won sovereignty in 1947 yet suffered violent Partition; US Civil Rights ended legal segregation (1964–65) yet left racial wealth gaps; South Africa achieved multiracial democracy (1994) yet inherited stark economic inequality.",
        hints: [
          "Avoid extreme all-or-nothing conclusions ('total failure' or 'instant perfection').",
          "Think about both the constitutional victories won and the longer-term problems that remained.",
        ],
      },
      {
        id: "modern-protest-movements-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "modern-protests-digital-age",
        question: "Which concrete legal change did the global #MeToo wave help trigger across several countries after October 2017?",
        options: [
          "Mandatory school climate strikes ahead of annual UN summits",
          "A nationwide ban on smartphone cameras inside public parks",
          "Lower voting ages for teenagers campaigning on social media",
          "Legal reforms restricting non-disclosure agreements in harassment cases",
        ],
        answerIndex: 3,
        explanation:
          "By exposing workplace harassment across film, media, politics, and law, #MeToo led several countries to reform laws governing non-disclosure agreements (NDAs) that had silenced survivors. A common trap is confusing #MeToo with Fridays for Future's climate strikes or assuming hashtag movements never produce any legal reform.",
        hints: [
          "Think about contracts that once prevented workplace harassment survivors from speaking publicly.",
        ],
      },
      {
        id: "modern-protest-movements-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "How did the Arab Spring (2010–11) and Hong Kong protests (2014 & 2019) illustrate BOTH an advantage and a vulnerability in the 'State Response' dimension of digital protest?",
        options: [
          "Digital tools helped crowds adapt quickly, yet states countered with surveillance and blackouts",
          "Social media stopped police from arresting demonstrators, yet protesters lacked paper maps",
          "State television broadcast every protest route live, yet encrypted apps ran out of storage",
          "Governments permanently shut down global internet access, yet radio stations replaced smartphones",
        ],
        answerIndex: 0,
        explanation:
          "Arab Spring protesters used Facebook and Twitter, and Hong Kong protesters used Telegram, AirDrop, and crowd-sourced maps, to organise decentralised marches and dodge riot police in real time, yet governments fought back with internet blackouts, facial recognition, and digital surveillance. Students often fall into the trap of thinking encryption makes modern protesters immune to state countermeasures.",
        hints: [
          "Pair the digital advantage (real-time evasion using encrypted apps) with its mirror-image state countermeasure.",
          "Remember the 'State Response' row in the Strengths vs Limits table.",
        ],
      },
      {
        id: "modern-protest-movements-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Why did South Africa's anti-apartheid struggle expand into underground networks, *Umkhonto we Sizwe* sabotage, and civic coalitions after 1960?",
        options: [
          "Anti-apartheid activists rejected peaceful protest from the very first day of 1948",
          "The United Nations ordered South African unions to abandon township strikes after 1960",
          "Apartheid authorities banned peaceful political parties after the Sharpeville Massacre",
          "F.W. de Klerk's 1960 reforms had already repealed the Pass Laws across every city",
        ],
        answerIndex: 2,
        explanation:
          "After police killed peaceful protesters at Sharpeville (1960) and the apartheid state banned peaceful parties such as the ANC, resistance adapted through underground networks, armed sabotage (*Umkhonto we Sizwe*), youth uprisings (Soweto 1976), and civic coalitions (UDF and COSATU). A common misconception is assuming South African activists rejected non-violence from the start rather than adapting after peaceful parties were outlawed.",
        hints: [
          "Recall what the South African government did to legal opposition parties immediately after Sharpeville (1960).",
          "How did resilient organisation survive once open political parties were banned?",
        ],
      },
      {
        id: "modern-protest-movements-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "modern-protests-digital-age",
        question: "A protest hashtag attracts two million shares over a weekend, yet public discussion fades within three weeks once platform algorithms promote newer stories. Which specific digital limitation does this demonstrate?",
        options: [
          "Total absence of eyewitness smartphone cameras at public demonstrations",
          "Excessive reliance on slow leaflet printing presses and church phone trees",
          "Permanent legal bans preventing youth from speaking at UN summits",
          "Short attention spans where viral trends fade rapidly as algorithms shift",
        ],
        answerIndex: 3,
        explanation:
          "In the 'Speed & Cost' trade-off of digital protest, viral posts reach millions within hours at almost zero cost, yet short attention spans mean trending hashtags rapidly vanish once social-media algorithms shift. A common trap is confusing algorithmic fade with the absence of smartphones or blaming older print methods instead of modern platform dynamics.",
        hints: [
          "Match the rapid weekend viral spike with its mirror-image weakness in the 'Speed & Cost' dimension.",
          "Think about why viral outrage rarely lasts as long as a 381-day offline boycott.",
        ],
      },
      {
        id: "modern-protest-movements-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "When writing a comparative Year 9 essay on Indian Independence, US Civil Rights, and Anti-Apartheid, why do examiners recommend organising paragraphs by theme rather than one country per paragraph?",
        options: [
          "Country-by-country essays are forbidden from mentioning any dates before 1950",
          "Thematic paragraphs enable direct side-by-side comparison of shared causal ingredients",
          "Examiners only award marks when students focus on a single country in depth",
          "Thematic essays remove the need to include named historical examples or dates",
        ],
        answerIndex: 1,
        explanation:
          "Organising by shared themes—such as Economic Leverage, Moral Discipline, or External Timing—forces direct side-by-side comparison across movements instead of slipping into three disconnected country summaries. Many students fall into the exam-mistake trap of narrating India, then the US, then South Africa separately without comparing how ingredients interacted.",
        hints: [
          "Think about the difference between telling three separate national stories and comparing causes directly.",
          "Check the comparative essay strategy in Section 2 of the study guide.",
        ],
      },
    ],
  },
  {
    id: "modern-protest-movements-m2",
    title: "MCQ Paper 2: Source Provenance (NOP) & Own Knowledge",
    questions: [
      {
        id: "modern-protest-movements-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "source-provenance-nop",
        question: "When evaluating a historical source with the NOP framework, what does the letter 'N' represent?",
        options: [
          "Nationality of the historian studying the archive",
          "Number of protesters counted in the source",
          "Neutrality score given to a witness statement",
          "Nature—the type or format of the source itself",
        ],
        answerIndex: 3,
        explanation:
          "N stands for Nature: the type or format of the source, such as a confidential memo, private diary, public rally speech, political cartoon, or memoir. Knowing the format reveals built-in strengths and limits.",
        hints: ["Think of examples like 'private diary', 'government telegram', or 'newspaper cartoon'."],
      },
      {
        id: "modern-protest-movements-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "source-provenance-nop",
        question: "What does the letter 'O' (Origin) in NOP ask a historian to identify?",
        options: [
          "Who created the source, when it was made, and where",
          "Only the opening sentence printed on page one",
          "Whether the source is available online or on paper",
          "How many copies of the document were sold later",
        ],
        answerIndex: 0,
        explanation:
          "Origin examines who produced the source, their role or viewpoint, when it was created (at the time or decades later), and where—vital clues for judging access to facts and perspective.",
        hints: ["Think of the 'who, when, and where' behind a document's creation."],
      },
      {
        id: "modern-protest-movements-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "source-provenance-nop",
        question: "Why must a Year 9 historian NEVER write 'this source is biased, so it is useless'?",
        options: [
          "Because every historical source is 100% objective and factual",
          "Because bias itself is evidence of attitudes, fears, and persuasion",
          "Because examiners forbid discussing who wrote a document",
          "Because biased sources always contain accurate statistics",
        ],
        answerIndex: 1,
        explanation:
          "Almost every human source has a perspective. Even extreme propaganda is highly useful for showing what its creators believed, feared, or wanted their audience to think—provided you ask 'useful FOR what?'",
        hints: ["Ask yourself what a biased newspaper editorial or poster STILL proves to a historian."],
      },
      {
        id: "modern-protest-movements-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "How does a source's 'utility' differ from its 'reliability'?",
        options: [
          "Utility checks spelling errors while reliability checks page length",
          "Utility applies only to photographs while reliability applies only to diaries",
          "Reliability tests factual trustworthiness; utility judges value for a specific enquiry",
          "Reliability measures modern popularity; utility measures archive age",
        ],
        answerIndex: 2,
        explanation:
          "Reliability asks how trustworthy a source's factual claims are, whereas utility asks how valuable the source is for a particular enquiry. A source with low factual reliability can still have high utility for studying propaganda or attitudes.",
        hints: [
          "Think of a segregationist poster: is it reliable for neutral statistics? Is it useful for studying segregationist attitudes?",
          "Match 'factual trust' vs 'value for a specific enquiry question'.",
        ],
      },
      {
        id: "modern-protest-movements-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "A confidential 1960 South African cabinet memo admits that international outrage after Sharpeville is scaring away foreign investors. Why does its Nature make it especially valuable?",
        options: [
          "Cabinet memos were printed as posters to rally overseas tourists",
          "Cabinet memos were written fifty years later by retired schoolteachers",
          "Cabinet memos automatically include eyewitness accounts from every protester",
          "A private internal memo has less reason to boast than public propaganda",
        ],
        answerIndex: 3,
        explanation:
          "Because a confidential internal memo is meant to brief decision-makers honestly rather than persuade the public, officials are more likely to admit real anxieties such as capital flight—making it strong evidence of regime fears.",
        hints: [
          "Compare how a minister speaks on public radio versus inside a secret cabinet brief.",
          "Does a confidential memo aim to flatter the public or solve a real crisis?",
        ],
      },
      {
        id: "modern-protest-movements-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "You read a 1963 Alabama newspaper editorial claiming Birmingham marchers were 'paid agitators from New York with no local support'. What is this source MOST useful for?",
        options: [
          "Understanding how segregationist media tried to delegitimise local protesters",
          "Measuring the exact number of Alabama residents who supported civil rights",
          "Proving that Martin Luther King Jr. paid local schoolchildren to march",
          "Establishing unbiased national polling figures across the United States",
        ],
        answerIndex: 0,
        explanation:
          "Contextual knowledge shows local Birmingham residents and students powered the marches, so the editorial is unreliable for facts—yet it is highly useful for showing the 'outside agitator' rhetoric segregationists used to resist change.",
        hints: [
          "Apply the golden question: 'Useful FOR what?'",
          "What mindset or persuasion strategy does the phrase 'outside agitators' reveal?",
        ],
      },
      {
        id: "modern-protest-movements-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "Why should a historian be cautious when relying solely on a retired activist's memoir written 40 years after the 1955 Montgomery Bus Boycott?",
        options: [
          "Memoirs are never written by people who actually witnessed historical events",
          "Memory fades over decades and authors may reshape stories with hindsight",
          "Memoirs are always censored by colonial governments before publication",
          "Eyewitnesses who live past age sixty are forbidden from citing real dates",
        ],
        answerIndex: 1,
        explanation:
          "A memoir written decades later offers valuable personal reflection, yet its Origin (40-year gap) and Purpose (securing a legacy or selling books) mean details can blur or get polished in light of later fame.",
        hints: [
          "Focus on the 'when' in Origin (40 years later) and the 'why' in Purpose.",
          "What happens to human memory and self-presentation decades after a famous victory?",
        ],
      },
      {
        id: "modern-protest-movements-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "What does 'cross-referencing' mean when working with historical sources?",
        options: [
          "Crossing out every adjective in a source before quoting it in an essay",
          "Translating an archive document into two different modern languages",
          "Comparing two or more sources to test agreement and explain differences",
          "Counting how many footnotes appear at the bottom of a textbook chapter",
        ],
        answerIndex: 2,
        explanation:
          "Cross-referencing places multiple sources from different origins side by side to check which details corroborate each other and to explain contradictions through provenance (NOP).",
        hints: [
          "Think of detectives interviewing two independent witnesses to the same incident.",
          "How do historians test whether one source's claim holds up?",
        ],
      },
      {
        id: "modern-protest-movements-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "Why is 'Own Knowledge' essential alongside NOP when answering a Year 9 source utility question?",
        options: [
          "It replaces the need to quote or examine the source content at all",
          "It allows you to invent quotes that the author forgot to include",
          "It proves that every government record is automatically false",
          "It lets you test accuracy, spot exaggerations, and identify key omissions",
        ],
        answerIndex: 3,
        explanation:
          "Without contextual own knowledge, you can only guess whether a source is exaggerating or leaving out crucial facts. Own knowledge lets you verify claims and notice deliberate omissions.",
        hints: [
          "If a 1976 police report says Soweto crowds were 'small and violent', how do you know whether that is accurate?",
          "You need verified historical context to test the source's claims.",
        ],
      },
      {
        id: "modern-protest-movements-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "How can a real, unedited photograph from a protest still reflect a specific Purpose or viewpoint?",
        options: [
          "The photographer chooses framing, timing, angle, and what stays outside the shot",
          "Cameras automatically delete every police officer standing near a march",
          "Photographs from the 1960s were actually hand-drawn paintings in disguise",
          "A real photograph can never reflect perspective because lenses have no opinions",
        ],
        answerIndex: 0,
        explanation:
          "Even without editing, framing one angry protester tightly versus shooting a wide peaceful crowd—and choosing the newspaper caption—powerfully shapes how viewers interpret the event.",
        hints: [
          "Think about what lies inside the rectangular frame versus just outside it.",
          "How do timing, crop, and captions influence what a viewer concludes?",
        ],
      },
      {
        id: "modern-protest-movements-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "In Martin Luther King Jr.'s 1963 'Letter from Birmingham Jail', what was his primary Purpose?",
        options: [
          "To secretly warn Alabama officials that he planned to abandon non-violence",
          "To persuade moderate white clergymen why direct non-violent action could not wait",
          "To record private family recipes while waiting to be released from prison",
          "To apply for funding from British colonial governors in New Delhi",
        ],
        answerIndex: 1,
        explanation:
          "King wrote directly to eight white Alabama clergymen who had called his marches 'unwise and untimely', crafting a persuasive moral argument to win moderate American public opinion for immediate desegregation.",
        hints: [
          "Remember who criticised King in a local newspaper statement just before he wrote the letter.",
          "He addressed 'fellow clergymen' to justify why 'Wait' had almost always meant 'Never'.",
        ],
      },
      {
        id: "modern-protest-movements-m2-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "A 1976 South African police press release claims officers fired in Soweto only in 'self-defence against armed agitators'. How should a strong student evaluate its utility for studying the Soweto Uprising?",
        options: [
          "Accept every claim as objective fact because official police statements cannot err",
          "Discard the press release completely since state bias removes all historical value",
          "Note its defensive purpose and clash with eyewitness evidence, yet use it to study state justification",
          "Argue that press releases are secondary interpretations rather than primary sources",
        ],
        answerIndex: 2,
        explanation:
          "Cross-referencing with eyewitnesses and Sam Nzima's photo of Hector Pieterson shows unarmed schoolchildren were shot—exposing the press release's self-justifying Purpose—yet it remains valuable evidence of how the apartheid state defended repression.",
        hints: [
          "Combine NOP (public police press release aiming to justify lethal force) with Own Knowledge (unarmed student marchers).",
          "Avoid both extremes: blind acceptance AND throwing the source away as 'useless'.",
        ],
      },
      {
        id: "modern-protest-movements-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "Which sentence demonstrates TOP-BAND evaluation of provenance rather than merely listing NOP facts?",
        options: [
          "This source is a 1930 newspaper cartoon, so it clearly has a Nature, Origin, and Purpose.",
          "This source is clearly biased because the author held opinions, making it completely useless.",
          "This source mentions Mahatma Gandhi marching to Dandi in 1930 to challenge the British tax.",
          "Because this fundraising leaflet targeted overseas donors, it stresses heroism while omitting splits.",
        ],
        answerIndex: 3,
        explanation:
          "Top-band analysis links Purpose directly to Content—explaining *how* the goal of raising funds shapes what the leaflet highlights and what it leaves out—rather than merely naming 'cartoon' or crying 'biased'.",
        hints: [
          "Look for the sentence that connects Purpose directly to what the source emphasises and omits.",
          "Listing format or dates alone stays descriptive; explaining *impact* on content earns top marks.",
        ],
      },
      {
        id: "modern-protest-movements-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "Why does spotting an 'omission' (what a source leaves out) strengthen a historian's source evaluation?",
        options: [
          "Deliberate silences often expose uncomfortable facts that clash with the creator's purpose",
          "Omissions prove that the creator could not read or write properly at the time",
          "Every historical source is legally required to summarise the entire century",
          "Omissions show that the document was forged during the twenty-first century",
        ],
        answerIndex: 0,
        explanation:
          "When a colonial report praises 'calm order' while omitting mass arrests, or a viral protest video cuts out an earlier clash, what is left unsaid is often the sharpest clue to Purpose and limits.",
        hints: [
          "Think about why a spokesperson or editor leaves out certain facts when crafting a message.",
          "How does your Own Knowledge help you detect what is missing?",
        ],
      },
      {
        id: "modern-protest-movements-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "You are researching public support for the 2019 global climate strikes. You compare a viral #FridaysForFuture Instagram post with an international opinion survey. Why is combining both better than using either alone?",
        options: [
          "Instagram posts provide exact random polling samples across all age groups",
          "The post reveals activists' emotional framing while the survey measures broader public opinion",
          "Opinion surveys never require checking sample size, wording, or who funded them",
          "Combining two sources automatically guarantees that neither source has any purpose",
        ],
        answerIndex: 1,
        explanation:
          "The activist Instagram post is rich evidence of youth slogans, visual identity, and passion, while a representative survey tests how far those views reached wider society—cross-referencing offsets each source's limits.",
        hints: [
          "Ask what each source is uniquely useful FOR.",
          "One captures activist voice and messaging; the other tests breadth across the wider population.",
        ],
      },
      {
        id: "modern-protest-movements-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "source-provenance-nop",
        question: "A student writes that 'Nature' in the NOP framework asks whether a historical source is natural (like a stone) or man-made (like a diary). Why is this mistaken?",
        options: [
          "Nature asks only how many years old a physical parchment is",
          "Nature asks whether the author lived in a rural village or city",
          "Nature means the source's format or genre, such as a telegram or speech",
          "Nature measures whether the author's tone sounds calm or angry",
        ],
        answerIndex: 2,
        explanation:
          "In NOP, Nature specifically means the type, format, or genre of a source—such as a private diary, secret government telegram, public rally speech, newspaper cartoon, or memoir—which shapes its candour and completeness. Confusing 'Nature' with natural-versus-man-made objects is a classic Year 9 misconception.",
        hints: [
          "Think of how a 'confidential cabinet memo' differs in format from a 'public rally poster'.",
        ],
      },
      {
        id: "modern-protest-movements-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "In a practice source written as a confidential April 1930 telegram from Viceroy Lord Irwin, the Viceroy reports that district officers expected Salt March excitement 'to subside once monsoon rains arrive'. Which piece of Own Knowledge directly challenges that prediction?",
        options: [
          "After Dandi on 6 April 1930, nationwide defiance led to over 60,000 arrests",
          "Gandhi cancelled the Salt March before reaching the coast due to heavy rain",
          "British Prime Minister Clement Attlee immediately repealed the Salt Tax in 1930",
          "Indian National Congress leaders stopped all cloth boycotts during the 1930s",
        ],
        answerIndex: 0,
        explanation:
          "Contextual Own Knowledge reveals Irwin badly underestimated Indian determination: after Gandhi broke the salt law at Dandi on 6 April 1930, mass civil disobedience swept British India, bringing over 60,000 arrests and global press outrage. A common trap is mixing up 1945 Labour Prime Minister Clement Attlee with 1930 events or accepting a confidential official's prediction as automatically accurate.",
        hints: [
          "Test Irwin's optimistic claim about fading excitement against what actually followed Dandi in April 1930.",
          "Remember the scale of arrests and press reaction cited in the Section 3 worked example.",
        ],
      },
      {
        id: "modern-protest-movements-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "A 15-second smartphone video showing a heated clash at a street march goes viral online. Applying the historian's NOP lens to fact-check the clip, which set of questions matters MOST?",
        options: [
          "How many emojis appear in the comments and which phone brand filmed it",
          "Whether the video has more likes than official government television channels",
          "Whether the clip was filmed in colour rather than black-and-white newsreel",
          "Who uploaded it, when it was filmed, what preceded the clip, and why",
        ],
        answerIndex: 3,
        explanation:
          "Fact-checking a short viral clip uses the exact same NOP method as evaluating a 1930 telegram: check Origin (who uploaded it and when), Content/omissions (what happened just before the 15-second clip started), and Purpose (why it was posted). A common mistake is mistaking high viral view counts or likes for factual reliability.",
        hints: [
          "Translate Nature, Origin, Purpose, and omissions into modern social-media fact-checking.",
          "Think about what a 15-second extract might deliberately cut out before recording starts.",
        ],
      },
      {
        id: "modern-protest-movements-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "Why can a piece of Nazi or apartheid regime propaganda have LOW factual reliability yet HIGH historical utility?",
        options: [
          "Regime posters always contain verified statistics checked by foreign observers",
          "Its persuasive distortions directly reveal the regime's fears, ideology, and tactics",
          "Propaganda counts as a later academic interpretation rather than a primary source",
          "Historians treat biased posters as factual proof whenever no diaries survive",
        ],
        answerIndex: 1,
        explanation:
          "Reliability tests factual accuracy (which regime propaganda heavily distorts), whereas utility asks 'Useful FOR what?'—and propaganda is priceless evidence of how rulers framed enemies, masked anxieties, and tried to persuade citizens. Falling into the trap of either trusting propaganda facts or declaring it 'useless because biased' misses how historians read provenance as a clue.",
        hints: [
          "Separate what a propaganda poster claims factually from what it unintentionally exposes about its creators.",
          "Ask: what specific historical enquiry would find a regime poster invaluable?",
        ],
      },
      {
        id: "modern-protest-movements-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "An exam asks: 'How useful is Source C for an enquiry into the economic impact of the 1955–56 Montgomery Bus Boycott?' Why would a student lose top marks if they only praised Source C for accurately describing Rosa Parks's arrest?",
        options: [
          "Because Rosa Parks's arrest happened during the 1965 Selma campaign instead",
          "Because accurate details about arrests are never permitted in History essays",
          "Because utility must be judged specifically against the enquiry's focus on economics",
          "Because bus fare revenues belong strictly to geographical rather than historical enquiries",
        ],
        answerIndex: 2,
        explanation:
          "Utility is never judged against a vague generic standard—it must always answer 'Useful FOR what?' For an enquiry into economic impact (such as the ~75% fare loss crippling Montgomery's bus company), a source describing only Rosa Parks's arrest has narrow utility on finances. Students frequently lose marks by forgetting to tie their evaluation to the exact enquiry question.",
        hints: [
          "Re-read the exact wording of the enquiry question: what specific aspect of the boycott is it investigating?",
          "Recall the exam mistake about judging a source against a vague standard instead of the exact enquiry.",
        ],
      },
    ],
  },
  {
    id: "modern-protest-movements-m3",
    title: "MCQ Paper 3: Historical Interpretations & Synoptic Evaluation",
    questions: [
      {
        id: "modern-protest-movements-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "historical-interpretations",
        question: "Which of the following is an example of a 'historical interpretation' rather than a contemporary primary source?",
        options: [
          "Rosa Parks's original December 1955 police arrest sheet",
          "A 1930 newspaper photograph of Gandhi picking up salt at Dandi",
          "A 2021 historian's book arguing grassroots women led Montgomery",
          "A 1976 hand-printed leaflet carried by Soweto high school pupils",
        ],
        answerIndex: 2,
        explanation:
          "A 2021 historian's book is written long after the event to construct an argument from evidence, making it a historical interpretation. The arrest sheet, 1930 photo, and 1976 leaflet are contemporary primary sources.",
        hints: ["Look for the item created AFTER the event to argue how or why it happened."],
      },
      {
        id: "modern-protest-movements-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "historical-interpretations",
        question: "What does a 'Great Man' (top-down) interpretation of protest movements mainly emphasise?",
        options: [
          "Anonymous boycotters organising carpools across neighbourhoods",
          "Ordinary factory workers sustaining local township strikes",
          "High school students distributing underground protest flyers",
          "Iconic national leaders whose vision and speeches drove change",
        ],
        answerIndex: 3,
        explanation:
          "'Great Man' history concentrates on towering individual leaders—such as Gandhi, Martin Luther King Jr., or Nelson Mandela—as the primary motors of change, whereas the other three examples represent grassroots (bottom-up) history.",
        hints: ["Think of the top point of the protest pyramid versus its broad base."],
      },
      {
        id: "modern-protest-movements-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "historical-interpretations",
        question: "Which historical lens focuses on ordinary citizens, women organisers, students, and local branches driving change from below?",
        options: [
          "Grassroots (bottom-up) social history",
          "Diplomatic treaty-only history",
          "Royal biographical chronology",
          "Military hardware catalogue history",
        ],
        answerIndex: 0,
        explanation:
          "Grassroots (bottom-up) social history shifts attention from presidents and famous orators to everyday participants—such as Montgomery's Women's Political Council, SNCC students, and Soweto youths.",
        hints: ["Think of the metaphor 'roots at the ground level' pushing change upward."],
      },
      {
        id: "modern-protest-movements-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "Two respected historians write different explanations of why the 1964 US Civil Rights Act passed: one focuses on President Lyndon B. Johnson's lobbying in Congress, the other on Birmingham and March on Washington protesters. Why do they disagree?",
        options: [
          "One historian invented fake dates to make Congress look more dramatic",
          "They examine different layers of causation—political elites versus mass protest",
          "Historians are forbidden from consulting both congressional and activist archives",
          "The 1964 Civil Rights Act left no written records for scholars to inspect",
        ],
        answerIndex: 1,
        explanation:
          "Neither scholar fabricated facts; they simply adopted different analytical focuses (top-down legislative politics vs bottom-up public pressure) and weighted different bodies of evidence.",
        hints: [
          "Recall the FECP reasons why honest historians disagree.",
          "Compare a political-elite lens with a social-movement lens.",
        ],
      },
      {
        id: "modern-protest-movements-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "Why did histories of the US Civil Rights Movement written after the 1970s pay far more attention to women organisers like Ella Baker and Jo Ann Robinson than books written in the 1960s?",
        options: [
          "Women had been legally barred from joining any marches before 1975",
          "Early 1960s printers lacked enough ink to print women's surnames",
          "Changing historical questions and new oral histories recovered overlooked grassroots roles",
          "All speeches by Martin Luther King Jr. were lost from libraries after 1970",
        ],
        answerIndex: 2,
        explanation:
          "This shows how the **Context of the historian's era** and newly gathered **Evidence** (oral interviews with local organisers) reshape historical interpretations over time.",
        hints: [
          "Think about the 'C' (Context of era) and 'E' (Evidence) in FECP.",
          "Why might later generations ask fresh questions about who organised movements behind the microphones?",
        ],
      },
      {
        id: "modern-protest-movements-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "How might a popular Hollywood biopic of Nelson Mandela differ in interpretation from an academic economic history of apartheid?",
        options: [
          "The biopic will ignore Nelson Mandela completely and examine only bank interest rates",
          "The academic economic history is forbidden from mentioning any dates before 1994",
          "Both works must reach identical conclusions simply because they study South Africa",
          "Audience and purpose lead the biopic to focus on heroism and the book on economics",
        ],
        answerIndex: 3,
        explanation:
          "**Purpose and audience** shape interpretations: a feature film dramatises personal courage around one central protagonist, whereas an economic monograph analyses sanctions, loan freezes, and labour strikes.",
        hints: [
          "Think about the 'P' (Purpose and audience) in FECP.",
          "How does telling a two-hour cinema drama differ from writing a university economic study?",
        ],
      },
      {
        id: "modern-protest-movements-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "Interpretation B claims: 'Apartheid collapsed in 1990 solely because F.W. de Klerk underwent a sudden moral awakening.' Which counter-evidence best challenges this interpretation?",
        options: [
          "1980s financial sanctions, ungovernable townships, and the 1989 Cold War thaw forced his hand",
          "F.W. de Klerk was elected Prime Minister of India in August 1947",
          "Nelson Mandela spent twenty-seven years living in exile in Washington",
          "The Sharpeville Massacre happened after the 1994 multiracial election",
        ],
        answerIndex: 0,
        explanation:
          "Testing an interpretation requires specific own knowledge: de Klerk's shift was driven heavily by pragmatic crisis—international bank refusals, mass UDF/COSATU resistance making townships ungovernable, and the collapse of Cold War backing in 1989.",
        hints: [
          "Find the historically accurate evidence showing structural and economic pressure on de Klerk.",
          "Eliminate statements with impossible dates or wrong countries first.",
        ],
      },
      {
        id: "modern-protest-movements-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "When an exam asks 'How convincing is Interpretation A?', what is the strongest mistake-free approach?",
        options: [
          "Attack the historian for not personally living through the 1930s or 1960s",
          "Test the interpretation's claims using specific own knowledge both for and against it",
          "Copy out the interpretation word for word and add 'I completely agree'",
          "Write down everything you remember about the topic without referring to the extract",
        ],
        answerIndex: 1,
        explanation:
          "Historians are NOT expected to be eyewitnesses—that confuses interpretations with primary sources. Judging how convincing an interpretation is means testing its exact claims against verified own knowledge on both sides before concluding.",
        hints: [
          "Never criticise a modern historian for 'not being there at the time'.",
          "What lets you decide whether a historian's argument holds up or oversimplifies?",
        ],
      },
      {
        id: "modern-protest-movements-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "Which evidence BEST supports a grassroots (bottom-up) interpretation of the US Civil Rights Movement?",
        options: [
          "President Johnson's private phone recordings lobbying Southern senators in 1964",
          "Chief Justice Earl Warren drafting the Supreme Court ruling in Washington",
          "Four Black college freshmen launching the 1960 Greensboro lunch-counter sit-ins",
          "Congress voting on the final clause of the Voting Rights Act in August 1965",
        ],
        answerIndex: 2,
        explanation:
          "The Greensboro Four—ordinary university freshmen acting on their own initiative—sparked sit-ins across 50+ cities and inspired the Student Nonviolent Coordinating Committee (SNCC), classic bottom-up grassroots momentum.",
        hints: [
          "Look for action initiated by ordinary young citizens rather than presidents, judges, or senators.",
          "Which event started at a local lunch counter without waiting for national leaders?",
        ],
      },
      {
        id: "modern-protest-movements-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "Why would a newly declassified 1960s British or US government archive cause historians to revise an earlier interpretation?",
        options: [
          "Declassified files automatically erase every photograph ever taken of protests",
          "New archives make it illegal for universities to teach older books",
          "Government archives always support grassroots movements over elite politicians",
          "Previously secret memos can reveal hidden motives or external pressures earlier scholars missed",
        ],
        answerIndex: 3,
        explanation:
          "Historical interpretations evolve as new evidence opens up—for example, declassified foreign-policy files revealed how deeply Cold War anxieties influenced Washington's response to civil rights marches.",
        hints: [
          "Think about the 'E' (Evidence) factor in why interpretations change over time.",
          "What can secret files show that public speeches concealed?",
        ],
      },
      {
        id: "modern-protest-movements-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "Comparing Gandhi's *khadi* cloth boycott, the Montgomery Bus Boycott, and 1980s anti-apartheid divestment reveals which shared historical pattern?",
        options: [
          "Economic pressure strengthens moral protest by raising the financial cost of injustice",
          "Protests only work when backed by instant smartphone livestreaming",
          "Governments always surrender within thirty days of any peaceful march",
          "Foreign armies were required to enforce all three boycotts on the ground",
        ],
        answerIndex: 0,
        explanation:
          "Across India, the US South, and South Africa, turning moral outrage into sustained financial losses—hitting Lancashire mills, Montgomery bus fares, or South African banks—gave protest concrete bargaining leverage.",
        hints: [
          "Identify the common mechanism linking cloth boycotts, bus boycotts, and financial divestment.",
          "All three paired moral visibility with financial cost.",
        ],
      },
      {
        id: "modern-protest-movements-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "modern-protests-digital-age",
        question: "A museum curator builds an exhibit on 21st-century climate protest featuring only Greta Thunberg's original wooden sign and UN speeches. What critique would a grassroots historian raise?",
        options: [
          "Wooden signs are secondary interpretations and cannot be placed in museums",
          "Spotlight on one icon risks overlooking millions of local youth organisers worldwide",
          "Greta Thunberg never participated in any school strikes outside Sweden",
          "Museum exhibits must never include photographs or speeches from real people",
        ],
        answerIndex: 1,
        explanation:
          "Just as 'Great Man' accounts of earlier eras risked overshadowing local activists, curating climate activism solely around one famous figure omits thousands of youth organisers across Africa, Asia, Latin America, and Europe.",
        hints: [
          "Apply the 'Great Man vs grassroots' debate to modern climate activism.",
          "Who else built Fridays for Future alongside Greta Thunberg?",
        ],
      },
      {
        id: "modern-protest-movements-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "Two primary sources describe the 1930 Salt March: (1) an Indian National Congress pamphlet praising 'universal peaceful unity'; (2) a British district police report warning of 'scattered rowdy crowds'. Why do they differ?",
        options: [
          "One document must be describing the 1965 Selma marches by mistake",
          "Both documents were written by university professors in the year 2020",
          "Contrasting origins and purposes led Congress to inspire unity while police justified crackdowns",
          "Primary sources from the same year can never disagree unless one is forged",
        ],
        answerIndex: 2,
        explanation:
          "Differences between primary sources are explained through NOP: Congress's pamphlet aimed to build morale and mass solidarity, whereas a colonial police report viewed protests through a security lens to justify arrests.",
        hints: [
          "Compare the Origin and Purpose of a nationalist pamphlet versus a colonial police report.",
          "How does each author's goal shape the adjectives they pick?",
        ],
      },
      {
        id: "modern-protest-movements-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "historical-interpretations",
        question: "Which statement best synthesises 'Great Man' and grassroots interpretations of how protest movements succeed?",
        options: [
          "Ordinary citizens never matter unless a president tells them when to march",
          "Famous leaders played zero role because movements run entirely by accident",
          "Historians must pick only one side and reject all evidence from the other layer",
          "Leaders focused media attention and brokered deals, while grassroots networks created the mass pressure",
        ],
        answerIndex: 3,
        explanation:
          "The most convincing historical synthesis shows interdependence: without grassroots boycotters and students, leaders had no leverage; without iconic figures and formal negotiators, grassroots energy struggled to convert into law.",
        hints: [
          "Look back at the protest pyramid: how do the apex and the base depend on each other?",
          "Avoid extremes that dismiss either leaders or ordinary protesters completely.",
        ],
      },
      {
        id: "modern-protest-movements-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "If a 21st-century youth movement wants to convert viral hashtag momentum into lasting legislation, which lesson from 20th-century protest history is MOST applicable?",
        options: [
          "Pair viral visibility with clear targets, offline organising, and sustained economic or electoral leverage",
          "Delete all online accounts and wait passively for governments to act voluntarily",
          "Keep demands as vague as possible so nobody knows what law is being proposed",
          "Rely purely on repost counts because high views automatically rewrite national constitutions",
        ],
        answerIndex: 0,
        explanation:
          "History shows awareness is only step one: turning viral energy into lasting reform requires focused goals, resilient offline institutions able to negotiate, and real economic or political leverage.",
        hints: [
          "Combine the strengths of 21st-century digital reach with the staying power of 20th-century campaigns.",
          "Which ingredients bridge the gap between viral awareness and binding policy?",
        ],
      },
      {
        id: "modern-protest-movements-m3-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "historical-interpretations",
        question: "In the FECP checklist explaining why historians reach different interpretations, what does the letter 'E' stand for?",
        options: [
          "Errors made when authors forget basic chronological dates",
          "Evidence selected and weighted from contrasting archives",
          "Emotions felt only by contemporary eyewitness marchers",
          "Exaggerations added to make school textbooks longer",
        ],
        answerIndex: 1,
        explanation:
          "FECP stands for Focus, Evidence, Context, and Purpose. Choosing cabinet archives highlights elite decisions, whereas oral-history interviews highlight grassroots activists—producing differing arguments without error or fabrication. A common trap is assuming 'E' stands for 'Errors', which echoes the misconception that historians only disagree when someone gets facts wrong.",
        hints: [
          "Think about the difference between consulting cabinet minutes versus oral-history interviews.",
        ],
      },
      {
        id: "modern-protest-movements-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "A classmate argues: 'Primary sources are always more trustworthy than later history books because eyewitnesses were actually there.' What is the main flaw in this reasoning?",
        options: [
          "Eyewitnesses could never write letters, diaries, or leaflets during protests",
          "Later historians are legally barred from reading contemporary primary documents",
          "History books contain only fictional dialogue invented for entertainment",
          "Eyewitnesses can hold narrow views or agendas, while historians use wider archives",
        ],
        answerIndex: 3,
        explanation:
          "While eyewitness sources provide vivid immediacy, a single participant saw only one corner of events and often had a strong purpose (such as justifying arrests or rallying crowds). Later historians gain hindsight and cross-reference multiple archives across both sides. Trusting eyewitnesses blindly simply because they were 'there' is one of the most common Year 9 misconceptions.",
        hints: [
          "Compare what one eyewitness in a crowd can see versus what a later scholar reading both police and activist archives can see.",
          "Does being physically present eliminate personal perspective or persuasive purpose?",
        ],
      },
      {
        id: "modern-protest-movements-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "In the historian's 'Protest Pyramid' connecting top-down and bottom-up layers, which group forms the vital middle tier between national icons and grassroots marchers?",
        options: [
          "Organisers and institutional networks such as the NAACP, SNCC, UDF, and unions",
          "Foreign monarchs who signed colonial border treaties in European capitals",
          "Future documentary filmmakers editing archival footage fifty years later",
          "Anonymous internet algorithms promoting short video clips overnight",
        ],
        answerIndex: 0,
        explanation:
          "Between famous national leaders at the apex (Gandhi, MLK, Mandela) and grassroots boycotters or students at the base sit the organisers and institutions—such as the NAACP, SNCC, UDF, and COSATU trade unions—that sustained legal battles, carpools, and strikes. Students often overlook this middle institutional layer when treating protests as purely 'one leader' versus 'spontaneous crowds'.",
        hints: [
          "Look at the three tiers of the Protest Pyramid: apex = national leaders, base = grassroots protesters, middle = ?",
          "Think of organisations like the NAACP, SNCC, UDF, and trade unions.",
        ],
      },
      {
        id: "modern-protest-movements-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "historical-interpretations",
        question: "Interpretation D (from a 1958 biography) claims: 'Without Mahatma Gandhi's spiritual genius, the British Raj would never have left India in 1947.' Which counter-evidence MOST effectively exposes its limits?",
        options: [
          "Gandhi had never participated in the 1930 Salt March or any cloth boycotts",
          "Britain's post-WWII bankruptcy, Attlee's 1945 government, Nehru, Jinnah, and mass protesters",
          "The 1958 biographer was born outside India and could not read English newspapers",
          "India remained a British colony until the fall of the Berlin Wall in 1989",
        ],
        answerIndex: 1,
        explanation:
          "Testing Interpretation D with specific Own Knowledge reveals that while Gandhi turned nationalism into a mass moral force, the 1958 biography overstates one leader by omitting Britain's WWII bankruptcy, Clement Attlee's 1945 Labour government, other leaders (Nehru, Jinnah, Subhas Chandra Bose), and millions of ordinary protesters. A classic trap is attacking the author's birthplace or denying Gandhi's role altogether instead of adding balanced counter-evidence.",
        hints: [
          "Combine external timing (1945 Britain) with other Indian leaders and grassroots participants.",
          "Avoid dismissing Gandhi's actual contributions or making false date claims.",
        ],
      },
      {
        id: "modern-protest-movements-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "historical-interpretations",
        question: "Why do examiners warn Year 9 students NOT to dismiss a historian's interpretation with a crude comment like 'this historian is biased so their book is worthless'?",
        options: [
          "Because every published history textbook agrees on identical causes for every event",
          "Because historians are never influenced by their era, audience, or chosen archive",
          "Because scholars build reasoned arguments that should be explained via FECP and tested with evidence",
          "Because historical interpretations count as contemporary primary eyewitness evidence",
        ],
        answerIndex: 2,
        explanation:
          "Treating a historian's argument like crude propaganda misses how scholarship works: historians select a focus, weigh specific archives, and write for an era and audience (FECP). Top answers explain *why* the interpretation emphasises one factor and test its claims against verified Own Knowledge rather than shouting 'biased!'.",
        hints: [
          "Think about the difference between evaluating a partisan 1963 newspaper editorial and evaluating a modern historian's argument.",
          "How should you analyse why a historian chose a particular emphasis?",
        ],
      },
    ],
  },
  {
    id: "modern-protest-movements-m4",
    title: "MCQ Paper 4: 21st-Century Digital Protest & Tactical Limits",
    questions: [
      {
        id: "modern-protest-movements-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "modern-protests-digital-age",
        question: "What did Greta Thunberg's hand-painted Swedish placard *Skolstrejk för klimatet*, first held outside Parliament in August 2018, translate to in English?",
        options: [
          "Global boycott against oil companies",
          "End coal mining across Europe now",
          "School strike for climate",
          "Youth parliament for clean air",
        ],
        answerIndex: 2,
        explanation:
          "Greta Thunberg's solo sign *Skolstrejk för klimatet* meant 'School strike for climate', launching weekly Friday strikes that spread worldwide as Fridays for Future. A common trap is confusing her simple classroom-strike slogan with broader corporate boycott demands that developed later.",
        hints: [
          "Notice the Swedish words 'Skol' (school) and 'strejk' (strike).",
        ],
      },
      {
        id: "modern-protest-movements-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "modern-protests-digital-age",
        question: "Roughly how many people marched across more than 150 countries during the September 2019 global climate strikes, thirteen months after Greta Thunberg began protesting alone?",
        options: [
          "Over 4 million people",
          "Around 40,000 people",
          "Exactly 150,000 people",
          "Fewer than 10,000 people",
        ],
        answerIndex: 0,
        explanation:
          "By September 2019, Fridays for Future had scaled from one teenager outside the Swedish Parliament to over 4 million marchers across more than 150 countries in a single week—demonstrating the unprecedented speed and low cost of digital mobilisation. Underestimating the scale (such as picking 40,000) misses why historians contrast viral reach with slower policy change.",
        hints: [
          "Recall the discovery problem in Section 1: millions marched worldwide within 13 months.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "modern-protests-digital-age",
        question: "In what year was the Black Lives Matter movement originally founded, seven years before smartphone footage propelled worldwide solidarity marches in May–June 2020?",
        options: [
          "2006",
          "2018",
          "2010",
          "2013",
        ],
        answerIndex: 3,
        explanation:
          "Black Lives Matter was founded in 2013 and later surged globally in May–June 2020 after a teenager filmed the murder of George Floyd on a smartphone. A frequent date trap is confusing 2013 with 2006 (when Tarana Burke coined 'Me Too') or 2010 (when the Arab Spring began).",
        hints: [
          "Subtract seven years from the global May–June 2020 protest wave.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "modern-protests-digital-age",
        question: "Which encrypted messaging app is highlighted in the study guide alongside AirDrop and crowd-sourced maps as a tool used by decentralised digital pro-democracy crowds?",
        options: [
          "MySpace",
          "Telegram",
          "LinkedIn",
          "Pinterest",
        ],
        answerIndex: 1,
        explanation:
          "Digital pro-democracy protesters—such as in Hong Kong—used encrypted messaging apps like Telegram, peer-to-peer AirDrop, and crowd-sourced maps to coordinate decentralised routes and evade riot police. Students sometimes confuse general social networks with encrypted messaging tools chosen specifically for rapid, private coordination.",
        hints: [
          "Look for the encrypted messaging platform named in the 'Major 21st-Century Protest Waves' list.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "Why has the low barrier to digital participation been especially empowering for school-age activists in 21st-century campaigns like Fridays for Future?",
        options: [
          "Social media automatically grants voting rights to every student under eighteen",
          "Online hashtags replace the need for national parliaments to pass climate laws",
          "School students receive government grants whenever a protest video goes viral",
          "Non-voting youth can gain global visibility and moral urgency without a political party",
        ],
        answerIndex: 3,
        explanation:
          "Smartphones and social platforms let citizens too young to vote—or isolated geographically—mobilise peers internationally at minimal cost, giving youth moral urgency ahead of UN climate summits. A common misconception is confusing digital visibility and agenda-setting with automatic voting power or instant legislation.",
        hints: [
          "Think about why teenagers who cannot yet cast ballots rely heavily on public visibility and moral urgency.",
          "Check the 'Participation' dimension of the Strengths vs Limits table.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "How did 1950s and 1960s protest movements coordinate demonstrations and boycotts before smartphones and social media existed?",
        options: [
          "Through leaflet printing presses, church phone trees, unions, and local branches",
          "Through encrypted smartphone apps and anonymous satellite radio feeds",
          "Through instant global livestreams funded by colonial governors",
          "Through waiting for foreign armies to distribute printed timetables",
        ],
        answerIndex: 0,
        explanation:
          "Mid-20th-century campaigns built slower but deep offline networks—using mimeographed leaflets, Black church phone trees, trade unions, and local branches (like the INC, NAACP, SCLC, and ANC). Forgetting this slow institutional build leads students into the trap of assuming older movements were either effortless or disconnected from ordinary communities.",
        hints: [
          "Contrast 21st-century digital apps with the physical community infrastructure named in Section 1's opening paragraph.",
          "Think about how Montgomery residents organised 381 days of carpools in 1955–56.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "While smartphone citizen journalism lets activists bypass traditional media gatekeepers, what mirror-image vulnerability appears in the 'Gatekeepers' dimension of digital protest?",
        options: [
          "Smartphones are physically incapable of recording sound outdoors",
          "Traditional newspapers immediately print every hashtag without editing",
          "Misinformation, selectively edited clips, and echo chambers polarise audiences",
          "Citizen videos automatically erase all official government press releases",
        ],
        answerIndex: 2,
        explanation:
          "Removing editorial gatekeepers empowers eyewitnesses to expose abuses directly, yet its mirror-image risk is the rapid spread of misinformation, out-of-context edited clips, and polarising online echo chambers. Students often focus only on the advantage of bypassing state media while missing how unverified viral content can divide public sympathy.",
        hints: [
          "Pair every digital strength with its mirror-image vulnerability from the Strengths vs Limits table.",
          "What downside arises when anyone can upload and edit viral clips without fact-checkers?",
        ],
      },
      {
        id: "modern-protest-movements-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "Why is a horizontal, leaderless digital protest network initially harder for a repressive government to silence than a hierarchical 20th-century organisation?",
        options: [
          "Horizontal networks legally register every member as an international diplomat",
          "Authorities cannot easily paralyse the network by arresting one recognised leader",
          "Leaderless crowds are invisible to street surveillance cameras and police units",
          "Digital networks automatically convert every hashtag into an economic embargo",
        ],
        answerIndex: 1,
        explanation:
          "Older hierarchical groups faced the constant danger of authorities banning the party or jailing iconic leaders (as happened to Gandhi, King, and Mandela), whereas horizontal digital networks have no single spokesperson to arrest. However, students must avoid the trap of assuming leaderless safety translates into strong long-term bargaining power.",
        hints: [
          "Compare the diagram's risk for 20th-century mass organisations ('banning or jailing key leaders') with horizontal networks.",
          "What happens if police arrest one organiser in a decentralised crowd?",
        ],
      },
      {
        id: "modern-protest-movements-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "Which 2010–11 wave of pro-democracy uprisings is paired with Hong Kong (2014 & 2019) in the study guide as a landmark example of digital pro-democracy organising?",
        options: [
          "The Arab Spring",
          "The Indian Non-Cooperation Movement",
          "The Soweto Uprising",
          "The Defiance Campaign",
        ],
        answerIndex: 0,
        explanation:
          "The Arab Spring (2010–11) and Hong Kong pro-democracy protests (2014 & 2019) are the study guide's two key digital pro-democracy examples showing decentralised online coordination. A common date trap is confusing 21st-century digital uprisings with 20th-century campaigns like Soweto (1976) or the Defiance Campaign (1950s).",
        hints: [
          "Check the exact years: 2010–11.",
          "Eliminate 20th-century Indian and South African protest movements.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "How do youth delegations speaking directly at UN COP climate summits demonstrate BOTH the achievement and the limit of Fridays for Future?",
        options: [
          "Youth speakers signed binding fossil-fuel bans that cut emissions to zero by 2020",
          "UN summits banned all school students from entering diplomatic conference halls",
          "Youth speeches forced every airline and oil firm to close within twelve months",
          "They show huge agenda-setting visibility, yet global carbon emissions kept rising",
        ],
        answerIndex: 3,
        explanation:
          "As noted in the guide's Real-World links, youth delegations addressing UN climate conferences prove Fridays for Future's remarkable agenda-setting power—yet continuing rises in global carbon emissions expose the stubborn gap between high-profile speeches and binding international treaties. A common trap is mistaking international media visibility for completed policy victory.",
        hints: [
          "Distinguish clearly between setting the global agenda (awareness) and passing binding emissions treaties.",
          "Recall the discovery puzzle in Section 1: what kept rising even after 4 million marched?",
        ],
      },
      {
        id: "modern-protest-movements-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "How do modern ethical consumer boycotts and campaigns pressing pension funds to divest from polluting firms connect back to 20th-century protest history?",
        options: [
          "They imitate 1960s police surveillance techniques used during urban riots",
          "They reject economic pressure in favour of writing private government diaries",
          "They revive the economic leverage pioneered by *khadi* boycotts and apartheid divestment",
          "They prove that consumer spending has no effect on corporate or state decisions",
        ],
        answerIndex: 2,
        explanation:
          "Urging consumers and pension funds to withdraw money from unethical or fossil-fuel firms directly continues the financial leverage strategy used in India's *khadi* textile boycott (hurting Lancashire mills) and 1980s anti-apartheid divestment. Students sometimes miss this continuity by treating 21st-century protest as wholly unrelated to 20th-century economic tactics.",
        hints: [
          "Think about how withholding money or investment turns moral disapproval into financial cost.",
          "Connect modern green divestment with India's cloth boycott and 1980s South Africa.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "Why did a teenager's smartphone recording of George Floyd's murder in May 2020 ignite solidarity rallies as far away as London and Sydney within days?",
        options: [
          "Traditional television networks hid the video until courts approved global release",
          "Instant visual proof crossed borders immediately and made official denial impossible",
          "The United Nations passed an emergency law requiring global marches every June",
          "Smartphone apps automatically translated local laws into identical policies abroad",
        ],
        answerIndex: 1,
        explanation:
          "Eyewitness citizen video bypassed traditional gatekeepers, crossed national borders within hours, and made official denial impossible—sparking global solidarity demonstrations from London to Sydney. A common trap is assuming traditional broadcasters controlled the clip's release or confusing rapid global rallies with automatic international legislation.",
        hints: [
          "Think about why undeniable eyewitness footage changes what officials can plausibly claim.",
          "Contrast instant pocket-camera broadcasting with waiting for official press statements.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Which structural risk threatened hierarchical 20th-century mass organisations (such as the INC, SCLC, and ANC) far more acutely than horizontal digital networks?",
        options: [
          "Viral hashtags disappearing whenever social-media algorithms promoted sports news",
          "Total absence of recognised spokespeople able to negotiate with cabinet ministers",
          "Dependence on encrypted mobile apps vulnerable to nationwide broadband shutdowns",
          "States banning the organisation or imprisoning key national leaders to break momentum",
        ],
        answerIndex: 3,
        explanation:
          "As the Section 1 comparison diagram illustrates, hierarchical mass organisations had clear leadership and high staying power, yet remained vulnerable when regimes banned parties or jailed key leaders (such as the ANC after 1960). Students often reverse the two columns and assign digital vulnerabilities like algorithm shifts to 20th-century groups.",
        hints: [
          "Recall the red 'Risk' box at the bottom of the 20th-Century Mass Organisations column in Section 1.",
          "What happened to the ANC and Nelson Mandela after 1960?",
        ],
      },
      {
        id: "modern-protest-movements-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        question: "A student argues: 'Social media guarantees that modern protests succeed faster than older movements.' Why do historians reject this claim as a misconception?",
        options: [
          "Because social media platforms ban all political hashtags across democratic states",
          "Because 20th-century protests never used newspapers, radio, or television cameras",
          "Because rapid awareness does not overcome slacktivism, short cycles, and weak bargaining",
          "Because modern youth are completely uninterested in climate or civil rights issues",
        ],
        answerIndex: 2,
        explanation:
          "Social media dramatically accelerates awareness and global mobilisation, yet slacktivism, fleeting attention spans, and leaderless negotiation barriers often make converting outrage into lasting laws harder—not automatically faster. Confusing fast mobilisation with guaranteed legal success is a headline misconception in the study guide.",
        hints: [
          "Separate the speed of gathering attention from the difficulty of forcing binding legal reform.",
          "Recall Misconception #4 from the study guide.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "According to the Cross-Movement Comparison table, what is the chief 'External Timing' obstacle confronting Modern Climate Strikes (2018+) compared with historic breakthroughs?",
        options: [
          "Competing global crises and fragmented national interests across rival states",
          "A lack of smartphone cameras able to livestream school climate placards",
          "Total global agreement that fossil fuels ended completely in the 1990s",
          "Absence of any international summits where climate targets are debated",
        ],
        answerIndex: 0,
        explanation:
          "Whereas Britain's 1945 post-WWII exhaustion or the 1989 Cold War end concentrated external pressure on a single government, modern climate movements face competing global crises and fragmented national interests across nearly 200 sovereign states. Students often miss external context and blame modern youth activists alone for slow emissions cuts.",
        hints: [
          "Check the final column ('Key External Timing') in the Section 2 comparison table.",
          "Why is winning agreement across dozens of rival governments harder than pressuring one state?",
        ],
      },
      {
        id: "modern-protest-movements-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "modern-protests-digital-age",
        question: "Combining the 'Participation' and 'Structure' limits of digital protest, why can a viral campaign generate millions of reposts yet still fail to force concessions from a stubborn regime?",
        options: [
          "Reposts automatically freeze bank accounts before leaders can sign treaties",
          "Clicks avoid sustained economic sacrifice while leaderless networks lack negotiators",
          "Governments cannot read hashtags unless printed onto traditional paper leaflets",
          "Millions of reposts legally prohibit activists from holding peaceful marches",
        ],
        answerIndex: 1,
        explanation:
          "Low-effort online sharing (slacktivism) imposes minimal economic or political cost on rulers, while the absence of recognised spokespeople and offline committees stops the movement from bargaining for concrete compromises or pivoting tactics. Treating click counts as equivalent to sustained boycotts or formal negotiation is a major analytical trap.",
        hints: [
          "Link the Participation limit (slacktivism) directly to the Structure limit (leaderless bargaining).",
          "What forces a stubborn government to make concessions—online likes or sustained economic and political leverage?",
        ],
      },
      {
        id: "modern-protest-movements-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "modern-protests-digital-age",
        question: "Why does the eleven-year arc of #MeToo (2006–17) dismantle the myth that 21st-century protest breakthroughs spring purely from overnight social-media luck?",
        options: [
          "Because #MeToo refused to allow any survivors to share stories on social media",
          "Because #MeToo was invented in 2017 by television executives to sell cinema tickets",
          "Because Tarana Burke spent a decade building offline survivor support before hashtags scaled it",
          "Because #MeToo relied strictly on 1960s church phone trees instead of digital tools",
        ],
        answerIndex: 2,
        explanation:
          "Tarana Burke's quiet community organising starting in 2006 built the survivor-centred language and offline foundation that allowed the October 2017 hashtag wave to scale rapidly and push NDA legal reforms. Seeing only the 2017 viral explosion falls into the trap of erasing years of offline grassroots preparation.",
        hints: [
          "Compare what happened in 2006 with what happened eleven years later in October 2017.",
          "Recall the 'Think Deeper' question at the end of Section 1.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "Contrast the staying power of the 1955–56 Montgomery Bus Boycott with a typical viral hashtag campaign: what offline groundwork enabled Montgomery commuters to hold out for 381 days?",
        options: [
          "Black churches, the Women's Political Council, organised carpools, and NAACP lawyers",
          "Encrypted messaging apps, social-media influencers, and automated taxi drones",
          "Instant intervention by the British Labour government and the United Nations",
          "Spontaneous individual decisions made without any local meetings or transport plans",
        ],
        answerIndex: 0,
        explanation:
          "Montgomery did not survive 381 days on fleeting outrage: pre-existing Black churches, Jo Ann Robinson's Women's Political Council, disciplined carpool dispatch networks, and NAACP legal challenges (*Browder v. Gayle*) provided the offline muscle that viral campaigns often skip. Assuming historic boycotts were spontaneous misses the central lesson of Zeynep Tufekci's comparison.",
        hints: [
          "Think about the institutions that kept thousands of commuters getting to work every day for over a year.",
          "Connect Montgomery's offline muscle with Tufekci's warning about skipping slow institution-building.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "modern-protests-digital-age",
        question: "How can a modern authoritarian state turn the exact same digital ecosystem used by protesters into an instrument of counter-protest repression?",
        options: [
          "By printing more paper leaflets than student protesters can distribute locally",
          "By replacing every smartphone tower with 1930s colonial telegraph wires",
          "By requiring peaceful marchers to join international trade unions before rallying",
          "By combining facial recognition, phone tracking, internet blackouts, and disinformation",
        ],
        answerIndex: 3,
        explanation:
          "Modern states weaponise the same digital networks activists rely on—cutting off internet access during demonstrations, identifying marchers through facial recognition and smartphone surveillance, blocking encrypted apps, and flooding feeds with disinformation. A common misconception is viewing digital technology as strictly pro-protester rather than contested by states as well.",
        hints: [
          "Think about how governments exploit smartphones and platforms once protests escalate.",
          "Check the vulnerabilities in both the 'Gatekeepers' and 'State Response' rows of Section 1.",
        ],
      },
      {
        id: "modern-protest-movements-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "A Year 9 student writes: 'People protested on social media about climate change and got lots of views, so modern protest works.' Which two improvements best lift this answer to top-band quality?",
        options: [
          "Remove all dates and argue that older 20th-century protests never achieved anything",
          "Name a specific campaign like Fridays for Future and contrast awareness with binding law",
          "Claim that every social-media post is completely biased and therefore historically useless",
          "List the names of five smartphone brands without mentioning emissions or government policy",
        ],
        answerIndex: 1,
        explanation:
          "Top-band exam technique avoids vague phrases like 'people protested on social media' by naming concrete campaigns (such as Fridays for Future's 4+ million marchers across 150+ countries) and explicitly distinguishing rapid global awareness from securing binding emissions legislation. Confusing high online views with policy success is a core exam mistake highlighted in the guide.",
        hints: [
          "Check Exam Mistake #7 ('vague phrases') and Section 1 Strategy #2 ('awareness vs binding reform').",
          "What concrete campaign and what analytical distinction are missing from the student's sentence?",
        ],
      },
    ],
  },
  {
    id: "modern-protest-movements-m5",
    title: "MCQ Paper 5: Comparing Historic Protest Movements (India, US & South Africa)",
    questions: [
      {
        id: "modern-protest-movements-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-protest-success",
        question: "In the mnemonic 'Go Make Every Organisation Thrive' for the five ingredients of protest success, what does the final letter 'T' represent?",
        options: [
          "Television cameras owned exclusively by colonial empires",
          "Timing—favourable external context such as WWII or 1989",
          "Tax cuts promised voluntarily by ruling monarchs",
          "Treaties signed without any grassroots demonstrations",
        ],
        answerIndex: 1,
        explanation:
          "'Go Make Every Organisation Thrive' stands for Goal (clear & focused), Moral discipline/sympathy, Economic/political leverage, Organisation & leadership, and Timing (favourable external context like WWII in 1945 or the Cold War's end in 1989). A common trap is mistaking 'T' for 'Television'—media belongs under Moral sympathy rather than External timing.",
        hints: [
          "Recall the fifth ingredient in the Section 2 diagram that links WWII, the Cold War, and 1989.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-protest-success",
        question: "Roughly how many years did South Africa's Anti-Apartheid struggle last from the start of apartheid rule in 1948 to multiracial democracy in 1994?",
        options: [
          "12 years",
          "28 years",
          "75 years",
          "46 years",
        ],
        answerIndex: 3,
        explanation:
          "From 1948 to 1994 spans 46 years (`1994 − 1948 = 46`), far longer than the 381-day Montgomery Bus Boycott or the roughly 28-year Indian mass struggle from Amritsar (1919) to 1947. Picking 28 years is a classic cross-movement trap that confuses South Africa's timeline with India's 1919–47 span.",
        hints: [
          "Subtract 1948 from 1994 to verify the exact span highlighted in Section 2's opening puzzle.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-protest-success",
        question: "What term describes Mahatma Gandhi's disciplined non-violent direct action ('truth-force') used to expose British colonial injustice during Indian Independence campaigns?",
        options: [
          "Satyagraha",
          "Khadi",
          "Slacktivism",
          "Provenance",
        ],
        answerIndex: 0,
        explanation:
          "*Satyagraha* ('truth-force') was Gandhi's disciplined non-violent civil disobedience, designed to maintain moral authority even under police batons. A frequent vocabulary trap is confusing *satyagraha* with *khadi*—the homespun Indian cloth used in economic boycotts against Lancashire mills.",
        hints: [
          "Distinguish the philosophy of non-violent civil disobedience from the homespun cloth boycott.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-protest-success",
        question: "Which 1919 tragedy in British India is paired with the 1930 Salt March in the Cross-Movement Comparison table as a turning-point moral shock against colonial rule?",
        options: [
          "The Sharpeville Massacre",
          "The Soweto Uprising",
          "The Amritsar Massacre",
          "The Selma Bridge March",
        ],
        answerIndex: 2,
        explanation:
          "The 1919 Amritsar Massacre and 1930 Salt March shattered Britain's moral claim to rule India fairly, marking the start and escalation of mass anti-colonial mobilisation up to 1947. A common trap is confusing 1919 Amritsar (India) with 1960 Sharpeville or 1976 Soweto (both in apartheid South Africa).",
        hints: [
          "Match the exact date (1919) and country (British India).",
        ],
      },
      {
        id: "modern-protest-movements-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Why did repealing the British Salt Tax, ending Montgomery bus segregation, and abolishing South Africa's Pass Laws work so effectively as early campaign targets?",
        options: [
          "Concrete, visible targets unified everyday citizens around winnable milestones",
          "Ruling governments had already promised to abolish all three laws voluntarily",
          "Each target affected only wealthy lawyers rather than ordinary families",
          "None of those three grievances required sustained marches or economic sacrifice",
        ],
        answerIndex: 0,
        explanation:
          "Clear, focused goals transform sweeping ideals like 'freedom' into concrete, everyday targets that ordinary families understand and rally behind—offering visible milestones of progress. A common misconception is assuming protests succeed better with vague slogans, whereas history shows concrete targets build sharper focus and coalition unity.",
        hints: [
          "Think about Ingredient 1 of the Five Ingredients of Protest Success.",
          "Why is 'desegregate city buses' easier to rally behind than an abstract slogan?",
        ],
      },
      {
        id: "modern-protest-movements-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Which trio of South African organisations is cited in the study guide as the deep institutional backbone behind sustained anti-apartheid resistance?",
        options: [
          "The Indian National Congress, SCLC, and the Women's Political Council",
          "The NAACP, SNCC, and the Swedish Fridays for Future committee",
          "The ANC, the United Democratic Front (UDF), and COSATU trade unions",
          "The British Labour Party, US Supreme Court, and Lancashire textile unions",
        ],
        answerIndex: 2,
        explanation:
          "Behind iconic leader Nelson Mandela stood deep South African organisations: the African National Congress (ANC), the broad civic coalition United Democratic Front (UDF), and the COSATU trade union federation whose strikes disrupted the economy. Mixing up US groups (NAACP, SCLC, SNCC) with South African ones (ANC, UDF, COSATU) is a frequent revision trap.",
        hints: [
          "Filter out organisations from India and the United States first.",
          "Recall the civic coalition and trade-union federation that paralysed South African townships in the 1980s.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "What armed sabotage wing emerged in South Africa after the apartheid regime outlawed peaceful opposition parties following the 1960 Sharpeville Massacre?",
        options: [
          "The Women's Political Council",
          "Umkhonto we Sizwe",
          "The Student Nonviolent Coordinating Committee",
          "The Quit India Congress Committee",
        ],
        answerIndex: 1,
        explanation:
          "When apartheid banned legal peaceful parties after the 1960 Sharpeville Massacre, anti-apartheid resistance survived partly through underground networks and armed sabotage led by *Umkhonto we Sizwe*, alongside later youth uprisings and civic coalitions. Students sometimes confuse it with strictly non-violent US committees like SNCC or Montgomery's Women's Political Council.",
        hints: [
          "Look for the South African underground armed sabotage wing named in Section 2, Ingredient 4.",
          "Eliminate US Civil Rights and Indian Independence groups.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "How did the primary media channels that amplified moral shock against state brutality evolve across 1930 India, 1963–65 USA, and 2020 anti-racism protests?",
        options: [
          "From smartphones in 1930 to church phone trees in 1963 and telegrams in 2020",
          "From live television in 1930 to silent radio in 1963 and printed posters in 2020",
          "From encrypted apps in 1930 to newspapers in 1963 and cinema newsreels in 2020",
          "From newspapers in 1930 to television in 1963–65 and smartphones in 2020",
        ],
        answerIndex: 3,
        explanation:
          "Across nearly a century, the same mechanism—exposing state violence against disciplined protesters—shifted across media technologies: international newspapers in 1930 (Salt March), network television in 1963–65 (Birmingham and Selma), and pocket smartphones in 2020 (citizen journalism). Reversing chronology or placing TV in 1930 India is a classic anachronism trap.",
        hints: [
          "Match each historical era (1930, 1963–65, 2020) with the dominant mass-communication technology of its time.",
          "Check Section 2, Ingredient 2 ('Moral Discipline & Public Sympathy').",
        ],
      },
      {
        id: "modern-protest-movements-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Why do Year 9 historians classify the claim 'Non-violent marches alone automatically forced empires and segregationist regimes to surrender' as a misconception?",
        options: [
          "Because non-violent campaigns failed in every single 20th-century country",
          "Because non-violent discipline prevented newspapers from reporting police brutality",
          "Because lasting victory usually also needed economic leverage, organisation, and timing",
          "Because governments only ever responded to armed revolutions across all history",
        ],
        answerIndex: 2,
        explanation:
          "Non-violent discipline was vital for winning moral sympathy, yet governments rarely conceded on conscience alone: lasting legal victories combined moral pressure with economic leverage (boycotts/sanctions), resilient organisations, and favourable external timing. Falling for the opposite extreme ('non-violence never works') is an equally serious misconception.",
        hints: [
          "Avoid both extremes: 'non-violence alone instantly wins' AND 'non-violence never works'.",
          "Recall Misconception #5 in the study guide.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Under which specific condition does non-violent protest achieve its sharpest political impact when authorities retaliate with batons, police dogs, or gunfire?",
        options: [
          "When media exposes brutality to audiences holding political or economic power over the regime",
          "When protesters keep every confrontation completely secret from domestic and foreign press",
          "When activists immediately dissolve all local branches after the first wave of arrests",
          "When foreign governments promise to ignore human rights abuses in exchange for trade",
        ],
        answerIndex: 0,
        explanation:
          "Moral shock turns into political pressure when media broadcasts state brutality to audiences capable of imposing real costs—such as British voters/global opinion in 1930, US northern voters and Washington in 1963–65, or Western banks and sports bodies against apartheid. Assuming brutality alone always causes rulers to repent ignores the crucial role of media and leverage.",
        hints: [
          "Think about *who* needs to see state brutality for the regime to feel real pressure.",
          "Check Key Point #2 in Section 2 of the study guide.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "How did Britain's July 1945 general election alter the external political timing facing the Indian Independence movement?",
        options: [
          "Winston Churchill won a landslide victory pledging permanent British rule in Delhi",
          "Britain transferred control of the Indian Raj directly to the Soviet Union",
          "Parliament repealed the Salt Tax in 1945 while delaying independence until 1994",
          "Clement Attlee's Labour government took office and favoured decolonising bankrupt Britain",
        ],
        answerIndex: 3,
        explanation:
          "In July 1945, Clement Attlee's Labour Party defeated Winston Churchill—who strongly opposed Indian independence—bringing in a government that recognised post-WWII bankrupt Britain lacked the money and political will to hold India against mass protest. Confusing Churchill (who opposed independence) with Attlee is a classic exam trap.",
        hints: [
          "Remember who defeated Winston Churchill in Britain's July 1945 election.",
          "Link Britain's post-WWII finances with the new government's attitude toward empire.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Alongside the Montgomery Bus Boycott, which political leverage inside the United States helped secure the 1964 Civil Rights Act and 1965 Voting Rights Act?",
        options: [
          "International sports boycotts expelling American teams from Olympic tournaments",
          "Growing Black voter blocs and President Lyndon B. Johnson's lobbying in Congress",
          "A boycott of British Lancashire textiles organised by Alabama cotton mills",
          "The collapse of the Berlin Wall removing Soviet influence inside southern states",
        ],
        answerIndex: 1,
        explanation:
          "Inside the United States, growing Black voter blocs in northern states and President Lyndon B. Johnson's legislative skill in Congress translated protest pressure into binding federal laws (1964 and 1965). Students frequently confuse economic weapons across movements—mixing Lancashire textiles (India) or global sports boycotts (South Africa) into US Civil Rights.",
        hints: [
          "Check the 'Economic / Political Leverage' column for US Civil Rights in the Section 2 comparison table.",
          "Eliminate Indian cloth boycotts, South African sports boycotts, and 1989 events.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "How did international banking sanctions, divestment, and township strikes affect South Africa's apartheid regime by the late 1980s?",
        options: [
          "They pushed South Africa's economy into severe crisis, making apartheid unaffordable",
          "They triggered an instant boom in foreign bank loans supporting Pretoria's police",
          "They forced the US Supreme Court to strike down South Africa's Pass Laws in 1986",
          "They persuaded the ANC to dissolve COSATU trade unions and end all boycotts",
        ],
        answerIndex: 0,
        explanation:
          "Combined external pressure (global banking sanctions, foreign bank loan refusals, divestment, sports boycotts) and internal disruption (township rent boycotts and COSATU strikes) drove South Africa's economy into crisis by the late 1980s—helping compel F.W. de Klerk to negotiate in 1990. Claiming US federal courts could overturn South African sovereign law confuses US and South African constitutional systems.",
        hints: [
          "Think about how external financial sanctions and internal strikes reinforced each other by the late 1980s.",
          "Remember why Pretoria could no longer afford to sustain white minority rule indefinitely.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "In political scientist Erica Chenoweth's study of over 300 campaigns, which internal state shift helps explain why mass non-violent movements succeed roughly twice as often as violent ones?",
        options: [
          "Non-violent protesters automatically receive superior military weapons from allies",
          "Authoritarian armies legally forbid soldiers from guarding government ministries",
          "Violent rebellions never attract newspaper reporters or foreign diplomats",
          "Broad peaceful crowds trigger defections among state officials and security forces",
        ],
        answerIndex: 3,
        explanation:
          "Chenoweth found non-violence works not by magic, but because lower participation barriers draw diverse everyday citizens—families, elders, workers, students—making state personnel (soldiers, police, bureaucrats) far more likely to defect rather than fire on peaceful fellow citizens, while multiplying economic leverage. Assuming non-violence wins automatically without coalition size misses her core mechanism.",
        hints: [
          "Recall the three mechanisms in Section 2's 'Why does this work?' box: wider coalitions, economic leverage, and…",
          "How do ordinary soldiers or civil servants react when huge peaceful crowds look like their own neighbours?",
        ],
      },
      {
        id: "modern-protest-movements-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        question: "Which tragic event of August 1947 illustrates the historian's rule that protest 'success' can be dramatic yet incomplete?",
        options: [
          "Britain refused to leave India until after the 1965 Voting Rights Act passed",
          "Indian independence arrived alongside violent communal Partition across South Asia",
          "Mahatma Gandhi ordered the Indian National Congress to restore the British Salt Tax",
          "The United Nations divided India's railways between Alabama and Pretoria",
        ],
        answerIndex: 1,
        explanation:
          "India achieved sovereign independence from the British Raj in August 1947, yet that historic victory came alongside devastating communal Partition violence—mirroring how US legal equality (1964–65) left economic wealth gaps and post-1994 South Africa inherited steep inequality. Treating 1947 as either 'total perfection' or 'complete failure' misses nuanced historical evaluation.",
        hints: [
          "Recall how Key Point #4 of Section 2 qualifies India's 1947 independence.",
          "Pair the constitutional victory won in 1947 with the human tragedy that accompanied it.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "How did the 1956 US Supreme Court decision *Browder v. Gayle* reveal the teamwork between two distinct ingredients of protest success in Montgomery?",
        options: [
          "External Cold War sanctions forced Alabama judges to resign before any boycott began",
          "Television speeches alone persuaded Montgomery's bus company to desegregate in one week",
          "Grassroots economic boycott pressure combined with resilient NAACP legal organisation",
          "Armed sabotage groups forced federal courts to rewrite Alabama's transport timetable",
        ],
        answerIndex: 2,
        explanation:
          "While ordinary Black commuters supplied 381 days of economic leverage by withdrawing ~75% of bus fares, institutional NAACP lawyers fought *Browder v. Gayle* (1956) through federal courts to secure binding constitutional desegregation. Crediting only the street boycott—or only the courtroom lawyers—misses how economic leverage and resilient organisation reinforced each other.",
        hints: [
          "Match the 381-day commuter boycott (economic leverage) with the organisation that argued *Browder v. Gayle* in court.",
          "Recall how Section 2 explains why Montgomery moved faster than South Africa.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "Comparing US Civil Rights (1960s) with South African Anti-Apartheid (1960s–89), how did the SAME global Cold War affect the two struggles in opposite directions?",
        options: [
          "The Cold War forced both Washington and Pretoria to end segregation simultaneously in 1964",
          "The Cold War prevented any US president from mentioning civil rights until 1990",
          "The Cold War led the Soviet Union to fund segregationist governors across Alabama",
          "Cold War rivalry pressured the US to reform in the 1960s, yet shielded apartheid until 1989",
        ],
        answerIndex: 3,
        explanation:
          "In the 1960s, Soviet broadcasts of Birmingham police dogs embarrassed the USA internationally and accelerated federal civil rights laws; in contrast, Pretoria exploited Western Cold War fears by painting the banned ANC as Soviet-backed, delaying full Western sanctions until the Berlin Wall fell in 1989. Assuming 'the Cold War always helped protesters' is a subtle cross-movement trap.",
        hints: [
          "Compare how Washington reacted to Soviet propaganda in 1963 with why Western powers hesitated to sanction Pretoria before 1989.",
          "Did Cold War anti-communism accelerate or delay Western pressure on South Africa?",
        ],
      },
      {
        id: "modern-protest-movements-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "Why did South Africa's Anti-Apartheid movement deploy a broader mix of tactics—peaceful Defiance Campaigns, *Umkhonto we Sizwe* sabotage, youth uprisings, civic strikes, and global sanctions—than the 1955–56 Montgomery boycott?",
        options: [
          "South African protesters had no interest in economic boycotts or moral sympathy",
          "Apartheid controlled the sovereign state and banned legal parties after 1960, forcing adaptation",
          "Montgomery activists were forbidden from challenging laws in US federal courts",
          "Global newspapers refused to print any photographs of Soweto until the year 2000",
        ],
        answerIndex: 1,
        explanation:
          "Because South Africa's white minority parliament controlled the entire state, courts, and army—and outlawed peaceful opposition parties after Sharpeville (1960)—anti-apartheid activists could not rely on a single local boycott or higher federal court, forcing multi-front adaptation across underground sabotage, Soweto (1976), UDF/COSATU strikes, and international sanctions. Judging South African tactics without noticing the 1960 party bans misses key historical context.",
        hints: [
          "Compare having a US Supreme Court above Alabama versus confronting a sovereign regime that banned peaceful parties.",
          "Think about how repression after 1960 forced the movement to diversify its tactics.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "historical-interpretations",
        question: "An economic historian concludes that apartheid ended mainly due to 1980s foreign bank loan refusals and currency crisis. Which counter-evidence would a grassroots social historian add to build a fuller picture?",
        options: [
          "Soweto student uprisings (1976), township rent boycotts, and COSATU union strikes",
          "British Prime Minister Clement Attlee's 1945 Labour election manifesto in London",
          "President Lyndon B. Johnson's 1964 phone negotiations with Southern US senators",
          "Viceroy Lord Irwin's confidential April 1930 telegram warning against arresting Gandhi",
        ],
        answerIndex: 0,
        explanation:
          "An economic historian spotlights GDP, banking sanctions, and divestment, whereas a social historian adds internal bottom-up resistance—such as the 1976 Soweto youth uprising, township rent boycotts, and COSATU/UDF strikes that made townships ungovernable and scared foreign banks away in the first place. Mixing in British or US evidence fails to test a South African interpretation accurately.",
        hints: [
          "Pick the evidence that is BOTH from South Africa AND bottom-up grassroots social history.",
          "Think about what internal turmoil helped trigger foreign investor panic in the 1980s.",
        ],
      },
      {
        id: "modern-protest-movements-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        question: "Comparing Indian Independence, US Civil Rights, Anti-Apartheid, and Modern Climate Strikes, why has growing green divestment not yet replicated the rapid local victory of the 1955 Montgomery Bus Boycott?",
        options: [
          "Modern climate activists refuse to hold weekly strikes or attend international summits",
          "No universities or pension funds anywhere have ever considered fossil-fuel divestment",
          "Global fossil-fuel dependence spans ~200 rival states with no single court to compel cuts",
          "Montgomery commuters won strictly because international airlines stopped flying to Alabama",
        ],
        answerIndex: 2,
        explanation:
          "Montgomery withdrew ~75% of one city bus company's fares under a US Supreme Court able to enforce desegregation, whereas decarbonising global industry involves huge entrenched fossil-fuel reliance across nearly 200 sovereign nations with competing economic interests and no single binding global court. Overlooking the difference in target scale and institutional enforcement is a major analytical trap.",
        hints: [
          "Compare the scale of economic leverage and legal enforcement in one US city versus the global energy economy.",
          "Check the final row ('Modern Climate Strikes') of Section 2's comparison table.",
        ],
      },
    ],
  },
  {
    id: "modern-protest-movements-m6",
    title: "MCQ Paper 6: Source Evaluation (NOP) & Historical Interpretations Mastery",
    questions: [
      {
        id: "modern-protest-movements-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "source-provenance-nop",
        question: "In the source-evaluation formula C + NOP + OK, what does the opening letter 'C' instruct a historian to examine first?",
        options: [
          "Chronology of the century after the document was printed",
          "Criticism of the historian who wrote the school textbook",
          "Circulation figures of every rival newspaper in the country",
          "Content—quoting specific claims or details and noting omissions",
        ],
        answerIndex: 3,
        explanation:
          "C + NOP + OK stands for Content (quoting exact claims or visual details and spotting omissions) + Nature, Origin, Purpose + Own Knowledge. A frequent exam mistake is jumping straight into generic comments about provenance without first engaging closely with the source's actual Content.",
        hints: [
          "Think about what you must read or observe INSIDE the source before checking who wrote it.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "source-provenance-nop",
        question: "Which statement accurately defines the 'Purpose' element of provenance in the historian's NOP toolkit?",
        options: [
          "The archive shelf number where the original document is stored",
          "The reason the creator produced the source and its intended audience",
          "The exact calendar year when a later historian read the document",
          "Whether the document was written on parchment, film, or paper",
        ],
        answerIndex: 1,
        explanation:
          "Purpose asks WHY the source was produced and WHO it aimed to influence—such as persuading voters, reassuring anxious superiors, raising donations, or recording private doubts. A common trap is confusing Purpose with Nature (the format/medium like paper or film) or Origin (when and where it was made).",
        hints: [
          "Focus on the creator's goal and target audience rather than format or date.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "historical-interpretations",
        question: "A Year 9 student sorts four items on the 1930 Salt March into two folders: 'Primary Evidence from the Period' and 'Later Historical Interpretations'. Which item belongs in the 'Primary Evidence from the Period' folder?",
        options: [
          "A 1958 published biography celebrating Mahatma Gandhi's spiritual genius",
          "A 2022 museum gallery wall panel evaluating the 1930 Salt March",
          "A confidential April 1930 telegram from Viceroy Lord Irwin to London",
          "A 2019 university textbook comparing Indian and South African protests",
        ],
        answerIndex: 2,
        explanation:
          "Viceroy Lord Irwin's April 1930 telegram was written by a direct participant *during* the Salt March, making it a contemporary primary source. Biographies, museum wall panels, and textbooks are created later to construct arguments from evidence, so they are historical interpretations—a distinction students frequently blur.",
        hints: [
          "Check which document was actually produced *during* the 1930 Salt March itself.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "historical-interpretations",
        question: "In the FECP checklist for why historians disagree, which letter explains why a gripping Hollywood biopic of Nelson Mandela emphasises personal drama while an academic book emphasises GDP and sanctions?",
        options: [
          "P — Purpose and audience",
          "C — Chronological order",
          "E — Eyewitness reliability",
          "F — Format of primary diaries",
        ],
        answerIndex: 0,
        explanation:
          "In FECP (Focus, Evidence, Context, Purpose), Purpose and audience shape how a story is told: a cinema biopic aims to move general viewers through one heroic protagonist, whereas an academic monograph analyses structural causes for scholars. Students often misremember FECP letters by confusing them with NOP provenance terms like primary diaries.",
        hints: [
          "Think about *why* a cinema film is made and *who* buys tickets compared with a university study.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "Why would a private letter written by a British district officer in April 1930 to his sister likely differ sharply in tone from an official press notice he issued that same afternoon?",
        options: [
          "Private letters from 1930 are classified as later secondary interpretations",
          "District officers were forbidden from mentioning Mahatma Gandhi in official notices",
          "The private letter lacked a public persuasion goal and could admit candid doubts",
          "Official colonial press notices always guaranteed 100% objective factual candour",
        ],
        answerIndex: 2,
        explanation:
          "Comparing Nature and Purpose reveals why tone shifts even from the same author on the same day: a private family letter has no public image to defend and often admits honest anxieties, whereas a public press notice aims to reassure readers that colonial order holds firm. Assuming every document by one author shares the same reliability ignores Nature and Purpose.",
        hints: [
          "Keep Origin (same man, same day) constant and compare how Nature and Purpose change.",
          "Which document aims to project public confidence versus share private thoughts?",
        ],
      },
      {
        id: "modern-protest-movements-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "A student evaluates a source by writing: 'Source A is a speech given by Martin Luther King Jr. in Washington in August 1963.' Why does this sentence stay stuck in the lower mark band?",
        options: [
          "Because Martin Luther King Jr. never spoke in Washington during August 1963",
          "Because it mechanically lists NOP facts without explaining how they affect usefulness",
          "Because speeches are prohibited from being analysed with the NOP framework",
          "Because examiners penalise any student who names the month and year of a source",
        ],
        answerIndex: 1,
        explanation:
          "Merely labelling Nature ('speech') and Origin ('King, August 1963') stays descriptive. Top-band answers explain *how* provenance shapes content and utility—for example, how addressing a vast televised rally aimed to unite Americans and pressure Congress for federal legislation. Mechanical NOP listing is Exam Mistake #1 in the study guide.",
        hints: [
          "Check Exam Mistake #1: what is missing after naming the format, speaker, and date?",
          "Ask: 'So what? How did being a public rally speech shape what he said?'",
        ],
      },
      {
        id: "modern-protest-movements-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "When checking the 'Origin' of a historical source, why is the time gap between an event and the source's creation such an important clue?",
        options: [
          "Documents written on the exact day of an event are automatically free from all bias",
          "Memoirs written thirty years later always erase the author's original nationality",
          "Any document older than fifty years automatically turns into a secondary textbook",
          "Immediate accounts capture heat-of-the-moment perspective, while later memoirs risk fading memory",
        ],
        answerIndex: 3,
        explanation:
          "Checking 'when' in Origin alerts historians to contrasting trade-offs: contemporary accounts capture vivid immediacy yet narrow heat-of-the-moment sightlines, whereas memoirs written decades later bring hindsight yet risk fading memory and self-polishing. Falling into the trap of assuming immediate sources are 'unbiased' misses how Origin interacts with Purpose.",
        hints: [
          "Compare a diary written during a 1955 boycott night with a memoir published in 1995.",
          "What does immediacy gain, and what can a 30- to 40-year gap distort?",
        ],
      },
      {
        id: "modern-protest-movements-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "A 1963 US civil rights fundraising leaflet mailed to northern church congregations praises calm courage in Birmingham while omitting tactical disagreements between youth and adult organisers. Which provenance factor BEST explains this omission?",
        options: [
          "Its fundraising Purpose led authors to project moral unity to inspire donations",
          "Leaflet printers in 1963 ran out of space after printing twenty words",
          "Civil rights groups never held private debates over protest strategy",
          "Northern church donors had already passed the 1965 Voting Rights Act",
        ],
        answerIndex: 0,
        explanation:
          "Linking Purpose directly to Omissions explains the silence: because the leaflet sought financial donations and moral solidarity from sympathetic northern churches, highlighting disciplined heroism while leaving out internal strategic splits best served its persuasive goal. Accepting a fundraising leaflet as a complete picture of internal debates is a classic source-reading trap.",
        hints: [
          "Ask who the intended audience was (northern church donors) and what the leaflet wanted them to do.",
          "Why would an appeal for donations leave out internal disagreements?",
        ],
      },
      {
        id: "modern-protest-movements-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "Why is a 2019 television documentary about the 1965 Selma marches classified as a 'historical interpretation' even though it plays authentic 1965 newsreel clips?",
        options: [
          "Because television documentaries are legally banned from showing real archive footage",
          "Because the 2019 filmmakers selected clips, wrote narration, and shaped a later argument",
          "Because authentic 1965 newsreel footage stops being primary evidence after fifty years",
          "Because historians classify every broadcast shown on television as fiction",
        ],
        answerIndex: 1,
        explanation:
          "Just like a museum exhibition holding real artefacts, a 2019 documentary *contains* primary newsreel clips while itself being a historical interpretation—because modern producers decide what to include, omit, edit, and narrate to argue why Selma mattered. Confusing embedded primary clips with the overall 2019 documentary's category is a frequent trap.",
        hints: [
          "Distinguish the 1965 footage inside the programme from the 2019 storytelling built around it.",
          "Recall the 'Your Turn' exercise in Section 4 of the study guide.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "Which two women organisers from the US Civil Rights Movement are specifically highlighted in the study guide as vital grassroots figures often overshadowed by 'Great Man' accounts?",
        options: [
          "Tarana Burke and Greta Thunberg",
          "Clement Attlee and Lyndon B. Johnson",
          "Jo Ann Robinson and Ella Baker",
          "Webb Miller and Viceroy Lord Irwin",
        ],
        answerIndex: 2,
        explanation:
          "Section 4 specifically cites Jo Ann Robinson (who organised flyers through Montgomery's Women's Political Council) and Ella Baker (who mentored student activists in SNCC) as crucial organisers erased when 'Great Man' accounts focus solely on famous male orators. Confusing 21st-century activists (Tarana Burke, Greta Thunberg) with 1950s–60s US Civil Rights organisers is an easy anachronism trap.",
        hints: [
          "Recall the two named women organisers in Montgomery and SNCC from Section 4.",
          "Eliminate 21st-century climate/#MeToo figures and male politicians or journalists.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "What is the key analytical limitation of relying solely on a strict grassroots (bottom-up) interpretation of protest movements?",
        options: [
          "It can understate how iconic leaders focused media attention and brokered legal deals",
          "It forbids historians from consulting oral-history interviews with ordinary citizens",
          "It exaggerates the importance of presidents while ignoring local students and workers",
          "It claims ordinary protesters played zero role in boycotts or township strikes",
        ],
        answerIndex: 0,
        explanation:
          "While grassroots history brilliantly reveals how ordinary citizens paralysed unjust systems on the ground, taking it to an extreme risks understating how towering national figures (Gandhi, King, Mandela) unified media attention and negotiated final constitutional settlements. Students often notice the limits of 'Great Man' history yet forget that purely bottom-up accounts have a mirror-image limit too.",
        hints: [
          "Check the 'Limit' bullet under Grassroots (Bottom-Up) Interpretation in Section 4.",
          "What vital work at the apex of the Protest Pyramid can a strictly bottom-up lens underplay?",
        ],
      },
      {
        id: "modern-protest-movements-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        question: "How does a historian properly use cross-referencing when two primary eyewitness accounts of a 1960 anti-apartheid protest sharply contradict one another?",
        options: [
          "Discard both sources immediately because disagreement proves both are forged",
          "Accept whichever source uses more dramatic emotional adjectives throughout",
          "Count which document is longer and treat its claims as total objective truth",
          "Check where independent details corroborate and use NOP to explain why viewpoints clash",
        ],
        answerIndex: 3,
        explanation:
          "Cross-referencing tests multiple viewpoints side by side: points where hostile sources independently agree carry strong factual weight, while clashes are explained by examining each creator's Nature, Origin, and Purpose alongside Own Knowledge. Throwing away contradicting sources—or blindly trusting the longer one—destroys historical detective work.",
        hints: [
          "Think of how a courtroom judge compares two conflicting witnesses rather than dismissing both.",
          "What does agreement between opposing sides suggest, and how does NOP explain disagreement?",
        ],
      },
      {
        id: "modern-protest-movements-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "Why does a museum curator designing an exhibition on empire or civil rights act as the creator of a historical interpretation?",
        options: [
          "Because museums manufacture fake primary objects instead of displaying real archives",
          "Because choosing which artefacts, voices, and wall labels to feature builds a framed argument",
          "Because museum exhibitions are never influenced by the era or audience visiting them",
          "Because only written university books can ever be questioned by Year 9 historians",
        ],
        answerIndex: 1,
        explanation:
          "As the guide's Real-World section explains, curators construct a historical interpretation whenever they choose which artefacts to spotlight, whose voices to include or omit, and how wall labels frame causation for modern visitors. Assuming only books count as interpretations overlooks exhibitions, documentaries, and films.",
        hints: [
          "Think about all the editorial choices curators make—selection, emphasis, captions, and target visitors.",
          "Check Real-World connection #3 ('Museum Curation & Public Memory').",
        ],
      },
      {
        id: "modern-protest-movements-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "historical-interpretations",
        question: "Which common Year 9 misconception about historical disagreement does the FECP framework directly refute?",
        options: [
          "The claim that historians disagree only because one got facts wrong or lied",
          "The idea that consulting different archives can produce different emphases",
          "The observation that historical questions evolve across different decades",
          "The view that biographies and economic histories serve different audiences",
        ],
        answerIndex: 0,
        explanation:
          "FECP proves that honest, careful historians who agree on every basic date can still reach contrasting interpretations because they apply different Focuses, weight different Evidence, write in different Contexts, and address different Purposes/audiences. Assuming disagreement means someone lied or blundered is Misconception #3 in the study guide.",
        hints: [
          "Recall the discovery puzzle in Section 4: neither South Africa historian lied about a single date.",
          "Look for the false claim about why two scholars publish different explanations.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "Read this extract from a 1986 South African government brochure handed out in London: 'South Africa remains a calm, prosperous gateway for European investors.' How should a historian judge its utility for studying late-apartheid South Africa?",
        options: [
          "Completely reliable for economic facts because government brochures are verified by courts",
          "Completely useless to historians because promotional bias removes all historical evidence",
          "A later secondary interpretation because it was printed outside South Africa in London",
          "Unreliable on actual stability, yet very useful for showing Pretoria's overseas propaganda",
        ],
        answerIndex: 3,
        explanation:
          "Own Knowledge exposes stark omissions: by 1986 township unrest, UDF/COSATU strikes, bank loan refusals, and global sanctions had plunged South Africa into crisis, making the brochure unreliable on reality. Yet its promotional Purpose (reassuring nervous European investors in London) gives it high utility for studying how the apartheid regime fought divestment through propaganda.",
        hints: [
          "Test the claim 'calm, prosperous' against your Own Knowledge of South Africa in the mid-to-late 1980s.",
          "Apply 'Useful FOR what?'—avoid both blind trust and calling it 'useless'.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "Why would a historian studying the 1930 Dharasana salt raid treat American journalist Webb Miller's eyewitness dispatch as stronger evidence of police beatings than a British colonial film unit's newsreel, yet STILL apply NOP to Miller?",
        options: [
          "Because foreign journalists never think about audience, drama, or newspaper sales",
          "Because colonial film units only filmed events occurring in Alabama and South Africa",
          "Because Miller lacked imperial motive to hide beatings, yet journalistic style still shaped emphasis",
          "Because eyewitness press dispatches require zero cross-referencing with Own Knowledge",
        ],
        answerIndex: 2,
        explanation:
          "As an independent American eyewitness journalist, Webb Miller had far less incentive to conceal British police violence than a colonial film unit aiming to project calm control—yet top historians apply NOP to EVERY source, checking how a reporter's dramatic phrasing and foreign readership shaped tone and selection. Treating a sympathetic eyewitness as '100% unbiased' is a classic subtle trap.",
        hints: [
          "Compare the Origin and Purpose of a British colonial film unit with an independent American journalist.",
          "Remember: even credible eyewitness reporters write for an audience and still warrant NOP scrutiny.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "historical-interpretations",
        question: "Historian X writes in 1962 spotlighting President Kennedy and Martin Luther King Jr.; Historian Y writes in 2015 spotlighting local Montgomery women, Greensboro students, and newly declassified Cold War memos. Which pair of FECP factors BEST explains this shift?",
        options: [
          "Context of the historian's era and newly available or reweighted Evidence",
          "Nature of colonial telegrams and slacktivism on social-media platforms",
          "Lack of primary newspapers in 1962 and censorship of all speeches in 2015",
          "Chronological confusion over whether 1962 came before or after 2015",
        ],
        answerIndex: 0,
        explanation:
          "Between 1962 and 2015, changing historical Context prompted scholars after the 1970s to ask new questions recovering women's and youth activism, while newly declassified Cold War government files and oral histories supplied fresh Evidence unavailable in 1962. Students sometimes mistakenly blame 1960s historians for 'bias' instead of recognising shifting Context and newly opened Evidence.",
        hints: [
          "Compare what changed between 1962 and 2015: the questions asked in each era AND which archives were open.",
          "Match those two changes to the letters in FECP.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "Two sources cover the 1955–56 Montgomery Bus Boycott: Source 1 is a bus company revenue ledger showing a ~75% fare plunge; Source 2 is a 1995 oral-history interview with a retired carpool driver. Why is using BOTH stronger than using either alone?",
        options: [
          "Because oral histories from 1995 replace the need to verify financial figures",
          "Because company ledgers automatically prove every driver's private emotions",
          "Because combining a ledger with an interview removes all provenance limits completely",
          "Because the ledger verifies economic leverage while the interview reveals grassroots endurance",
        ],
        answerIndex: 3,
        explanation:
          "Cross-referencing contrasting types of sources offsets each one's blind spots: the contemporary bus ledger gives hard quantitative proof of ~75% economic leverage yet omits human sacrifice, while the 1995 oral interview captures grassroots carpool endurance yet requires caution for fading memory over 40 years. Claiming two sources eliminate provenance limits altogether is an overstatement trap.",
        hints: [
          "Ask what quantitative numbers can prove versus what human lived-experience testimony can prove.",
          "Notice how each source fills a gap left by the other's Nature.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "historical-interpretations",
        question: "Interpretation E argues: 'The 1965 US Voting Rights Act passed solely because ordinary marchers at Selma shamed America on television.' Which evaluation demonstrates top-band Year 9 balance?",
        options: [
          "Totally convincing because television images alone write and pass federal statutes",
          "Unconvincing because the author was not marching on the Edmund Pettus Bridge in 1965",
          "Partially convincing: Selma's courage and TV shock were vital, yet it omits LBJ and Cold War context",
          "Incorrect because Selma happened in South Africa rather than Alabama in 1965",
        ],
        answerIndex: 2,
        explanation:
          "Top-band evaluation tests an interpretation with concrete Own Knowledge on BOTH sides: Selma's disciplined marchers and televised police violence created undeniable moral shock, yet claiming Selma 'solely' caused the Voting Rights Act omits President Lyndon B. Johnson's congressional bargaining, decades of NAACP/SNCC groundwork, Black voter blocs, and Cold War diplomatic pressure. Attacking the author for 'not being there' is Exam Mistake #5.",
        hints: [
          "Reject extremes ('totally convincing' or attacking the author for not being an eyewitness).",
          "Support the Selma grassroots/media claim while adding top-down political and external context.",
        ],
      },
      {
        id: "modern-protest-movements-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        question: "A historian's enquiry asks: 'What motivated ordinary school pupils to join the 2019 Fridays for Future climate strikes?' Between an annual UN global emissions spreadsheet and photographs of hand-painted student placards, which has higher utility for THIS enquiry—and why?",
        options: [
          "The UN spreadsheet, because numerical tables always beat visual sources in every enquiry",
          "The student placards, because the enquiry investigates pupils' voices and urgency, not statistics",
          "Neither source, because 2019 events are too recent to contain any primary sources",
          "The UN spreadsheet, because student placards are biased and therefore useless to historians",
        ],
        answerIndex: 1,
        explanation:
          "Utility always depends on the exact enquiry question ('Useful FOR what?'). To uncover pupils' personal motivations, slogans, and moral urgency, hand-painted student placards offer direct grassroots evidence—whereas a UN emissions spreadsheet measures carbon totals without explaining student emotions. Dismissing placards as 'biased = useless' or assuming statistics always outrank visual sources misses the core rule of utility.",
        hints: [
          "Re-read the exact enquiry question: is it measuring carbon tonnes or student motivation?",
          "Apply the golden question: 'Useful FOR what?'",
        ],
      },
    ],
  },
];
