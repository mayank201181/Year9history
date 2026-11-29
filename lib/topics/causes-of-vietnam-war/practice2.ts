import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "causes-of-vietnam-war-p3",
    title: "Written Paper 3 — Decolonisation, Containment & South Vietnam's Crisis",
    questions: [
      {
        id: "causes-of-vietnam-war-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "indochina-decolonisation",
        question:
          "Describe two ways Ho Chi Minh's Viet Minh built strong rural support among Vietnamese villagers between 1941 and 1954.",
        marks: 2,
        hints: [
          "First, think about what France had denied Vietnamese citizens — and what the Viet Minh promised instead.",
          "Second, recall the practical village-level land and economic policies the Viet Minh introduced to help poor peasant farmers.",
        ],
        modelAnswer:
          "First, while France extracted rice, coal and rubber and denied political freedom, the Viet Minh championed anti-colonial nationalism and self-rule against both Japanese occupiers and returning French forces. Second, in liberated rural areas they cut harsh rents, redistributed wealthy landlords' fields and fought famine — earning deep peasant loyalty long before winning at Dien Bien Phu.",
        markScheme: [
          {
            point: "Championed anti-colonial nationalism / independence from Japanese occupiers and French colonial rule (which denied political freedom and extracted rice, coal, rubber)",
            keywords: ["anti-colonial", "nationalism", "independence", "self-rule", "freedom"],
          },
          {
            point: "Practical rural reforms: cut harsh rents, redistributed landlords' fields and fought famine",
            keywords: ["rents", "redistributed", "landlords", "famine", "fields"],
          },
        ],
        commonError:
          "Writing only that Ho Chi Minh was a Communist without mentioning practical peasant reforms (rent cuts, land redistribution, fighting famine) or anti-colonial self-rule.",
      },
      {
        id: "causes-of-vietnam-war-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "cold-war-ideology-domino",
        question:
          "Describe two key ideological contrasts between United States Capitalism and Soviet Communism that fuelled global Cold War rivalry after 1945.",
        marks: 2,
        hints: [
          "Contrast how each system organised its economy (private business vs state-controlled planning).",
          "Contrast how each system structured government elections and political parties.",
        ],
        modelAnswer:
          "First, American democracy championed private enterprise and market competition alongside multi-party elections where citizens chose competing leaders. By contrast, Soviet ideology enforced one-party state control over politics paired with a centrally planned economy aiming at anti-capitalist revolution.",
        markScheme: [
          {
            point: "Capitalist democracy: private enterprise and multi-party elections",
            keywords: ["private enterprise", "multi-party", "elections", "market"],
          },
          {
            point: "Communism: one-party state control, planned economy and anti-capitalist revolution",
            keywords: ["one-party", "planned economy", "state control", "anti-capitalist"],
          },
        ],
        commonError:
          "Describing military events like the Korean War instead of clearly contrasting the political (multi-party vs one-party) and economic (private enterprise vs planned economy) systems.",
      },
      {
        id: "causes-of-vietnam-war-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "indochina-decolonisation",
        question:
          "Explain why Ho Chi Minh quoted the US Declaration of Independence on 2 September 1945, and why Washington nonetheless ended up financing France's return to Indochina.",
        marks: 3,
        hints: [
          "Start with Ho's 1945 purpose: remember Viet Minh cooperation with US OSS agents against Japan and America's anti-imperial ideals.",
          "Next, name the Cold War shocks between 1947 and 1953 (Truman Doctrine, China 1949, Korean War).",
          "Finish with the concrete financial shift Washington made by 1954 (paying 80% of France's war costs).",
        ],
        modelAnswer:
          "Ho quoted 'All men are created equal' to appeal directly to America's anti-colonial traditions — building on wartime Viet Minh cooperation with US OSS agents — hoping Washington would recognise Vietnamese freedom against France. However, once the 1947 Truman Doctrine launched Containment, Mao's 1949 Chinese victory and the 1950–53 Korean War convinced US leaders that Asian Communism posed an urgent threat. Viewing Ho primarily as a Communist supplied by China rather than an anti-colonial nationalist, Truman and Eisenhower reversed anti-imperialism and paid roughly 80% of France's war costs by 1954.",
        markScheme: [
          {
            point: "Appealed to US anti-colonial ideals / built on WWII OSS cooperation to gain recognition against France",
            keywords: ["anti-colonial", "oss", "all men are created equal", "recognise"],
          },
          {
            point: "Cold War Containment (1947), Mao's 1949 China victory and 1950–53 Korean War shifted US priorities",
            keywords: ["truman", "containment", "1949", "korean war", "mao"],
          },
          {
            point: "Washington saw Ho mainly as a Communist threat and paid roughly 80% of France's war costs by 1954",
            keywords: ["80%", "eisenhower", "reversed", "war costs"],
          },
        ],
        commonError:
          "Claiming Ho Chi Minh wanted Vietnam to adopt American capitalism, or forgetting to explain the 1947–1953 Cold War turning points that pushed US funding of France up to 80%.",
      },
      {
        id: "causes-of-vietnam-war-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "indochina-decolonisation",
        question:
          "Explain how General Vo Nguyen Giap's strategy at the Battle of Dien Bien Phu (March–May 1954) overcame French military advantages.",
        marks: 3,
        hints: [
          "First, explain what trap French commanders thought they had built in the remote valley (relying on air resupply).",
          "Second, describe how Vietnamese porters and soldiers moved heavy artillery onto the surrounding jungle ridges.",
          "Third, state the decisive result on 7 May 1954 and its impact on French colonial rule.",
        ],
        modelAnswer:
          "French commanders fortified a remote valley airbase expecting to draw guerrillas into open battle where French firepower and aerial resupply would dominate. Instead, Giap mobilised thousands of porters who dismantled heavy artillery pieces and hauled cannons and shells by hand and modified bicycles up the steep surrounding jungle ridges. From that high ground, Viet Minh bombardments destroyed the French runway, cutting off supplies until 10,000 French soldiers surrendered on 7 May 1954 and French imperial rule ended.",
        markScheme: [
          {
            point: "French built a fortified valley airbase relying on air resupply to lure Viet Minh into open battle",
            keywords: ["valley", "airbase", "open battle", "air", "resupply"],
          },
          {
            point: "Porters hauled dismantled heavy artillery up surrounding jungle ridges by hand and bicycle",
            keywords: ["artillery", "bicycle", "bicycles", "ridges", "porters"],
          },
          {
            point: "Bombardment knocked out the airstrip/runway, forcing 10,000 French troops to surrender on 7 May 1954",
            keywords: ["runway", "airstrip", "10,000", "7 may", "surrendered"],
          },
        ],
        commonError:
          "Describing Dien Bien Phu as a battle against US troops or failing to explain *how* hauling artillery onto the surrounding high ridges crippled France's valley airstrip.",
      },
      {
        id: "causes-of-vietnam-war-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "cold-war-ideology-domino",
        question:
          "Explain why British and American policymakers saw **Malaya and Singapore** as urgently threatened under the 1954 Domino Theory.",
        marks: 3,
        hints: [
          "Trace Eisenhower's geographic chain moving southward from Vietnam down mainland Southeast Asia.",
          "Name the real 1948–1960 anti-Communist conflict already raging north of the Johor Causeway and political unrest in Singapore.",
          "Include the specific raw materials and shipping chokepoint that made Malaya and Singapore vital to Western trade.",
        ],
        modelAnswer:
          "Under Eisenhower's April 1954 chain reaction, losing Vietnam threatened to topple Laos, Cambodia, Thailand and Burma straight southward toward Malaya and Singapore. Crucially, this fear was grounded in immediate reality: from 1948 to 1960, British and Commonwealth troops were already fighting Communist insurgents in the Malayan Emergency while left-wing strikes and political struggles shook Singapore. Both London and Washington also prized the region as a vital global hub for rubber, tin and the strategic Straits of Malacca shipping lane.",
        markScheme: [
          {
            point: "Geographic domino chain south through Laos, Cambodia, Thailand and Burma toward Malaya and Singapore",
            keywords: ["laos", "cambodia", "thailand", "burma", "chain"],
          },
          {
            point: "Active 1948–1960 Malayan Emergency Communist insurgency plus left-wing strikes/unrest in Singapore",
            keywords: ["malayan emergency", "1948", "1960", "insurgents", "strikes"],
          },
          {
            point: "Economic and maritime value: global hubs for rubber, tin and the Straits of Malacca shipping lane",
            keywords: ["rubber", "tin", "malacca", "shipping"],
          },
        ],
        commonError:
          "Writing only that Malaya and Singapore were 'close to Vietnam' without citing the real 1948–1960 Malayan Emergency or naming rubber, tin and the Straits of Malacca.",
      },
      {
        id: "causes-of-vietnam-war-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "diem-viet-cong-escalation",
        question:
          "Distinguish clearly between the **Viet Minh** and the **Viet Cong (NLF)** in terms of when they formed, whom they fought, and how they operated.",
        marks: 3,
        hints: [
          "State the founding year (1941), leader and enemies of the Viet Minh up to May 1954.",
          "State the founding date (December 1960) and enemies of the National Liberation Front / Viet Cong.",
          "Explain how the Viet Cong operated inside South Vietnam and received supplies via the Ho Chi Minh Trail.",
        ],
        modelAnswer:
          "The Viet Minh (*League for the Independence of Vietnam*) was founded by Ho Chi Minh in 1941 as a nationalist-communist guerrilla league fighting Japanese occupiers and French colonial forces up to victory at Dien Bien Phu in 1954. By contrast, the National Liberation Front — nicknamed Viet Cong — formed later in December 1960 as a South Vietnamese Communist guerrilla movement dedicated to overthrowing Ngo Dinh Diem and opposing US involvement. Blending into southern villages to launch ambushes, they relied on weapons, food and fighters channelled from Hanoi along the jungle Ho Chi Minh Trail through Laos and Cambodia.",
        markScheme: [
          {
            point: "Viet Minh founded in 1941 by Ho Chi Minh to fight Japan and France up to Dien Bien Phu (1954)",
            keywords: ["1941", "japan", "france", "dien bien phu", "1954"],
          },
          {
            point: "NLF / Viet Cong formed in December 1960 inside South Vietnam to fight Ngo Dinh Diem and the US",
            keywords: ["december 1960", "1960", "diem", "south vietnamese"],
          },
          {
            point: "Viet Cong blended into villages for guerrilla ambushes, supplied from North Vietnam via the Ho Chi Minh Trail",
            keywords: ["ho chi minh trail", "ambushes", "villages", "laos", "cambodia"],
          },
        ],
        commonError:
          "Treating the Viet Minh and the Viet Cong as the exact same army fighting in one single conflict — one of the most frequent Year 9 exam mistakes.",
      },
      {
        id: "causes-of-vietnam-war-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "diem-viet-cong-escalation",
        question:
          "Explain how the **1963 Buddhist Crisis** unfolded in South Vietnam and why it destroyed American willingness to keep backing Ngo Dinh Diem.",
        marks: 4,
        hints: [
          "Give the religious demographics contrasting Diem's Catholic inner circle with South Vietnam's Buddhist majority.",
          "State the specific anti-Buddhist actions Saigon took during Vesak celebrations and at pagodas.",
          "Name monk Thich Quang Duc's June 1963 protest and explain how global media coverage affected President Kennedy.",
          "State the political outcome in Washington and Saigon on 2 November 1963.",
        ],
        modelAnswer:
          "Although roughly 70–80% of South Vietnamese were Buddhists, Saigon was dominated by Diem's small Catholic elite (~10%). Tensions exploded when officials banned Buddhist flags during Vesak celebrations, fired on peaceful demonstrators in Hue. In June 1963, monk Thich Quang Duc burned himself alive on a Saigon street; Malcolm Browne's dramatic photograph aired across world television, horrifying the US public; Nhu's August 1963 raids on pagodas then convinced President Kennedy that Diem had lost all moral legitimacy. Consequently, Washington quietly backed South Vietnamese generals who overthrew and assassinated Diem on 2 November 1963.",
        markScheme: [
          {
            point: "Stark religious imbalance: small Catholic elite (~10%) ruling a 70–80% Buddhist majority",
            keywords: ["70–80%", "70-80%", "80%", "catholic", "10%"],
          },
          {
            point: "Repression: banned Buddhist flags during Vesak celebrations, shot protesters and raided pagodas",
            keywords: ["vesak", "flags", "pagodas", "raided"],
          },
          {
            point: "Monk Thich Quang Duc's June 1963 self-immolation (photographed by Malcolm Browne) shocked TV viewers and JFK",
            keywords: ["thich quang duc", "june 1963", "television", "malcolm browne", "self-immolation"],
          },
          {
            point: "Washington lost faith and tacitly approved the 2 November 1963 South Vietnamese army coup assassinating Diem",
            keywords: ["2 november", "november 1963", "coup", "assassinated", "generals"],
          },
        ],
        commonError:
          "Writing that the Viet Cong invaded Saigon to kill Diem, rather than explaining how Buddhist protests and global television images led Washington to approve a South Vietnamese army coup.",
      },
      {
        id: "causes-of-vietnam-war-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "indochina-decolonisation",
        question:
          "To what extent did the **July 1954 Geneva Accords** bring genuine peace rather than sow the seeds of another war in Vietnam?",
        marks: 4,
        hints: [
          "Show what genuine peace Geneva achieved (ending French rule, freeing Laos and Cambodia, halting the First Indochina War).",
          "Explain the intended temporary compromise (17th parallel DMZ + promised July 1956 nationwide elections).",
          "Explain the critical diplomatic flaw (neither the US nor South Vietnam signed, allowing Diem to block the 1956 vote over Ho's ~80% support).",
          "Finish with a clear evaluative judgement weighing short-term decolonisation success against long-term Cold War failure.",
        ],
        modelAnswer:
          "In the short term, the agreement achieved real decolonisation gains by halting the First Indochina War, ending French imperial rule, and granting full independence to Laos and Cambodia. Diplomats explicitly designed Vietnam's split along the 17th parallel DMZ to be temporary, promising nationwide reunification elections in July 1956. However, a fatal diplomatic weakness undermined lasting peace: neither the United States nor South Vietnam signed the agreement, handing Ngo Dinh Diem a pretext to cancel the 1956 ballot once intelligence warned Ho Chi Minh would win around 80% of the vote. Overall, Geneva succeeded mainly in ending French colonialism, but failed to resolve Cold War rivalry and inadvertently turned a temporary line into a permanent warfront.",
        markScheme: [
          {
            point: "Short-term peace achieved: ended French colonial rule, halted First Indochina War, freed Laos and Cambodia",
            keywords: ["laos", "cambodia", "ended french", "first indochina", "independence"],
          },
          {
            point: "Temporary compromise: 17th parallel DMZ with promised nationwide reunification elections in July 1956",
            keywords: ["17th", "temporary", "dmz", "july 1956", "reunification"],
          },
          {
            point: "Fatal flaw: neither US nor South Vietnam signed, enabling Diem to block the 1956 vote (Ho ~80%)",
            keywords: ["neither", "signed", "80%", "cancel", "pretext"],
          },
          {
            point: "Evaluative verdict weighing short-term decolonisation peace against long-term Cold War conflict",
            keywords: ["overall", "however", "permanent", "inadvertently", "failed"],
          },
        ],
        commonError:
          "Writing that Geneva permanently split Vietnam at the 38th parallel (Korea's border!), or giving a purely one-sided summary instead of weighing peace achieved against seeds of future war.",
      },
      {
        id: "causes-of-vietnam-war-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "diem-viet-cong-escalation",
        question:
          "Explain why calling US personnel **'advisers'** between 1955 and 1963 concealed deep American escalation — and how the **Battle of Ap Bac (January 1963)** exposed the weakness of that strategy.",
        marks: 4,
        hints: [
          "Explain why Eisenhower and Kennedy officially used the label 'advisers' (Geneva restrictions + avoiding public outcry over a new Korean-style ground war).",
          "Give concrete numbers and roles showing how deeply JFK's personnel were already involved in fighting (900 → 16,000+, Green Berets, helicopter pilots).",
          "Explain what happened at Ap Bac in January 1963 (~350 Viet Cong shooting down five US helicopters and escaping a much larger ARVN army).",
          "Conclude by linking ARVN weakness and post-Diem chaos to why Washington later felt forced toward direct US combat.",
        ],
        modelAnswer:
          "Eisenhower and Kennedy officially described US troops as non-combat trainers to sidestep 1954 Geneva limits on foreign bases and avoid domestic American backlash against fighting another Korean-style ground war. In reality, JFK multiplied deployments roughly eighteen-fold from 900 to over 16,000, including US Army Green Berets and helicopter pilots ferrying South Vietnamese soldiers straight into firefights. The limits of relying on Saigon's army were brutally exposed at Ap Bac in January 1963, when roughly 350 Viet Cong fighters shot down five US helicopters and slipped past a much larger, American-equipped ARVN force whose commanders hesitated. Because funding and training could not fix Saigon's poor motivation or post-Diem coup chaos, Washington grew too heavily staked to walk away and drifted toward direct American war.",
        markScheme: [
          {
            point: "Political/diplomatic reason for 'advisers' label: sidestepped 1954 Geneva limits and avoided domestic backlash over a new ground war",
            keywords: ["geneva", "backlash", "korean", "sidestep", "ground war"],
          },
          {
            point: "Hidden combat escalation: JFK rose from 900 to 16,000+, including Green Berets and helicopter pilots flying troops into combat",
            keywords: ["16,000", "900", "green berets", "helicopters", "pilots"],
          },
          {
            point: "Ap Bac reality: ~350 Viet Cong shot down 5 US helicopters and escaped a far larger ARVN army despite US equipment",
            keywords: ["350", "five", "5", "arvn", "escaped"],
          },
          {
            point: "Strategic consequence: exposed Saigon's weakness despite massive aid, raising US prestige stakes and pushing toward direct combat",
            keywords: ["motivation", "chaos", "staked", "direct", "walk away"],
          },
        ],
        commonError:
          "Assuming 'advisers' were strictly unarmed civilian diplomats, or forgetting specific Ap Bac evidence (350 Viet Cong downing five helicopters against a much larger ARVN force).",
      },
      {
        id: "causes-of-vietnam-war-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cold-war-ideology-domino",
        question:
          "'Without the **1949 Chinese Communist Revolution** and the **1950–53 Korean War**, the United States would never have intervened in Vietnam.' How far do you agree with this view?",
        marks: 6,
        hints: [
          "Agree — China (1949): explain 'Who lost China?' domestic panic AND direct Chinese border weapons reaching the Viet Minh.",
          "Agree — Korean War (1950–53): explain how North Korea's invasion convinced Washington Asian Communism expanded by force, pushing US funding of France to 80%.",
          "Challenge 1 — Pre-existing global ideology: Containment (1947 Truman Doctrine) already existed before 1949, and regional fears like the 1948–60 Malayan Emergency fed the 1954 Domino Theory.",
          "Challenge 2 — Local Vietnamese drivers: Dien Bien Phu (1954), cancelled 1956 elections, Diem's unpopularity and Viet Cong strength pulled JFK (16,000 advisers) deeper.",
          "Challenge 3 — 1964–65 trigger: Gulf of Tonkin Resolution and Pleiku / Da Nang turned financial aid into full combat war.",
          "Write a balanced conclusion weighing whether 1949–53 was the decisive turning point that flipped US anti-colonialism into Indochina intervention.",
        ],
        modelAnswer:
          "There is a compelling case agreeing that 1949–53 was the decisive pivot reversing America's earlier anti-colonialism. Mao Zedong's 1949 triumph ignited fierce domestic attacks asking 'Who lost China?' while giving Ho Chi Minh a powerful Communist neighbour supplying arms directly across northern Vietnam's border. Months later, North Korea's invasion of South Korea (1950–53) convinced Truman and Eisenhower that Asian Communism expanded militarily, driving US funding up to 80% of France's colonial war costs. Nevertheless, saying America would *never* have intervened goes too far: global Containment had already been declared in the 1947 Truman Doctrine, and British struggles in the 1948–60 Malayan Emergency fuelled Eisenhower's 1954 Domino Theory protecting Malaya and Singapore. Moreover, local Vietnamese crises — Dien Bien Phu, blocking the 1956 elections, Diem's repressive rule and rising Viet Cong strength — were essential in pulling Kennedy to 16,000 advisers, before the August 1964 Gulf of Tonkin Resolution and February 1965 Pleiku raid pushed LBJ into Rolling Thunder and Da Nang Marines. Overall, while pre-1949 Containment and Saigon's local collapse were indispensable, the twin Asian earthquakes of 1949–53 were the crucial catalyst that first locked Washington into defending Indochina.",
        markScheme: [
          {
            point: "1949 China impact: 'Who lost China?' panic plus direct Chinese arms border supplies to Ho Chi Minh",
            keywords: ["who lost china", "mao", "arms", "border", "supplying"],
          },
          {
            point: "Korean War (1950–53) impact: proved Asian Communism expanded militarily, pushing US funding to 80% of France's war",
            keywords: ["north korea", "80%", "truman", "eisenhower", "militarily"],
          },
          {
            point: "Counter-factor (pre-existing/regional ideology): 1947 Truman Doctrine Containment + 1948–60 Malayan Emergency / Domino Theory (Malaya & Singapore)",
            keywords: ["1947", "containment", "malayan emergency", "domino", "singapore"],
          },
          {
            point: "Counter-factor (local Vietnam collapse): Dien Bien Phu / blocked 1956 elections / Diem's failures / Viet Cong / JFK 16,000 advisers",
            keywords: ["dien bien phu", "1956", "diem", "viet cong", "16,000"],
          },
          {
            point: "Counter-factor (1964–65 flashpoint): Gulf of Tonkin Resolution, Pleiku raid, Rolling Thunder and Da Nang Marines",
            keywords: ["tonkin", "pleiku", "rolling thunder", "da nang", "lbj"],
          },
          {
            point: "Sustained judgement evaluating 1949–53 as the crucial catalyst alongside Containment and local Saigon failures",
            keywords: ["overall", "nevertheless", "catalyst", "pivot", "indispensable"],
          },
        ],
        commonError:
          "Focusing exclusively on China and Korea without balancing pre-1949 Containment, Southeast Asian fears (Malayan Emergency), local Saigon failures and the 1964–65 escalation.",
      },
    ],
  },

  {
    id: "causes-of-vietnam-war-p4",
    title: "Written Paper 4 — Gulf of Tonkin, US Escalation & WWI vs Vietnam Comparisons",
    questions: [
      {
        id: "causes-of-vietnam-war-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "gulf-of-tonkin-comparison",
        question:
          "Outline what happened on **2 August** and **4 August 1964** in the waters off North Vietnam.",
        marks: 2,
        hints: [
          "For 2 August, name the US destroyer gathering intelligence and state the tiny physical toll (bullet hole, casualties).",
          "For 4 August, name the second destroyer involved and explain what stormy weather and later NSA records revealed.",
        ],
        modelAnswer:
          "On 2 August, North Vietnamese torpedo boats attacked the US destroyer USS *Maddox* while it was gathering intelligence near North Vietnam's coast, leaving one bullet hole and zero American casualties. Two nights later during a storm, radar and sonar operators on USS *Maddox* and USS *Turner Joy* reported a second torpedo attack, yet the US commander aboard, Captain John Herrick, soon radioed doubts and declassified NSA records later confirmed that second incident almost certainly never occurred.",
        markScheme: [
          {
            point: "2 August: North Vietnamese torpedo boats fired on intelligence-gathering destroyer USS Maddox (one bullet hole, zero US deaths)",
            keywords: ["maddox", "torpedo", "bullet hole", "zero", "intelligence"],
          },
          {
            point: "4 August: USS Maddox and USS Turner Joy reported a stormy night attack that captain doubted and NSA records showed almost certainly never happened",
            keywords: ["turner joy", "storm", "nsa", "never occurred", "doubts"],
          },
        ],
        commonError:
          "Claiming North Vietnam launched two massive confirmed battles that sank US ships and killed hundreds of American sailors.",
      },
      {
        id: "causes-of-vietnam-war-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "gulf-of-tonkin-comparison",
        question:
          "State two concrete military escalations ordered by President Lyndon B. Johnson in **March 1965** that began full American war in Vietnam.",
        marks: 2,
        hints: [
          "First, name the sustained American aerial bombing campaign against North Vietnam.",
          "Second, state the number and coastal landing site of the first official US combat Marines on 8 March 1965.",
        ],
        modelAnswer:
          "First, LBJ launched Operation Rolling Thunder, a sustained aerial bombing campaign targeting North Vietnam's supply routes, bridges and depots that lasted until November 1968. Second, on 8 March he landed 3,500 US Marines at Da Nang to guard an American airbase — the first official US ground combat troops in Vietnam.",
        markScheme: [
          {
            point: "Launched Operation Rolling Thunder (sustained aerial bombing of North Vietnam)",
            keywords: ["rolling thunder", "bombing", "supply routes", "aerial"],
          },
          {
            point: "Landed 3,500 US Marines at Da Nang (8 March) as the first official American ground combat troops",
            keywords: ["3,500", "3500", "marines", "da nang", "8 march"],
          },
        ],
        commonError:
          "Confusing the August 1964 Gulf of Tonkin Resolution with March 1965 combat deployments, or writing the wrong troop figure (like JFK's 16,000 advisers).",
      },
      {
        id: "causes-of-vietnam-war-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "diem-viet-cong-escalation",
        question:
          "Trace how American involvement in Vietnam crept upward across the **four successive US presidencies** from 1945 to 1965.",
        marks: 3,
        hints: [
          "Use the T–E–K–J sequence in strict chronological order.",
          "Group Truman (1947 Containment/French aid) and Eisenhower (Domino Theory, 80% French war costs, SEATO, ~900 advisers).",
          "Trace Kennedy's jump to 16,000 advisers (1961–63) and Johnson's shift to full combat war in 1964–65.",
        ],
        modelAnswer:
          "First, Harry S. Truman launched Containment (1947) and began funding France, while Dwight D. Eisenhower unveiled the 1954 Domino Theory, shouldered 80% of France's war bill, formed SEATO, poured over $1.6 billion into South Vietnam and placed roughly 900 military advisers there. Next, John F. Kennedy expanded US advisers eighteen-fold to over 16,000 (including Green Berets and helicopter crews) and tacitly approved the November 1963 coup against Diem. Finally, Lyndon B. Johnson secured Congress's August 1964 Gulf of Tonkin Resolution and launched Operation Rolling Thunder plus 3,500 Da Nang Marines in March 1965, climbing past 500,000 troops by 1968.",
        markScheme: [
          {
            point: "Truman (1947 Containment) and Eisenhower (Domino Theory, 80% French costs, SEATO, ~900 advisers)",
            keywords: ["truman", "eisenhower", "domino", "80%", "900", "seato"],
          },
          {
            point: "Kennedy expanded advisers from 900 to 16,000+ (Green Berets / helicopters) and backed Nov 1963 Diem coup",
            keywords: ["kennedy", "16,000", "green berets", "helicopters", "coup"],
          },
          {
            point: "Johnson secured August 1964 Gulf of Tonkin Resolution and sent Rolling Thunder / Da Nang Marines in March 1965 (500,000+ by 1968)",
            keywords: ["johnson", "tonkin", "rolling thunder", "da nang", "500,000"],
          },
        ],
        commonError:
          "Mixing up the chronological order of the four presidents (especially swapping Eisenhower and Kennedy) or omitting Truman's initial Containment funding.",
      },
      {
        id: "causes-of-vietnam-war-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "gulf-of-tonkin-comparison",
        question:
          "Explain why President Lyndon B. Johnson felt intense political pressure to escalate in Vietnam during 1964–1965 despite his private doubts.",
        marks: 3,
        hints: [
          "Think about the November 1964 presidential election and his hawkish Republican opponent Barry Goldwater.",
          "Recall how Democrats had been hammered since 1949 by 'Who lost China?' attacks — and how losing Vietnam could wreck LBJ's domestic 'Great Society' reforms.",
          "Include international Cold War credibility fears as post-Diem Saigon teetered toward collapse.",
        ],
        modelAnswer:
          "First, facing conservative Republican rival Barry Goldwater in the November 1964 election, Johnson needed to appear firm against Communism without promising a vast ground war before polling day. Second, declassified tapes show LBJ dreaded suffering the fierce domestic backlash Democrats endured after 'Who lost China?' in 1949, fearing accusations of weakness would destroy his domestic Great Society reform agenda. Third, with South Vietnam reeling from post-Diem coups, Johnson believed abandoning Saigon would shatter American Cold War credibility in front of Moscow, Beijing and Asian allies.",
        markScheme: [
          {
            point: "November 1964 presidential election pressure against hawkish Republican rival Barry Goldwater",
            keywords: ["goldwater", "november 1964", "election", "republican"],
          },
          {
            point: "Domestic political fear of 'Who lost China?' (1949) backlash ruining his Great Society reforms",
            keywords: ["who lost china", "1949", "great society", "domestic"],
          },
          {
            point: "International Cold War credibility: letting coup-ridden Saigon fall risked looking weak to Moscow, Beijing and allies",
            keywords: ["credibility", "moscow", "beijing", "saigon", "weak"],
          },
        ],
        commonError:
          "Assuming LBJ escalated simply because he enthusiastically believed victory would be easy, instead of explaining the twin traps of domestic anti-Communist politics and Cold War credibility.",
      },
      {
        id: "causes-of-vietnam-war-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "gulf-of-tonkin-comparison",
        question:
          "Explain how the **February 1965 Pleiku raid** and the **1973 War Powers Resolution** reveal both the immediate impact and long-term constitutional legacy of the Gulf of Tonkin Resolution.",
        marks: 3,
        hints: [
          "Explain what happened at the US airbase at Pleiku (7 Feb 1965) and how LBJ responded using his August 1964 authority.",
          "Note that Congress had never passed a formal declaration of war — making Tonkin an open-ended 'blank cheque'.",
          "Explain why Congress later passed the 1973 War Powers Resolution (including its 48-hour notification requirement).",
        ],
        modelAnswer:
          "On 7 February 1965, Viet Cong guerrillas raided the US airbase at Pleiku, killing 8 American servicemen; LBJ immediately invoked his August 1964 Congressional mandate to launch Operation Rolling Thunder and send Marines to Da Nang. Because Congress had passed an open-ended resolution ('all necessary measures') rather than a formal declaration of war, that blank cheque enabled over 500,000 US troops to fight an undeclared war. Determined never to repeat such unchecked executive escalation, Congress enacted the 1973 War Powers Resolution requiring presidents to notify lawmakers within 48 hours of deploying forces abroad.",
        markScheme: [
          {
            point: "7 Feb 1965 Viet Cong raid on Pleiku killed 8 Americans, prompting LBJ to use Tonkin authority for Rolling Thunder & Da Nang",
            keywords: ["8", "rolling thunder", "da nang", "airbase", "7 february"],
          },
          {
            point: "Exposed unchecked power: 'all necessary measures' acted as a blank cheque for undeclared war (500,000+ troops) without formal war declaration",
            keywords: ["blank cheque", "undeclared", "all necessary measures", "formal declaration", "500,000"],
          },
          {
            point: "Constitutional legacy: 1973 law restricted future presidents by requiring 48-hour Congressional notification",
            keywords: ["48 hours", "notify", "restrict", "unchecked", "executive"],
          },
        ],
        commonError:
          "Writing that Congress formally declared war after Pleiku, or failing to link the 1973 War Powers Resolution back to curbing future presidential 'blank cheques'.",
      },
      {
        id: "causes-of-vietnam-war-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "cold-war-ideology-domino",
        question:
          "Explain **two contrasting Southeast Asian perspectives** on whether American intervention in Vietnam was strategically justified or based on flawed Cold War assumptions.",
        marks: 3,
        hints: [
          "Perspective 1: cite Singapore's founding Prime Minister Lee Kuan Yew's nuanced argument about 'buying time' after the Malayan Emergency.",
          "Perspective 2: cite post-1975 historical evidence showing non-Communist resilience (Thailand, Malaysia, Singapore) and Communist divisions (Vietnam vs Cambodia/China).",
          "Add a concise closing observation linking to regional transformation (e.g., Vietnam joining ASEAN in 1995).",
        ],
        modelAnswer:
          "On one side, Singapore's founding Prime Minister Lee Kuan Yew later argued that US resistance in Vietnam bought vulnerable non-Communist states like newly independent Singapore, Malaysia and Thailand a crucial decade to stabilise economically after the Malayan Emergency. On the other side, critics point out that after 1975 only Laos and Cambodia became Communist while Thailand, Malaysia, Singapore and Indonesia remained staunchly non-Communist — and Communist Vietnam even fought border wars with Communist Cambodia and China rather than forming a single hostile bloc. Vietnam's later entry into ASEAN in 1995 further confirmed that rigid 1950s Cold War ideology underestimated both local nationalism and Southeast Asian resilience.",
        markScheme: [
          {
            point: "Nuanced/supportive view (Lee Kuan Yew): US involvement bought non-Communist states (Singapore, Malaysia, Thailand) vital time to stabilise",
            keywords: ["lee kuan yew", "time", "stabilise", "malayan emergency"],
          },
          {
            point: "Critical view: Thailand, Malaysia, Singapore stayed non-Communist after 1975 and Vietnam clashed with Communist Cambodia and China",
            keywords: ["1975", "non-communist", "cambodia", "china", "border wars"],
          },
          {
            point: "Synthesis / regional change: Vietnam joining ASEAN in 1995 showed Cold War ideology underestimated local nationalism and resilience",
            keywords: ["asean", "1995", "nationalism", "resilience"],
          },
        ],
        commonError:
          "Discussing only Washington's point of view instead of contrasting regional arguments like Lee Kuan Yew's 'buying time' thesis against post-1975 Southeast Asian realities.",
      },
      {
        id: "causes-of-vietnam-war-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "gulf-of-tonkin-comparison",
        question:
          "Compare how **contested territory** contributed to the outbreak of the First World War (1914) and the escalation of the Vietnam War (1945–1965).",
        marks: 4,
        hints: [
          "Give specific WWI territorial disputes (Alsace-Lorraine, Bosnia 1908, Morocco, neutral Belgium).",
          "Give specific Vietnam territorial issues (French Indochina decolonisation, temporary 17th parallel DMZ).",
          "State a direct **contrast**: rival empires expanding *for* dominance in 1914 vs a colonised nation fighting *against* foreign rule in Vietnam.",
          "State a direct **similarity**: in both eras, local borders carried huge wider strategic meaning (European balance of power vs Southeast Asian dominoes to Malaya/Singapore).",
        ],
        modelAnswer:
          "In 1914, territorial tension centred on rival European empires competing over borderlands and colonies such as Alsace-Lorraine, annexed Bosnia (1908), Morocco and neutral Belgium. By contrast, territorial conflict in Vietnam grew out of decolonisation across French Indochina, crystallising along the temporary 17th parallel DMZ drawn at Geneva in 1954. A sharp difference therefore separates them: 1914 saw established Great Powers fighting *for* imperial expansion and dominance, whereas Vietnam began as colonised nationalists fighting *against* foreign control. Yet both shared a striking similarity: in each case, local map lines acquired sweeping strategic symbolism — Belgium and the Balkans threatened Europe's power balance, while the 17th parallel symbolised the Domino Theory gateway to Thailand, Malaya and Singapore.",
        markScheme: [
          {
            point: "WWI territorial evidence: Alsace-Lorraine, Bosnia (1908), Morocco, neutral Belgium",
            keywords: ["alsace", "bosnia", "morocco", "belgium"],
          },
          {
            point: "Vietnam territorial evidence: decolonisation of French Indochina and artificial/temporary 17th parallel DMZ",
            keywords: ["indochina", "decolonisation", "17th", "dmz", "geneva"],
          },
          {
            point: "Explicit contrast: rival empires fighting FOR imperial dominance (1914) vs colonised people fighting AGAINST foreign rule (Vietnam)",
            keywords: ["contrast", "difference", "expansion", "against", "foreign"],
          },
          {
            point: "Explicit similarity: local map lines gained wider strategic/symbolic stakes (European balance vs Domino Theory to Malaya/Singapore)",
            keywords: ["similarity", "domino", "malaya", "singapore", "symbolic"],
          },
        ],
        commonError:
          "Writing one separate paragraph on WWI maps and another on Vietnam without explicitly stating a direct contrast and a direct similarity.",
      },
      {
        id: "causes-of-vietnam-war-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "gulf-of-tonkin-comparison",
        question:
          "Compare how **nationalism** drove conflict in the origins of the First World War (1914) and the Vietnam War (1945–1965).",
        marks: 4,
        hints: [
          "Explain WWI nationalism: aggressive imperial pride (*Weltpolitik*) clashing with Serbian/Slavic nationalism inside Austria-Hungary.",
          "Explain Vietnam nationalism: Ho Chi Minh uniting anti-colonial liberation with Communism against Japan, France and later the US.",
          "Highlight a direct **similarity**: powerful outside empires fatally underestimated how fiercely local nationalists would resist.",
          "Highlight a direct **contrast**: breaking apart a multi-ethnic European empire (1914) vs reunifying a colonised Asian nation split at the 17th parallel.",
        ],
        modelAnswer:
          "In 1914, aggressive Great Power pride (*Weltpolitik*) collided with Serbian and Slavic nationalism seeking liberation from Austro-Hungarian rule, culminating in Gavrilo Princip's assassination at Sarajevo. In Vietnam, Ho Chi Minh harnessed anti-colonial Vietnamese patriotism alongside land reform and Communism to expel Japanese occupiers, defeat France at Dien Bien Phu, and challenge US-backed Saigon. Both conflicts reveal a crucial similarity: powerful external states fatally underestimated local nationalist determination, assuming superior firepower or ultimatums could break resistance. However, their political contexts differed sharply: whereas Slavic nationalism threatened to fracture a multi-ethnic Habsburg empire in Europe, Vietnamese nationalism aimed to end Western colonialism and reunify one nation split artificially at the 17th parallel.",
        markScheme: [
          {
            point: "WWI nationalism: Great Power pride (Weltpolitik) clashing with Serbian/Slavic nationalism against Austria-Hungary (Sarajevo)",
            keywords: ["weltpolitik", "serbian", "slavic", "austro-hungarian", "sarajevo"],
          },
          {
            point: "Vietnam nationalism: Ho Chi Minh uniting anti-colonial liberation with Communism against Japan, France (Dien Bien Phu) and US",
            keywords: ["ho chi minh", "anti-colonial", "dien bien phu", "land reform", "patriotism"],
          },
          {
            point: "Explicit similarity: powerful external states fatally underestimated local nationalist resilience",
            keywords: ["similarity", "underestimated", "determination", "resistance", "external"],
          },
          {
            point: "Explicit contrast: fracturing a multi-ethnic European empire (Habsburg) vs reunifying a colonised Asian nation split at the 17th parallel",
            keywords: ["differed", "fracture", "habsburg", "reunify", "17th"],
          },
        ],
        commonError:
          "Treating nationalism as unique to 1914 Europe, or falling into the Cold War misconception that Ho Chi Minh was purely a puppet of Moscow and Beijing with no nationalist support.",
      },
      {
        id: "causes-of-vietnam-war-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "gulf-of-tonkin-comparison",
        question:
          "Evaluate what historians Christopher Clark (*'The Sleepwalkers'*, 1914) and David Halberstam (*'The Best and the Brightest'*, Vietnam) reveal about leadership responsibility for starting 20th-century wars.",
        marks: 4,
        hints: [
          "Explain what Clark's 1914 label highlights about European statesmen during the 37-day July Crisis.",
          "Explain what Halberstam's Vietnam label highlights about JFK and LBJ's elite advisers escalating step by step.",
          "State the shared warning about intelligent, confident elites suffering from hubris, credibility fears and blind spots.",
          "Evaluate the limitation of purely 'accidental' explanations: leaders still made deliberate high-stakes choices (5 July blank cheque, cancelling 1956 vote, Tonkin Resolution).",
        ],
        modelAnswer:
          "Clark's phrase illustrates how sophisticated European statesmen in Berlin, Vienna and St Petersburg stumbled into continental catastrophe in 37 days, trapped by rigid mobilisation plans and fear of diplomatic humiliation. Similarly, Halberstam's ironic title exposes how JFK and LBJ's brilliant, highly educated Washington advisers escalated from 900 advisers to 16,000 and then full combat war, convinced American technology could control events. Together, both historians prove that intelligent elites can still walk into disaster through overconfidence, credibility obsession and fatal blind spots toward Serbian or Vietnamese nationalism. Yet neither war was a pure accident: leaders bore clear responsibility for deliberate turning points such as Germany's 5 July blank cheque, blocking the 1956 elections and pushing the 7 August Tonkin Resolution on disputed radar reports.",
        markScheme: [
          {
            point: "1914 analysis: European statesmen stumbled into war in 37 days via rigid mobilisation plans and credibility/humiliation fears",
            keywords: ["37 days", "mobilisation", "humiliation", "berlin", "vienna"],
          },
          {
            point: "Vietnam analysis: JFK/LBJ's elite Washington advisers escalated gradually (900 → 16,000 → combat) confident they could control events",
            keywords: ["advisers", "16,000", "jfk", "lbj", "control"],
          },
          {
            point: "Shared lesson: intelligent elites still blunder into disaster through hubris/overconfidence and blind spots toward local nationalism",
            keywords: ["overconfidence", "hubris", "blind spots", "credibility", "nationalism"],
          },
          {
            point: "Evaluative nuance: not pure accident — leaders made deliberate choices (5 July blank cheque, blocked 1956 vote, Tonkin Resolution)",
            keywords: ["deliberate", "5 july", "1956", "tonkin", "accident"],
          },
        ],
        commonError:
          "Treating both phrases as excuses claiming statesmen were helpless victims of accident, instead of evaluating elite hubris alongside deliberate escalation decisions.",
      },
      {
        id: "causes-of-vietnam-war-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "gulf-of-tonkin-comparison",
        question:
          "'The origins of the Vietnam War (1945–1965) showed **more differences than similarities** compared with the origins of the First World War (1914).' How far do you agree? Use direct thematic comparisons.",
        marks: 6,
        hints: [
          "Difference 1 (Escalation Speed): 37-day alliance/Schlieffen Plan chain reaction vs 20-year creeping escalation across Truman, Eisenhower, JFK and LBJ.",
          "Difference 2 (Territory): rival European empires seeking borderlands/dominance (Alsace-Lorraine, Bosnia, Belgium) vs decolonisation of French Indochina & 17th parallel.",
          "Difference 3 (Ideology): imperial honour & *Weltpolitik* among Great Power empires vs Cold War Capitalism vs Communism (Containment & Domino Theory).",
          "Similarity 1 (Flashpoints & 'blank cheques'): Sarajevo + 5 July German pledge vs disputed Gulf of Tonkin + 7 August Congressional Resolution.",
          "Similarity 2 (Credibility & local nationalism): fear of looking weak pushed leaders to escalate while underestimating Serbian and Vietnamese nationalism.",
          "Reach a clear, sustained verdict directly weighing whether differences or similarities mattered more.",
        ],
        modelAnswer:
          "I partially agree that the two conflicts differed sharply in structure and pace, yet beneath the surface their psychological and political triggers were strikingly similar. The starkest contrast was escalation speed: WWI snapped shut in 37 days through rigid European alliances and Germany's Schlieffen Plan rail timetables, whereas American combat in Vietnam crept upward across twenty years and four presidencies (Truman, Eisenhower, Kennedy and Johnson). Territory also differed fundamentally: 1914 pitted rival European empires contesting Alsace-Lorraine, Bosnia and neutral Belgium for hegemony, while Vietnam began as anti-colonial decolonisation across French Indochina frozen along the 17th parallel. Likewise, ideology shifted from imperial honour and *Weltpolitik* to a global Cold War collision between US Capitalist Containment (Domino Theory) and Communism. Nevertheless, profound similarities linked both wars: each relied on a summer flashpoint unlocking an unchecked 'blank cheque' — Sarajevo backed by Germany's 5 July pledge, and the disputed Gulf of Tonkin clash backed by Congress's 7 August Resolution. Moreover, in both eras Great Powers escalated out of intense credibility fears while fatally underestimating fierce Serbian and Vietnamese nationalism. Overall, differences were greater in *how fast* and *in what international system* war arrived, but deeper similarities in ideology, prestige fears and flashpoint pretexts best explain *why* leaders chose escalation.",
        markScheme: [
          {
            point: "Difference in speed/mechanism: 37-day alliance/Schlieffen Plan explosion vs 20-year creeping escalation across four US presidents",
            keywords: ["37 days", "schlieffen", "twenty years", "truman", "eisenhower"],
          },
          {
            point: "Difference in territory: rival European empires contesting borderlands (Alsace-Lorraine, Bosnia, Belgium) vs anti-colonial decolonisation (Indochina, 17th parallel)",
            keywords: ["alsace", "bosnia", "belgium", "decolonisation", "17th"],
          },
          {
            point: "Difference in ideology: imperial honour / Weltpolitik vs Cold War Capitalism vs Communism (Containment / Domino Theory)",
            keywords: ["weltpolitik", "containment", "domino", "capitalist", "communism"],
          },
          {
            point: "Similarity in flashpoints & 'blank cheques': Sarajevo + 5 July German pledge vs Gulf of Tonkin + 7 August Resolution",
            keywords: ["sarajevo", "5 july", "blank cheque", "tonkin", "7 august"],
          },
          {
            point: "Similarity in credibility fears & underestimating local nationalism (Serbian vs Vietnamese)",
            keywords: ["credibility", "underestimating", "serbian", "vietnamese", "nationalism"],
          },
          {
            point: "Sustained judgement weighing differences vs similarities directly to answer 'how far'",
            keywords: ["overall", "partially agree", "nevertheless", "how fast", "pretexts"],
          },
        ],
        commonError:
          "Describing WWI in the first half and Vietnam in the second half without direct side-by-side thematic comparisons, or forgetting a clear verdict answering 'how far'.",
      },
    ],
  },
];
