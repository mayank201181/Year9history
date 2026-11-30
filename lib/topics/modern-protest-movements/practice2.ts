import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "modern-protest-movements-p3",
    title: "Written Paper 3: Digital Protest & Comparing Historic Movements",
    questions: [
      {
        id: "modern-protest-movements-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "modern-protests-digital-age",
        marks: 2,
        question:
          "Define **citizen journalism** and give one specific 21st-century protest example showing how it bypassed traditional media gatekeepers.",
        hints: [
          "Explain who films and shares the evidence, and what pocket technology makes it possible.",
          "Anchor your example in May–June 2020 anti-racism protests or Fridays for Future livestreams.",
        ],
        modelAnswer:
          "Citizen journalism occurs when ordinary eyewitnesses use smartphones and social media to record and broadcast unfolding events directly to the public without relying on state or corporate news editors. For example, in May–June 2020 a teenager's smartphone recording of George Floyd's murder spread worldwide within hours, making official denial impossible and sparking Black Lives Matter solidarity rallies from London to Sydney.",
        markScheme: [
          {
            point:
              "Defines citizen journalism accurately: ordinary eyewitnesses filming and broadcasting live events on smartphones/social media directly without traditional editors.",
            keywords: ["eyewitness", "smartphones", "broadcast", "ordinary", "record", "corporate"],
          },
          {
            point:
              "Gives a named 21st-century protest example showing global impact (e.g. George Floyd / May–June 2020 BLM solidarity rallies from London to Sydney, or Fridays for Future livestreams).",
            keywords: ["george floyd", "2020", "black lives matter", "london", "sydney", "livestream"],
          },
        ],
        commonError:
          "Confusing citizen journalism with professional newspaper reporting, or failing to name a concrete 21st-century example such as the May–June 2020 Black Lives Matter footage.",
      },
      {
        id: "modern-protest-movements-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "comparing-protest-success",
        marks: 2,
        question:
          "Explain how **clear, focused goals** and **moral discipline** each helped 20th-century protest movements win mass backing, giving one historical example for each.",
        hints: [
          "Contrast concrete everyday milestones (Salt Tax, Montgomery buses, Pass Laws) with sweeping abstract demands.",
          "Explain what happens when disciplined non-violent protesters face batons, fire hoses, or police dogs in front of media.",
        ],
        modelAnswer:
          "Clear, focused goals unite ordinary citizens around concrete, winnable milestones—such as repealing the British Salt Tax in 1930, desegregating Montgomery city buses in 1955–56, or abolishing South Africa's Pass Laws. Moral discipline through non-violent direct action—such as Gandhi's satyagraha or the 1963 Birmingham and 1965 Selma marches—creates a stark contrast when authorities reply with batons, police dogs, or fire hoses, winning vital public sympathy once media broadcasts the brutality.",
        markScheme: [
          {
            point:
              "Explains clear, focused goals creating concrete winnable milestones with a named example (Salt Tax, Montgomery buses, or Pass Laws).",
            keywords: ["milestones", "winnable", "salt tax", "montgomery", "pass laws", "concrete"],
          },
          {
            point:
              "Explains moral discipline / non-violence creating stark moral contrast against state brutality with a named example (satyagraha, Birmingham, Selma, or Defiance Campaigns).",
            keywords: ["satyagraha", "non-violent", "brutality", "sympathy", "birmingham", "selma", "batons"],
          },
        ],
        commonError:
          "Naming the two ingredients without explaining *how* each built public backing or omitting specific historical examples.",
      },
      {
        id: "modern-protest-movements-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        marks: 3,
        question:
          "Explain why a horizontal, leaderless digital protest network can be BOTH a tactical strength and a serious structural handicap when challenging a government.",
        hints: [
          "First compare arresting one leader in a 20th-century organisation versus policing a decentralised online crowd.",
          "Next ask who sits across the table from cabinet ministers to hammer out binding laws when nobody speaks for the whole movement.",
          "Connect this drawback to sociologist Zeynep Tufekci's concept of a 'tactical freeze'.",
        ],
        modelAnswer:
          "A horizontal, leaderless network is an initial strength because authorities cannot easily silence or decapitate the campaign by arresting or banning one iconic spokesperson—a constant danger faced by 20th-century hierarchies like the INC or ANC. However, lacking recognised representatives becomes a serious handicap when governments refuse to concede: decentralised crowds struggle to agree unified demands or negotiate binding legal compromises. As sociologist Zeynep Tufekci warns, scaling overnight without slow offline committees often creates a 'tactical freeze' when activists need to pivot strategy.",
        markScheme: [
          {
            point:
              "Explains the strength: authorities cannot easily silence or decapitate the movement by arresting or banning a single leader.",
            keywords: ["arrest", "decapitate", "silence", "banning", "single", "spokesperson"],
          },
          {
            point:
              "Explains the bargaining handicap: without recognised leaders or formal committees, movements struggle to unify demands or negotiate binding deals.",
            keywords: ["negotiate", "binding", "unified", "compromise", "recognised", "representatives"],
          },
          {
            point:
              "Links to tactical endurance / Zeynep Tufekci's 'tactical freeze' or contrast with deep historic institutions.",
            keywords: ["tactical freeze", "tufekci", "committees", "pivot", "offline"],
          },
        ],
        commonError:
          "Describing only why leaderless protests are hard to arrest while forgetting their weakness at negotiating binding legislation.",
      },
      {
        id: "modern-protest-movements-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        marks: 3,
        question:
          "Explain how the development of **#MeToo** between 2006 and 2017 illustrates the relationship between offline grassroots organising and viral digital amplification.",
        hints: [
          "Recall who originally created the phrase 'Me Too' in 2006 and what community work she did before social media intervened.",
          "Explain what changed eleven years later in October 2017 across multiple industries.",
          "Name one concrete legal reform that followed the viral wave in several countries.",
        ],
        modelAnswer:
          "Long before social media made the phrase globally famous, activist Tarana Burke founded 'Me Too' in 2006 through offline community organising to support survivors of sexual violence. Eleven years later, in October 2017, viral hashtags gave that grassroots groundwork global scale almost overnight, exposing workplace harassment across film, media, politics, and law. Combining a decade of survivor-centred foundation with rapid digital reach produced tangible impact, including legal reforms restricting non-disclosure agreements in several countries.",
        markScheme: [
          {
            point:
              "Identifies offline grassroots origin: Tarana Burke created 'Me Too' in 2006 through community work supporting survivors of sexual violence.",
            keywords: ["tarana burke", "2006", "survivors", "community", "sexual violence"],
          },
          {
            point:
              "Explains viral digital amplification in October 2017 exposing workplace harassment across film, media, politics, and law.",
            keywords: ["october 2017", "hashtag", "harassment", "workplace", "film", "politics"],
          },
          {
            point:
              "Identifies concrete policy/legal outcome: reforms governing non-disclosure agreements (NDAs) in several countries.",
            keywords: ["non-disclosure", "nda", "legal reforms", "reforms", "laws"],
          },
        ],
        commonError:
          "Claiming #MeToo started from scratch on social media in 2017 and erasing Tarana Burke's eleven years of offline grassroots work.",
      },
      {
        id: "modern-protest-movements-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        marks: 3,
        question:
          "A student claims that non-violent movements win simply because 'governments feel guilty and give in immediately'. Drawing on political scientist Erica Chenoweth's findings across 300+ campaigns, give THREE concrete mechanisms that actually explain why mass peaceful resistance succeeds roughly twice as often as armed struggle.",
        hints: [
          "Think about who feels willing and able to join a peaceful boycott versus an armed guerrilla group.",
          "Explain how much larger crowds affect economic disruption.",
          "Explain how broad peaceful participation affects loyalty among soldiers, police, and civil servants inside the regime.",
        ],
        modelAnswer:
          "Chenoweth's findings show that non-violent movements win not through magic, but because lower personal barriers allow much broader coalitions—families, elders, workers, and students—to participate openly. That larger participation base multiplies economic leverage through mass boycotts, strikes, and non-cooperation that make injustice financially unsustainable. Equally important, facing huge peaceful crowds made up of ordinary fellow citizens triggers defections among police, soldiers, and state officials reluctant to use lethal force.",
        markScheme: [
          {
            point:
              "Lower participation barriers attract far wider, more diverse coalitions (families, elders, workers, students).",
            keywords: ["barriers", "coalitions", "broad", "diverse", "families", "workers"],
          },
          {
            point:
              "Larger peaceful participation multiplies economic leverage (boycotts, strikes, non-cooperation).",
            keywords: ["economic", "leverage", "boycotts", "strikes", "unsustainable"],
          },
          {
            point:
              "Triggers defections and fractures loyalty inside the state, police, or military.",
            keywords: ["defections", "loyalty", "soldiers", "police", "officials", "state"],
          },
        ],
        commonError:
          "Claiming non-violence works 'because governments feel guilty immediately' or 'because police never shoot peaceful marchers', instead of explaining coalitions, leverage, and state defections.",
      },
      {
        id: "modern-protest-movements-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "modern-protests-digital-age",
        marks: 4,
        question:
          "Compare how pro-democracy protesters in the Arab Spring (2010–11) and Hong Kong (2014 & 2019) used digital tools to organise rapidly with how modern states countered those same technologies.",
        hints: [
          "Name specific digital tools cited in the guide (encrypted messaging apps like Telegram, AirDrop, crowd-sourced maps).",
          "Explain how those tools helped decentralised crowds react in real time.",
          "Contrast those advantages with specific digital state countermeasures (blackouts, surveillance, facial recognition, censorship).",
        ],
        modelAnswer:
          "Arab Spring activists used Facebook, Twitter, and YouTube to call protests and share footage, while Hong Kong protesters harnessed encrypted messaging apps such as Telegram, peer-to-peer AirDrop, and crowd-sourced maps to organise marches without a central headquarters. These tools allowed decentralised crowds to adapt routes in real time, share warnings instantaneously, and dodge riot police while bypassing official broadcasters. However, modern governments countered on the exact same digital battlefield by deploying internet blackouts, blocking apps, tracking mobile phones, using facial recognition surveillance, and spreading disinformation. Thus, while encryption speeds real-time coordination, state technological control still creates formidable limits.",
        markScheme: [
          {
            point:
              "Names specific activist digital tools: encrypted apps (Telegram), AirDrop, or crowd-sourced maps.",
            keywords: ["telegram", "encrypted", "airdrop", "crowd-sourced", "maps"],
          },
          {
            point:
              "Explains activist tactical gain: decentralised real-time adaptation, shifting routes, dodging riot police, or bypassing state media.",
            keywords: ["decentralised", "real time", "routes", "dodge", "riot police", "bypass"],
          },
          {
            point:
              "Names specific digital state countermeasures: internet blackouts/shutdowns, facial recognition, phone surveillance, blocking apps, or disinformation.",
            keywords: ["blackout", "shutdown", "facial recognition", "surveillance", "disinformation", "blocking"],
          },
          {
            point:
              "Reaches a balanced comparative point showing digital tech is contested by both protesters and states.",
            keywords: ["however", "limits", "battlefield", "contested", "control", "both"],
          },
        ],
        commonError:
          "Describing digital tools as one-sidedly pro-protester without explaining concrete state countermeasures such as internet shutdowns, facial recognition, and digital surveillance.",
      },
      {
        id: "modern-protest-movements-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        marks: 4,
        question:
          "Compare how **media amplification** of state brutality helped advance TWO 20th-century protest movements from Indian Independence, US Civil Rights, and Anti-Apartheid.",
        hints: [
          "First explain *why* media exposure turns state repression into moral shock and political pressure.",
          "Give a concrete event + media format for Movement 1 (e.g. 1930 Salt March newspapers; 1963 Birmingham / 1965 Selma TV).",
          "Give a concrete event + media format for Movement 2 (e.g. 1960 Sharpeville / 1976 Soweto photographs) and compare them directly.",
        ],
        modelAnswer:
          "Non-violent discipline produces maximum political impact when media broadcasts state brutality to audiences holding political or economic leverage over the regime. During Indian Independence, international print newspapers reporting police beatings against peaceful 1930 Salt March protesters shattered Britain's moral legitimacy abroad and at home. Three decades later in the US Civil Rights Movement, network television broadcasts of fire hoses and police dogs in Birmingham (1963) and beatings at Selma (1965) shocked northern voters and embarrassed Washington globally—just as photographs of Sharpeville (1960) and Soweto (1976) fuelled global outrage against apartheid. Although technologies evolved from print to television and photography, each amplified moral shock against violent repression.",
        markScheme: [
          {
            point:
              "Explains causal mechanism: exposing state brutality against peaceful protesters shocks audiences holding political or economic leverage.",
            keywords: ["audiences", "leverage", "moral", "shock", "legitimacy", "sympathy"],
          },
          {
            point:
              "Specific media + event evidence for Movement 1 (e.g. 1930 Salt March / Amritsar newspapers OR 1963 Birmingham / 1965 Selma television).",
            keywords: ["newspapers", "salt march", "1930", "amritsar", "television", "birmingham", "selma"],
          },
          {
            point:
              "Specific media + event evidence for a SECOND movement (e.g. 1960 Sharpeville / 1976 Soweto photographs OR second of India/US).",
            keywords: ["sharpeville", "soweto", "1960", "1976", "photographs", "photos", "fire hoses", "dogs"],
          },
          {
            point:
              "Makes an explicit thematic comparison across the two movements/media technologies rather than writing disconnected summaries.",
            keywords: ["evolved", "similar", "just as", "although", "both", "amplified"],
          },
        ],
        commonError:
          "Writing two separate country paragraphs without explicitly comparing how different media technologies (newspapers, television, photography) performed the same moral-shock role.",
      },
      {
        id: "modern-protest-movements-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-protest-success",
        marks: 4,
        question:
          "Explain why ending apartheid in South Africa (1948–94) took far longer and demanded a wider range of tactics than desegregating city buses in Montgomery (1955–56).",
        hints: [
          "Compare the scale of the target: one Alabama bus firm (75% Black fares) versus an entire sovereign national state.",
          "Compare legal routes: could South African activists appeal to a higher federal court like US activists did in *Browder v. Gayle* (1956)?",
          "Explain how South African tactics diversified after peaceful parties were banned in 1960, and why global financial pressure arrived only in the 1980s.",
        ],
        modelAnswer:
          "Montgomery activists targeted a single city transport firm where Black riders supplied roughly 75% of fares, inflicting immediate financial pain across 381 days, whereas apartheid controlled an entire sovereign state and national economy. Crucially, US campaigners could appeal above Alabama to the federal Supreme Court—winning Browder v. Gayle in 1956—whereas South Africa's white minority parliament controlled the national courts, police, and army. Once Pretoria banned peaceful parties after the 1960 Sharpeville Massacre, anti-apartheid resistance had to adapt across underground networks, Umkhonto we Sizwe sabotage, the 1976 Soweto youth uprising, and UDF/COSATU civic strikes. Only when crippling 1980s global banking sanctions and the 1989 Cold War thaw converged did Pretoria finally negotiate.",
        markScheme: [
          {
            point:
              "Contrasts scale of target: single city bus company (~75% fares, 381 days) versus an entire sovereign state and economy.",
            keywords: ["75%", "70%", "381", "single", "sovereign", "bus", "fares"],
          },
          {
            point:
              "Contrasts legal/constitutional structure: US federal Supreme Court (*Browder v. Gayle*, 1956) could overrule Alabama, whereas South Africa's white minority parliament controlled courts, police, and army.",
            keywords: ["supreme court", "browder", "federal", "parliament", "courts", "army"],
          },
          {
            point:
              "Explains tactical diversification after 1960 Sharpeville party bans: underground networks, *Umkhonto we Sizwe* sabotage, Soweto 1976, UDF/COSATU strikes.",
            keywords: ["sharpeville", "banned", "umkhonto", "sabotage", "soweto", "udf", "cosatu"],
          },
          {
            point:
              "Notes delayed international leverage: 1980s global banking sanctions, divestment, and the 1989 Cold War end took decades to converge.",
            keywords: ["1980s", "sanctions", "divestment", "1989", "cold war", "banks"],
          },
        ],
        commonError:
          "Implying South African activists were less determined than US protesters, instead of comparing constitutional power, scale of target, 1960 party bans, and delayed 1980s sanctions.",
      },
      {
        id: "modern-protest-movements-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "comparing-protest-success",
        marks: 5,
        question:
          "Evaluate how far **Cold War geopolitics** helped OR hindered 20th-century struggles against racial segregation in the United States and apartheid in South Africa.",
        hints: [
          "Examine the 1960s US Civil Rights Movement first: how did Soviet propaganda react to Birmingham and Selma television footage?",
          "Connect that international embarrassment to federal legislation under Presidents Kennedy and Lyndon B. Johnson.",
          "Now contrast South Africa before and after 1989: why did Western powers hesitate earlier, and what changed when the Berlin Wall fell?",
        ],
        modelAnswer:
          "Cold War geopolitics affected the two racial-equality struggles in strikingly opposite ways until 1989. In the United States during the 1960s, superpower rivalry actively helped civil rights campaigners: when Soviet media broadcast televised images of Birmingham police dogs (1963) and Selma beatings (1965) to newly independent African and Asian nations, America's claim to champion freedom looked hypocritical. That diplomatic embarrassment increased pressure on Presidents Kennedy and Lyndon B. Johnson to back the 1964 Civil Rights Act and 1965 Voting Rights Act. By contrast, the Cold War initially hindered Anti-Apartheid because Pretoria portrayed the banned ANC as Soviet-backed, making Western governments reluctant to impose full economic sanctions. Only when the Berlin Wall fell in 1989 and Cold War rivalry ended did Pretoria lose its anti-communist shield, intensifying financial pressure on F.W. de Klerk to unban the ANC in 1990. Overall, the same global conflict accelerated reform in America yet delayed external pressure on South Africa until strategic alignments shifted.",
        markScheme: [
          {
            point:
              "Explains how the Cold War helped US Civil Rights: Soviet propaganda broadcast Birmingham/Selma brutality, embarrassing US claims to global freedom.",
            keywords: ["soviet", "propaganda", "embarrass", "birmingham", "selma", "hypocritical"],
          },
          {
            point:
              "Links US Cold War pressure to federal breakthroughs: Kennedy and LBJ backing the 1964 Civil Rights Act and 1965 Voting Rights Act.",
            keywords: ["kennedy", "johnson", "1964", "1965", "voting rights", "civil rights act"],
          },
          {
            point:
              "Explains how the Cold War initially hindered Anti-Apartheid: Pretoria framed the banned ANC as Soviet-backed to deter Western sanctions.",
            keywords: ["hinder", "anti-communist", "reluctant", "anc", "western", "shield"],
          },
          {
            point:
              "Explains the 1989 turning point: fall of the Berlin Wall / end of Cold War intensified pressure on F.W. de Klerk to negotiate in 1990.",
            keywords: ["1989", "berlin wall", "de klerk", "1990", "unban", "negotiate"],
          },
          {
            point:
              "Reaches a nuanced comparative judgement contrasting how the same geopolitical conflict worked in opposite directions depending on alignment.",
            keywords: ["overall", "opposite", "accelerated", "delayed", "alignment", "contrast"],
          },
        ],
        commonError:
          "Assuming the Cold War automatically helped every anti-racism movement, missing how Pretoria used anti-communism to blunt Western sanctions before 1989.",
      },
      {
        id: "modern-protest-movements-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "modern-protests-digital-age",
        marks: 6,
        question:
          "'Youth climate strikes like Fridays for Future prove that 21st-century digital protests are more powerful than 20th-century mass movements.' How far do you agree? Use specific comparative evidence from modern climate strikes and at least TWO 20th-century movements.",
        hints: [
          "Start by giving the strongest case FOR digital power using exact Fridays for Future scale (August 2018 -> September 2019; 4+ million; 150+ countries; COP summits).",
          "Next analyse why digital scale has not yet delivered binding global emissions cuts (fossil-fuel reliance, ~200 rival states, slacktivism, leaderless bargaining).",
          "Compare thematically against TWO 20th-century campaigns (India, US Civil Rights, or Anti-Apartheid) on goals, organisation, economic leverage, and legal breakthroughs—then reach a balanced overall judgement.",
        ],
        modelAnswer:
          "In terms of speed, reach, and low-cost mobilisation, Fridays for Future appears vastly more powerful than earlier movements: Greta Thunberg's August 2018 solo protest outside the Swedish Parliament scaled within thirteen months to over 4 million marchers across more than 150 countries in September 2019, putting youth delegations directly inside UN COP climate summits without a political party. However, global carbon emissions kept rising because digital activism faces slacktivism, fleeting attention cycles, leaderless bargaining limits, and entrenched fossil-fuel reliance across nearly 200 competing sovereign nations. By comparison, 20th-century movements built slower yet deeper offline muscle around focused targets and binding legal leverage. In India, the Indian National Congress paired the 1930 Salt March and khadi cloth boycott hitting Lancashire mills with post-WWII British exhaustion under Clement Attlee (1945) to win 1947 sovereignty—though marred by Partition. Similarly, US Civil Rights paired 381 days of Montgomery bus fare boycotts (~75% revenue), NAACP/SCLC/SNCC networks, and televised Selma/Birmingham shock with Cold War pressure to secure the 1964–65 federal laws (while leaving economic inequality). Overall, I largely disagree with the statement: digital movements are superior at instant global awareness, yet 20th-century movements proved more effective at converting sustained offline organisation and economic leverage into binding constitutional change.",
        markScheme: [
          {
            point:
              "Supports digital power with specific Fridays for Future evidence (August 2018 solo strike -> 4+ million across 150+ countries by September 2019; youth at UN COP summits).",
            keywords: ["2018", "4 million", "150", "september 2019", "cop", "swedish"],
          },
          {
            point:
              "Identifies structural limitations of modern climate/digital protests (emissions kept rising, slacktivism, short attention cycles, leaderless bargaining, fossil-fuel reliance across rival nations).",
            keywords: ["emissions", "slacktivism", "leaderless", "fossil-fuel", "200", "attention"],
          },
          {
            point:
              "Specific comparative evidence from 20th-century Movement 1 (e.g. India: 1930 Salt March, khadi/Lancashire, INC, WWII/Attlee 1945 -> 1947 sovereignty).",
            keywords: ["salt march", "khadi", "lancashire", "attlee", "1947", "partition"],
          },
          {
            point:
              "Specific comparative evidence from a SECOND 20th-century movement (e.g. US Civil Rights: Montgomery 381 days/75%, NAACP/SCLC/SNCC, 1964–65 laws; OR South Africa: ANC/UDF/COSATU, sanctions, 1989 -> 1994).",
            keywords: ["montgomery", "381", "naacp", "1964", "anc", "udf", "sanctions", "1994"],
          },
          {
            point:
              "Explicit thematic comparison contrasting digital speed/awareness with older focused goals, offline institutions, and binding legal breakthroughs.",
            keywords: ["awareness", "offline", "binding", "leverage", "focused", "institutions"],
          },
          {
            point:
              "Clear, nuanced overall judgement ('largely disagree' / weighs both eras and qualifies partial success).",
            keywords: ["overall", "disagree", "superior", "effective", "constitutional", "converting"],
          },
        ],
        commonError:
          "Equating millions of global marchers and viral hashtags with guaranteed legal victory, or narrating countries separately without comparing themes side by side.",
      },
    ],
  },
  {
    id: "modern-protest-movements-p4",
    title: "Written Paper 4: Source Evaluation (NOP) & Historical Interpretations",
    questions: [
      {
        id: "modern-protest-movements-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "source-provenance-nop",
        marks: 2,
        question:
          "Explain the difference between a source's **reliability** and its **utility** (usefulness), giving one concrete historical example.",
        hints: [
          "Match one term to factual accuracy/trustworthiness and the other to value for a specific enquiry ('Useful FOR what?').",
          "Think of a regime propaganda poster or a segregationist newspaper editorial.",
        ],
        modelAnswer:
          "Reliability asks how far we can trust the factual accuracy of what a source claims, whereas utility asks how valuable a source is for answering a specific historical enquiry ('useful FOR what?'). For example, Nazi or apartheid propaganda has very low factual reliability for objective statistics, yet high utility for revealing the regime's fears, ideology, and persuasion methods.",
        markScheme: [
          {
            point:
              "Accurately distinguishes both terms: reliability = factual trustworthiness/accuracy; utility = value for answering a specific enquiry.",
            keywords: ["accuracy", "trust", "enquiry", "useful for", "specific", "factual"],
          },
          {
            point:
              "Provides a concrete historical example showing low reliability combined with high utility (e.g. Nazi, apartheid, or segregationist propaganda revealing ideology/fears/attitudes).",
            keywords: ["propaganda", "apartheid", "nazi", "segregationist", "ideology", "fears", "attitudes"],
          },
        ],
        commonError:
          "Treating 'reliability' and 'utility' as identical synonyms and concluding that an unreliable or biased source must therefore be useless.",
      },
      {
        id: "modern-protest-movements-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "historical-interpretations",
        marks: 2,
        question:
          "Distinguish clearly between a **contemporary primary source** and a **historical interpretation**, giving one named example of each from the protest movements you have studied.",
        hints: [
          "Focus on WHEN each is created and WHAT its creator is doing with evidence.",
          "Examples from the guide include Rosa Parks's 1955 arrest record or a 1976 Soweto flyer vs a 2019 Selma documentary or a 1958 Gandhi biography.",
        ],
        modelAnswer:
          "A primary source is evidence produced during the period being studied—or by a direct participant—such as Rosa Parks's December 1955 arrest record, Viceroy Irwin's April 1930 telegram, or a 1976 Soweto student flyer. In contrast, a historical interpretation is a later account created after the event that selects, connects, and evaluates evidence to argue how or why it happened—such as a 1958 biography of Gandhi, a 2019 documentary on Selma, or a 2022 Salt March museum exhibition.",
        markScheme: [
          {
            point:
              "Defines primary source (created during the period or by a direct participant) with a valid named example.",
            keywords: ["during", "participant", "arrest record", "1955", "telegram", "1930", "flyer", "1976"],
          },
          {
            point:
              "Defines historical interpretation (later account selecting/evaluating evidence to construct an argument) with a valid named example.",
            keywords: ["later", "argument", "selects", "biography", "documentary", "museum", "textbook"],
          },
        ],
        commonError:
          "Calling a modern documentary or museum exhibition a 'primary source' simply because it contains clips or artefacts from the past.",
      },
      {
        id: "modern-protest-movements-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        marks: 3,
        question:
          "Explain why a historian evaluating a 15-second viral smartphone video of a modern street protest must ask the exact same **NOP** questions used on a 1930 colonial document.",
        hints: [
          "Consider Nature & omissions: what is missing just before a 15-second clip starts or outside the phone camera's frame?",
          "Consider Origin: who actually filmed or uploaded the video, when, and where?",
          "Consider Purpose & testing: why did the uploader post it, and how should a historian verify it?",
        ],
        modelAnswer:
          "First, its Nature as a 15-second edited clip means framing and selective cropping create major omissions—hiding what provoked the clash moments before recording began or what occurred outside the camera lens. Second, checking Origin (who filmed and uploaded it, plus exact date and location) stops viewers from falling for recycled footage or second-hand reposts. Third, interrogating Purpose asks whether the uploader aimed to inform accurately, rally outrage, or polarise an online echo chamber—requiring cross-referencing with other witnesses and contextual knowledge.",
        markScheme: [
          {
            point:
              "Analyses Nature and omissions: short selective framing/cropping hides what happened immediately before or outside the lens.",
            keywords: ["framing", "omissions", "before", "outside", "lens", "cropped", "edited"],
          },
          {
            point:
              "Analyses Origin: verifying who filmed/uploaded it, when, and where (checking eyewitness vs recycled reposts).",
            keywords: ["uploaded", "filmed", "when", "where", "origin", "eyewitness", "recycled"],
          },
          {
            point:
              "Analyses Purpose and cross-referencing: checking whether it aims to provoke outrage/polarise echo chambers and verifying against other evidence.",
            keywords: ["purpose", "outrage", "echo chamber", "polarise", "cross-referenc", "verify"],
          },
        ],
        commonError:
          "Assuming 'cameras cannot lie' and treating an unverified 15-second smartphone clip as objective truth without checking framing, uploader origin, or purpose.",
      },
      {
        id: "modern-protest-movements-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        marks: 3,
        question:
          "A retired civil rights activist publishes a commercial memoir in 1996 recalling their role in the 1955–56 Montgomery Bus Boycott. Using NOP, explain ONE strength and TWO limitations of this source.",
        hints: [
          "Strength: focus on eyewitness Origin—what lived experience can a real participant supply?",
          "Limitation 1: focus on the 40-year time gap in Origin (1955 -> 1996).",
          "Limitation 2: focus on Nature and Purpose (a commercial published book shaping a legacy or selling copies).",
        ],
        modelAnswer:
          "A key strength is its eyewitness Origin: as a direct participant in Montgomery, the activist provides valuable personal insight into the everyday sacrifice, carpool solidarity, and determination needed to sustain a 381-day boycott. However, a first limitation comes from the 40-year time gap in Origin (1955 to 1996), as human memory naturally fades and details can blur or be reshaped with hindsight. A second limitation stems from Nature and Purpose: a commercial memoir published to sell copies and secure a proud legacy may polish the author's own courage while omitting tactical doubts or other local organisers' work.",
        markScheme: [
          {
            point:
              "Strength (eyewitness Origin): direct personal insight into everyday endurance, motives, or atmosphere of the 381-day boycott.",
            keywords: ["eyewitness", "participant", "personal", "endurance", "381", "carpool", "insight"],
          },
          {
            point:
              "Limitation 1 (time gap in Origin): ~40 years later memory fades and events get reshaped with hindsight.",
            keywords: ["40", "memory", "fades", "hindsight", "decades", "blur"],
          },
          {
            point:
              "Limitation 2 (Nature & Purpose): commercial memoir aiming to sell copies or protect a legacy may exaggerate heroism and omit flaws/others.",
            keywords: ["sell", "legacy", "polish", "commercial", "omit", "heroism", "purpose"],
          },
        ],
        commonError:
          "Dismissing the memoir completely because it was written later, instead of balancing its eyewitness value against the 40-year memory gap and commercial purpose.",
      },
      {
        id: "modern-protest-movements-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "historical-interpretations",
        marks: 3,
        question:
          "Compare the strengths and limitations of a **'Great Man' (top-down)** interpretation with a **grassroots (bottom-up)** interpretation of protest movements.",
        hints: [
          "Show BOTH a strength and a limitation for 'Great Man' history (using named leaders and overlooked groups).",
          "Show BOTH a strength and a limitation for grassroots history (using everyday action and national brokering).",
          "Finish by explaining why combining both layers produces the most convincing synthesis.",
        ],
        modelAnswer:
          "A 'Great Man' (top-down) interpretation effectively highlights visionary strategy, unifying speeches, and elite negotiations by iconic figures like Gandhi, Martin Luther King Jr., President Lyndon B. Johnson, or Nelson Mandela, yet it risks erasing ordinary marchers, women organisers such as Jo Ann Robinson and Ella Baker, and structural shocks. Conversely, a grassroots (bottom-up) lens uncovers how everyday citizens—Montgomery carpoolers, Greensboro sit-in students, Soweto pupils, and township strikers—actually paralysed unjust systems on the ground, though it can understate how national figures focused global media and brokered binding laws. Strongest historical analysis synthesises both layers alongside middle-tier networks like the NAACP, SNCC, and UDF.",
        markScheme: [
          {
            point:
              "Evaluates 'Great Man' strength (speeches, strategy, high-level deals) AND limit (erases ordinary marchers, women organisers like Jo Ann Robinson/Ella Baker, or structural factors).",
            keywords: ["speeches", "negotiations", "erasing", "jo ann robinson", "ella baker", "elite"],
          },
          {
            point:
              "Evaluates grassroots strength (mass everyday action paralysing systems, e.g. carpoolers/students/Soweto) AND limit (understates national media focus and legal settlements).",
            keywords: ["paralysed", "carpool", "soweto", "greensboro", "understate", "brokered", "settlements"],
          },
          {
            point:
              "Synthesises how both layers (and middle-tier organisations like NAACP/SNCC/UDF) depend on each other.",
            keywords: ["synthesi", "both layers", "naacp", "sncc", "udf", "interdepend", "combined"],
          },
        ],
        commonError:
          "Praising grassroots history as 'completely right' and 'Great Man' history as 'completely wrong', instead of weighing strengths and limits on BOTH sides.",
      },
      {
        id: "modern-protest-movements-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        marks: 4,
        question:
          "Source M is a confidential April 1930 telegram from Viceroy Lord Irwin in Delhi to the British Government in London: *'Gandhi's march to the sea attracts curious villagers, though our district officers expect excitement to subside once monsoon rains arrive. Arresting him prematurely would risk making him a martyr.'* Evaluate how useful Source M is for studying the impact of the 1930 Salt March.",
        hints: [
          "Quote or pinpoint concrete Content clues (villagers gathering + fear of making Gandhi a 'martyr').",
          "Apply NOP: why does a confidential official telegram from the Viceroy to London encourage candid strategic assessment?",
          "Test Irwin's monsoon prediction against Own Knowledge (what happened after 6 April 1930 at Dandi?) and end with a balanced utility judgement.",
        ],
        modelAnswer:
          "In its Content, Source M confirms that ordinary villagers were turning out along Gandhi's march and reveals acute British anxiety that arresting him prematurely would turn him into a 'martyr'. Its provenance increases trust in that admission: as a confidential government telegram (Nature) sent by the top colonial ruler in Delhi during the march (Origin) to brief London honestly on arrest strategy (Purpose), Irwin had far less motive to boast than in public propaganda. However, contextual Own Knowledge exposes Irwin's major miscalculation—rather than subsiding with monsoon rains, Gandhi breaking the salt law at Dandi on 6 April 1930 unleashed nationwide civil disobedience with over 60,000 arrests and global press shock. Therefore, Source M is highly useful for studying private British fears and early misjudgements, yet limited on its own for measuring Indian protesters' true resolve.",
        markScheme: [
          {
            point:
              "Analyses Content: notes villagers gathering and British fear that premature arrest would make Gandhi a 'martyr'.",
            keywords: ["villagers", "martyr", "anxiety", "fears", "arrest"],
          },
          {
            point:
              "Applies NOP effectively: confidential telegram (Nature), Viceroy in April 1930 (Origin), candid strategic briefing to London (Purpose) encourages honesty over public boasting.",
            keywords: ["confidential", "candid", "brief", "boast", "propaganda", "provenance"],
          },
          {
            point:
              "Tests claims with specific Own Knowledge: contradicts Irwin's prediction using Dandi (6 April 1930), >60,000 arrests, and nationwide/global press impact.",
            keywords: ["dandi", "60,000", "arrests", "underestimated", "miscalculation", "nationwide"],
          },
          {
            point:
              "Reaches a balanced utility judgement stating clearly what it IS useful for (British anxieties/misjudgements) and its limits (Indian determination).",
            keywords: ["highly useful", "limited", "resolve", "determination", "therefore"],
          },
        ],
        commonError:
          "Mechanically listing 'it is a telegram by Lord Irwin in 1930' without explaining why confidentiality increases candour or forgetting Own Knowledge showing Irwin underestimated the march.",
      },
      {
        id: "modern-protest-movements-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "historical-interpretations",
        marks: 4,
        question:
          "Explain how the **Context of the historian's era** and **newly available Evidence** caused historical interpretations of the US Civil Rights Movement written after the 1970s to differ from books published in the 1960s.",
        hints: [
          "Compare what historians focused on in the 1960s (famous male national orators/presidents) versus the fresh questions asked after the 1970s.",
          "Name specific grassroots women or student organisers recovered by later historians.",
          "Give concrete examples of new evidence (oral-history interviews and newly declassified Cold War government archives).",
        ],
        modelAnswer:
          "In the 1960s, the Context of the era encouraged historians to focus predominantly on famous male national figures such as Martin Luther King Jr. and Presidents Kennedy or Johnson. From the 1970s onward, changing social attitudes prompted scholars to ask fresh questions recovering women's, youth, and working-class leadership—bringing overlooked figures like Jo Ann Robinson (Montgomery's Women's Political Council), Ella Baker (SNCC), and the 1960 Greensboro sit-in students to the forefront. Alongside shifting era Context, newly gathered Evidence reshaped conclusions: oral-history interviews preserved local activists' voices, while newly declassified US foreign-policy files revealed how deeply Cold War anxieties pressured Washington. This shows interpretations evolve through new questions and archives rather than earlier scholars inventing facts.",
        markScheme: [
          {
            point:
              "Contrasts 1960s vs post-1970s Context: shift from famous male national leaders to fresh questions recovering women's, youth, and working-class voices.",
            keywords: ["male", "women", "youth", "working-class", "fresh questions", "attitudes"],
          },
          {
            point:
              "Names specific recovered grassroots figures/groups (Jo Ann Robinson, Ella Baker, SNCC, Women's Political Council, or Greensboro students).",
            keywords: ["jo ann robinson", "ella baker", "sncc", "greensboro", "political council"],
          },
          {
            point:
              "Identifies newly available/gathered Evidence: oral-history interviews AND/OR newly declassified Cold War government archives.",
            keywords: ["oral-history", "oral histor", "interviews", "declassified", "cold war", "archives"],
          },
          {
            point:
              "Concludes that evolving interpretations reflect expanded archives and new questions rather than earlier historians lying.",
            keywords: ["evolve", "inventing", "lying", "new questions", "scholarship", "reshaped"],
          },
        ],
        commonError:
          "Claiming 1960s historians were 'lying' or 'bad historians', instead of explaining how changing era Context and newly opened Evidence (oral histories and declassified files) broadened scholarship.",
      },
      {
        id: "modern-protest-movements-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "source-provenance-nop",
        marks: 4,
        question:
          "Source P is an Indian National Congress rally poster from April 1930 urging villagers to boil sea salt and refuse British cloth. Source Q is a British district police report from the same month warning of 'scattered disorderly crowds defying law and order'. Explain how cross-referencing BOTH sources using NOP and Own Knowledge helps a historian understand the 1930 Salt March.",
        hints: [
          "Apply NOP to Source P (persuasive rally poster -> slogans/goals, yet one-sided on universal support).",
          "Apply NOP to Source Q (colonial security report -> justifies crackdowns, downplays peaceful discipline).",
          "Show what BOTH corroborate when placed side by side, and test their clash using Own Knowledge (60,000+ arrests / Webb Miller at Dharasana).",
        ],
        modelAnswer:
          "Source P's Nature as a public Congress rally poster with the Purpose of inspiring mass solidarity and boycotts makes it highly useful for studying nationalist slogans and economic goals (salt and khadi), though one-sided on whether every Indian backed Congress. Source Q's Origin as a colonial police report written from a security viewpoint to justify crackdowns explains why it portrays marchers as 'scattered' and 'disorderly', making it valuable for British official mindset rather than neutral crowd descriptions. Cross-referencing both shows independent corroboration that active defiance was spreading across villages in April 1930, while contrasting purposes explain why their tone clashes. Testing both against Own Knowledge—over 60,000 nationwide arrests and foreign eyewitness Webb Miller's report of disciplined non-violence at Dharasana—exposes the police report's minimisation while showing widespread satyagraha.",
        markScheme: [
          {
            point:
              "Evaluates Source P via NOP: persuasive public rally poster useful for Congress slogans/boycott goals, yet one-sided on universal support.",
            keywords: ["slogans", "khadi", "solidarity", "one-sided", "persuasive", "nationalist"],
          },
          {
            point:
              "Evaluates Source Q via NOP: colonial police security viewpoint aiming to justify crackdowns explains 'disorderly' framing; useful for British mindset.",
            keywords: ["security", "justify", "crackdowns", "mindset", "colonial", "portrays"],
          },
          {
            point:
              "Cross-references both sources: identifies corroboration (active defiance spreading in April 1930) and explains the clash through contrasting provenance.",
            keywords: ["corroborat", "clash", "contrasting", "defiance", "both", "spreading"],
          },
          {
            point:
              "Applies Own Knowledge (over 60,000 arrests, Webb Miller / Dharasana, disciplined satyagraha) to test accuracy and expose omissions.",
            keywords: ["60,000", "webb miller", "dharasana", "satyagraha", "disciplined", "minimisation"],
          },
        ],
        commonError:
          "Evaluating Source P and Source Q in complete isolation without cross-referencing where they agree and explaining *why* their provenance makes them clash.",
      },
      {
        id: "modern-protest-movements-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "historical-interpretations",
        marks: 5,
        question:
          "Interpretation H (from a 1958 biography) states: *'Without Mahatma Gandhi's spiritual genius and non-violent campaigns, the British Raj would never have surrendered India in 1947.'* Evaluate how convincing Interpretation H is using specific own knowledge and FECP.",
        hints: [
          "Name the top-down ('Great Man') lens and explain via FECP why a 1958 biography naturally spotlights Gandhi.",
          "Support Interpretation H using concrete Own Knowledge of Gandhi's mass campaigns (Salt March, khadi, INC).",
          "Challenge its omissions with external timing (WWII bankruptcy, Attlee 1945) AND other Indian actors (Nehru, Jinnah, Bose, ordinary protesters), then conclude with a balanced judgement.",
        ],
        modelAnswer:
          "Interpretation H presents a classic 'Great Man' (top-down) argument—unsurprising under FECP because its Purpose as a 1958 biography for general readers naturally centres on one charismatic protagonist, and earlier mid-century Context spotlighted elite icons. It is convincing to an extent: Own Knowledge confirms Gandhi transformed the Indian National Congress from an elite circle into a mass movement, while his 1930 Salt March and khadi cloth boycott shattered British moral legitimacy and damaged Lancashire textile mills. However, Interpretation H seriously oversimplifies by omitting decisive external timing—Britain emerged bankrupted and short of troops after World War II, and Clement Attlee's July 1945 Labour government actively favoured decolonisation. It also overlooks millions of unnamed grassroots Indians who endured arrests plus major leaders such as Nehru, Muhammad Ali Jinnah, and Subhas Chandra Bose. Overall, Interpretation H is only partially convincing: Gandhi was an indispensable catalyst, yet 1947 independence resulted from mass pressure, multiple leaders, and post-war British exhaustion interacting together.",
        markScheme: [
          {
            point:
              "Identifies 'Great Man' top-down argument and applies FECP (1958 biography Purpose/audience and era Context naturally spotlight one hero).",
            keywords: ["great man", "top-down", "purpose", "audience", "hero", "protagonist", "context"],
          },
          {
            point:
              "Supports with specific Own Knowledge of Gandhi's achievements (mass INC movement, 1930 Salt March, khadi cloth boycott / Lancashire mills).",
            keywords: ["congress", "salt march", "1930", "khadi", "lancashire", "moral"],
          },
          {
            point:
              "Challenges with external timing Own Knowledge: post-WWII British bankruptcy/exhaustion and Clement Attlee's July 1945 Labour government.",
            keywords: ["world war ii", "wwii", "bankrupt", "exhaustion", "attlee", "1945", "labour"],
          },
          {
            point:
              "Challenges with other actors: millions of unnamed grassroots Indian protesters plus other key leaders (Nehru, Jinnah, Subhas Chandra Bose).",
            keywords: ["grassroots", "nehru", "jinnah", "bose", "ordinary", "unnamed"],
          },
          {
            point:
              "Reaches a weighted overall judgement (partially convincing — catalyst interacting with structural and grassroots forces).",
            keywords: ["overall", "partially", "catalyst", "interacting", "oversimplifies"],
          },
        ],
        commonError:
          "Agreeing 100% with the biography—or attacking the 1958 author for 'not being in India in 1947'—instead of testing the argument with supporting and challenging Own Knowledge.",
      },
      {
        id: "modern-protest-movements-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "source-provenance-nop",
        marks: 6,
        question:
          "Source R is a June 1976 South African police press release claiming officers fired in Soweto 'solely in self-defence against armed agitators'. Source S is a hand-printed leaflet distributed by Soweto high school pupils calling for a peaceful march against compulsory Afrikaans lessons. Evaluate BOTH sources using Content, NOP, Own Knowledge, and cross-referencing to judge which is more useful for an enquiry into the causes and events of the 1976 Soweto Uprising.",
        hints: [
          "Evaluate Source R with NOP + Own Knowledge (eyewitnesses and Sam Nzima's photograph of Hector Pieterson), remembering NOT to dismiss it as 'useless'.",
          "Evaluate Source S's strength (authentic participant grievances over Afrikaans) AND its provenance limit (persuasive Purpose to rally classmates).",
          "Cross-reference both sources directly and deliver a clear final judgement tied explicitly to the enquiry question ('causes and events').",
        ],
        modelAnswer:
          "Source R's Nature as an official police press release issued by the apartheid state (Origin) with the Purpose of justifying lethal force to domestic and foreign critics explains why it labels protesters 'armed agitators' and omits police brutality against unarmed children. Own Knowledge—corroborated by eyewitnesses and Sam Nzima's iconic photograph of Hector Pieterson—contradicts the 'self-defence' claim, giving Source R very low factual reliability; nevertheless, it is NOT useless, as it remains valuable evidence of apartheid state justification and propaganda. By contrast, Source S is a contemporary primary leaflet produced by Soweto school participants themselves, making it highly useful for uncovering authentic grassroots causes (student opposition to compulsory Afrikaans-language schooling) and peaceful organising intentions. Yet careful historians still apply NOP caution to Source S: being eyewitness students does not remove its persuasive Purpose of rallying peers to strike, so it captures activist perspective rather than every viewpoint. Cross-referencing Source R and Source S side by side exposes how state excuses clashed sharply with youth mobilisation. Overall, for an enquiry into the causes and events of the Soweto Uprising, Source S holds much higher utility on student motives and triggers, while Source R is useful only for studying regime rhetoric—combining both with independent eyewitness photography yields the fullest historical picture.",
        markScheme: [
          {
            point:
              "Evaluates Source R's provenance and omissions: official apartheid press release aiming to justify lethal force, omitting unarmed children and police brutality.",
            keywords: ["justify", "lethal", "omits", "brutality", "unarmed", "critics"],
          },
          {
            point:
              "Tests Source R with Own Knowledge (eyewitnesses / Sam Nzima photograph of Hector Pieterson) and states its genuine utility (regime propaganda/justification, NOT useless).",
            keywords: ["hector pieterson", "nzima", "propaganda", "rhetoric", "not useless", "unreliable"],
          },
          {
            point:
              "Evaluates Source S's strength via NOP: authentic contemporary participant evidence directly revealing grassroots causes (compulsory Afrikaans schooling) and peaceful intent.",
            keywords: ["afrikaans", "motives", "grievances", "participant", "triggers", "authentic"],
          },
          {
            point:
              "Applies NOP caution to Source S: eyewitness status does NOT eliminate persuasive Purpose to rally classmates to strike.",
            keywords: ["caution", "persuasive", "rally", "peers", "activist perspective", "every viewpoint"],
          },
          {
            point:
              "Cross-references Source R and Source S directly to expose the clash between state excuses and youth mobilisation.",
            keywords: ["cross-referenc", "side by side", "exposes", "clashed", "mobilisation"],
          },
          {
            point:
              "Delivers a weighted final judgement tied explicitly to the exact enquiry ('causes and events'), recommending Source S + independent eyewitness evidence.",
            keywords: ["overall", "higher utility", "causes", "fullest", "combining", "photography"],
          },
        ],
        commonError:
          "Calling Source R completely 'useless' while accepting Source S as '100% reliable because students were eyewitnesses'—failing to apply NOP critically to BOTH sources.",
      },
    ],
  },
];
