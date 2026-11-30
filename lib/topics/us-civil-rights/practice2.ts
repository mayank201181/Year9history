import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "us-civil-rights-p3",
    title: "Written Paper 3 — Jim Crow, Direct Action & Federal Intervention (1954–63)",
    questions: [
      {
        id: "us-civil-rights-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "jim-crow-brown-v-board",
        marks: 2,
        question:
          "State two distinct methods Southern states and white supremacist groups used to protect Jim Crow segregation and block Black political power before 1954.",
        hints: [
          "For your first method, recall how states bypassed the 15th Amendment at polling booths.",
          "For your second method, think about both physical terror and economic threats backed by biased local courts.",
        ],
        modelAnswer:
          "First, Southern states systematically disenfranchised Black citizens—bypassing the 15th Amendment—through poll taxes, impossibly rigged literacy tests, and grandfather clauses, keeping fewer than 10% of Deep South Black adults registered to vote by 1954. Second, groups such as the Ku Klux Klan and White Citizens' Councils enforced terror through lynchings, bombings, and economic reprisals like firing workers who tried to register, while all-white juries routinely acquitted perpetrators.",
        markScheme: [
          {
            point:
              "Identifies legal/electoral disenfranchisement bypassing the 15th Amendment (poll taxes, rigged literacy tests, grandfather clauses, <10% registered)",
            keywords: ["poll taxes", "literacy tests", "grandfather", "15th amendment", "disenfranchised", "10%"],
          },
          {
            point:
              "Identifies violence, economic intimidation, and legal impunity (KKK, White Citizens' Councils, lynchings, bombings, firing workers, all-white juries)",
            keywords: ["kkk", "ku klux klan", "citizens' councils", "lynchings", "firing", "juries", "bombings"],
          },
        ],
        commonError:
          "Listing two examples of the same method (e.g. writing only 'poll taxes' and 'literacy tests') instead of giving two distinct mechanisms covering both disenfranchisement and intimidation/violence.",
      },
      {
        id: "us-civil-rights-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "montgomery-direct-action",
        marks: 2,
        question:
          "Outline why historians reject the popular myth that Rosa Parks was merely a random tired passenger acting spontaneously on 1 December 1955.",
        hints: [
          "Recall Rosa Parks's official role inside a major civil rights organisation before her arrest, and earlier bus defiance in March 1955.",
          "Name the local Black women's group that printed and distributed tens of thousands of boycott flyers overnight.",
        ],
        modelAnswer:
          "Rosa Parks was not an accidental bystander—she was an experienced, trained NAACP secretary building on earlier defiance by 15-year-old Claudette Colvin nine months before. Her arrest immediately activated pre-existing grassroots networks: Jo Ann Robinson's Women's Political Council mimeographed roughly 50,000 leaflets overnight, and the Montgomery Improvement Association coordinated a 381-day boycott.",
        markScheme: [
          {
            point:
              "Corrects the individual myth: Rosa Parks was a trained, experienced NAACP secretary/activist (building on earlier resistance such as Claudette Colvin)",
            keywords: ["naacp", "secretary", "trained", "experienced", "claudette colvin", "activist"],
          },
          {
            point:
              "Shows pre-existing grassroots planning: Jo Ann Robinson's Women's Political Council printed ~50,000 leaflets overnight and the MIA organised the boycott",
            keywords: ["jo ann robinson", "women's political council", "wpc", "leaflets", "50,000", "mia"],
          },
        ],
        commonError:
          "Repeating that Rosa Parks was 'brave and refused to give up her seat' without naming her NAACP training or Jo Ann Robinson's Women's Political Council.",
      },
      {
        id: "us-civil-rights-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        marks: 3,
        question:
          "Explain how the 1956 Southern Manifesto and Governor Orval Faubus's 'Lost Year' (1958–59) demonstrated the severe limits of relying solely on Supreme Court rulings to end Jim Crow.",
        hints: [
          "Recall how many US Congressmen signed the 1956 Southern Manifesto and what loophole in *Brown II* (1955) they exploited.",
          "Describe what Governor Faubus did to Little Rock's public high schools in 1958–59 even after federal paratroopers escorted the Little Rock Nine.",
          "Cite the 1964 Deep South school-integration figure proving courtrooms alone could not enforce change.",
        ],
        modelAnswer:
          "Because the US Supreme Court possesses no army or police force of its own and *Brown II* (1955) set no firm timetable ('with all deliberate speed'), Southern elites mounted organised 'Massive Resistance'—exemplified by 101 US Congressmen signing the 1956 Southern Manifesto condemning *Brown* as judicial abuse. Even after President Eisenhower deployed the 101st Airborne Division to Little Rock in 1957, Governor Orval Faubus closed every public high school in the city for an entire academic year ('the Lost Year', 1958–59) rather than integrate classrooms. Consequently, by 1964—a full decade after *Brown*—fewer than 2% of Black pupils in the Deep South attended integrated schools, proving that mass direct action and federal legislation were required to turn legal rulings into daily reality.",
        markScheme: [
          {
            point:
              "Explains institutional/political resistance: 101 US Congressmen signed the Southern Manifesto exploiting *Brown II*'s lack of a deadline ('all deliberate speed') and the Court's lack of enforcement power",
            keywords: ["101", "congressmen", "deliberate speed", "massive resistance", "brown ii", "no army"],
          },
          {
            point:
              "Explains Little Rock's 'Lost Year': Faubus shut all public high schools in 1958–59 rather than accept integrated classrooms even after Eisenhower sent troops",
            keywords: ["closed", "shut", "high schools", "academic year", "101st", "eisenhower"],
          },
          {
            point:
              "Evidences long-term limit: fewer than 2% of Deep South Black children attended integrated schools by 1964, showing direct action and federal laws were needed",
            keywords: ["2%", "1964", "decade", "direct action", "legislation", "reality"],
          },
        ],
        commonError:
          "Treating Little Rock (1957) as a total victory that instantly desegregated Arkansas schools while forgetting the 1958–59 school closures and the <2% Deep South integration figure in 1964.",
      },
      {
        id: "us-civil-rights-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        marks: 3,
        question:
          "Explain why NAACP chief counsel Thurgood Marshall challenged racial segregation itself—using Kenneth and Mamie Clark's 'doll tests'—instead of suing Southern districts one by one for equal school funding.",
        hints: [
          "Think about how long fighting school by school for equal science labs and budgets would have taken.",
          "Explain what the Clarks' psychological 'doll tests' demonstrated about the harm of forced separation.",
          "State the constitutional principle Chief Justice Earl Warren unanimously upheld in May 1954.",
        ],
        modelAnswer:
          "Although Southern states spent far more per white pupil than per Black pupil, NAACP lawyers realised suing thousands of districts one by one for bigger budgets would take centuries while leaving racial separation intact. Instead, Thurgood Marshall cited psychologists Kenneth and Mamie Clark's 'doll tests' to show that legally enforced separation damaged Black children's sense of self-worth even if buildings were matched. This evidence helped persuade Chief Justice Earl Warren and a unanimous 9–0 Supreme Court in May 1954 that segregated public schools were 'inherently unequal' under the 14th Amendment, overturning *Plessy v. Ferguson* in education nationwide.",
        markScheme: [
          {
            point:
              "Explains why district-by-district funding lawsuits were rejected: fighting school by school would take centuries and leave segregation intact",
            keywords: ["centuries", "thousands", "budgets", "intact", "one by one", "separation"],
          },
          {
            point:
              "Explains the role of Kenneth and Mamie Clark's 'doll tests': proved forced segregation inflicted psychological harm and inferiority on Black children",
            keywords: ["psychological", "self-worth", "inferiority", "harm", "damaged", "children"],
          },
          {
            point:
              "Links to the May 1954 constitutional ruling: Chief Justice Earl Warren's unanimous 9–0 verdict declared segregated schools 'inherently unequal' under the 14th Amendment, overturning *Plessy*",
            keywords: ["earl warren", "9-0", "unanimous", "inherently unequal", "14th amendment", "plessy"],
          },
        ],
        commonError:
          "Assuming *Brown v. Board* simply ordered states to spend more money on Black schools rather than declaring racial separation itself 'inherently unequal'.",
      },
      {
        id: "us-civil-rights-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        marks: 3,
        question:
          "Explain how Mahatma Gandhi's *satyagraha* movement in India influenced the philosophy and protest methods of the US Civil Rights Movement.",
        hints: [
          "Recall who advised Martin Luther King Jr. on Gandhian strategy and King's own 1959 visit to India.",
          "Explain how disciplined civil disobedience acted as a 'moral spotlight' against unjust laws.",
          "Give concrete US campaign examples that adapted boycotts, sit-ins, or marches.",
        ],
        modelAnswer:
          "Advised by veteran strategist Bayard Rustin and inspired deeply enough to visit India in 1959, Dr. Martin Luther King Jr. adapted Gandhi's non-violent civil disobedience (*satyagraha*) to challenge Jim Crow. Rather than provoking chaos, disciplined peaceful disobedience acted as a moral spotlight—openly breaking unjust segregation laws and accepting arrest to expose hidden racism to moderate citizens. American activists applied these principles across landmark campaigns, from Montgomery's 381-day economic boycott to Greensboro's disciplined lunch-counter sit-ins and the peaceful marches of Birmingham and Selma.",
        markScheme: [
          {
            point:
              "Identifies direct transmission to US leaders (MLK Jr., Bayard Rustin's advice, King's 1959 India visit)",
            keywords: ["bayard rustin", "rustin", "1959", "king", "mlk", "civil disobedience"],
          },
          {
            point:
              "Explains the 'moral spotlight' mechanism (disciplined peaceful breaking of unjust laws to expose hidden injustice and win public sympathy)",
            keywords: ["moral spotlight", "unjust", "expose", "discipline", "arrest", "hypocrisy"],
          },
          {
            point:
              "Cites specific US non-violent direct action adaptations (Montgomery boycott, Greensboro sit-ins, Birmingham, or Selma marches)",
            keywords: ["montgomery", "boycott", "greensboro", "sit-ins", "birmingham", "selma"],
          },
        ],
        commonError:
          "Writing simply that 'Gandhi was peaceful so Martin Luther King Jr. was peaceful too' without explaining *how* disciplined non-violence exposed moral hypocrisy or naming specific US campaigns.",
      },
      {
        id: "us-civil-rights-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        marks: 4,
        question:
          "Explain how the 1961 Freedom Rides compelled the federal government to enforce desegregation on interstate bus routes across the Deep South.",
        hints: [
          "State which organisations launched and sustained the rides, and why existing Supreme Court rulings were being ignored.",
          "Describe the violent mob attacks in Alabama (naming Anniston, Birmingham, or Montgomery).",
          "Link national outrage to Attorney General Robert F. Kennedy's response and the specific federal agency rules taking effect in November 1961.",
        ],
        modelAnswer:
          "Although Supreme Court rulings (*Morgan v. Virginia* and *Boynton v. Virginia*) already banned segregation in interstate travel, Deep South terminals ignored them; CORE launched integrated bus journeys in May 1961—sustained by SNCC volunteers—specifically to force federal enforcement. In Anniston, Alabama, a white mob firebombed a bus, and riders suffered savage beatings in Birmingham and Montgomery while local police failed to intervene. Horrified national and Cold War press coverage left Attorney General Robert F. Kennedy no choice but to deploy federal marshals to protect riders. Kennedy then petitioned the Interstate Commerce Commission (ICC), which issued strict regulations effective November 1961 banning all 'Whites Only' signs in interstate bus terminals.",
        markScheme: [
          {
            point:
              "Explains organisers and aim: CORE launched and SNCC sustained integrated interstate bus rides to test ignored federal desegregation rulings",
            keywords: ["core", "sncc", "interstate", "boynton", "morgan", "ignored", "test"],
          },
          {
            point:
              "Details racist backlash: white mob firebombed a bus in Anniston, Alabama, and riders were savagely beaten in Birmingham and Montgomery",
            keywords: ["anniston", "firebombed", "beaten", "mob", "birmingham", "montgomery"],
          },
          {
            point:
              "Explains immediate executive intervention: shocking press coverage forced Attorney General Robert F. Kennedy to send federal marshals",
            keywords: ["robert", "rfk", "attorney general", "marshals", "press", "shock"],
          },
          {
            point:
              "Specifies the binding federal outcome: the Interstate Commerce Commission (ICC) enforced terminal desegregation rules from November 1961",
            keywords: ["icc", "interstate commerce commission", "november 1961", "terminals", "signs", "rules"],
          },
        ],
        commonError:
          "Confusing the 1961 Freedom Rides (interstate buses enforced by the ICC) with the 1955–56 Montgomery Bus Boycott (city buses ended by *Browder v. Gayle*) or the 1964 Civil Rights Act.",
      },
      {
        id: "us-civil-rights-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        marks: 4,
        question:
          "Compare how economic leverage and community organisation worked in the Montgomery Bus Boycott (1955–56) versus the Greensboro Sit-Ins (1960), highlighting both shared tactics and key differences.",
        hints: [
          "Identify the shared economic weapon used against Montgomery City Lines and Woolworth's lunch counters.",
          "Explain how leadership differed: established Black churches, WPC, and MIA versus four North Carolina A&T college freshmen and Ella Baker's SNCC.",
          "Contrast geographic scale and duration (381 days in one city paired with *Browder v. Gayle* versus a rapid wave across 55+ cities in 13 states).",
        ],
        modelAnswer:
          "Both campaigns succeeded by hitting white-owned businesses financially while maintaining strict non-violent discipline: Montgomery withdrew roughly 75% of bus riders until Montgomery City Lines neared bankruptcy, while polite student sit-ins filled Woolworth's stools and drove away lunch-counter revenue until the chain desegregated in July 1960. However, their leadership differed sharply: Montgomery relied on established local churches, Jo Ann Robinson's Women's Political Council, and the MIA's 300-car volunteer pool under Martin Luther King Jr., whereas Greensboro was sparked by four college freshmen and spread via student workshops and Ella Baker's new youth group, SNCC. Their scale and timelines also contrasted: Montgomery endured for 381 days in one Alabama city until the Supreme Court upheld *Browder v. Gayle*, while sit-ins erupted across more than 55 cities in 13 states within weeks.",
        markScheme: [
          {
            point:
              "Identifies shared economic leverage: hitting business profits (75% of Montgomery bus fares vs Woolworth's lunch-counter sales leading to July 1960 desegregation)",
            keywords: ["75%", "bankruptcy", "woolworth", "revenue", "july 1960", "financially"],
          },
          {
            point:
              "Contrasts leadership/organisation: churches, WPC, and MIA's 300-car pool in Montgomery vs four college freshmen, Ella Baker, and SNCC in Greensboro",
            keywords: ["churches", "300-car", "freshmen", "ella baker", "sncc", "mia"],
          },
          {
            point:
              "Contrasts scale and speed: one city over 381 days vs rapid student wave across 55+ cities in 13 states",
            keywords: ["381", "55", "13 states", "weeks", "one alabama city", "wave"],
          },
          {
            point:
              "Notes Montgomery's essential legal pairing (*Browder v. Gayle* Supreme Court ruling) alongside grassroots protest",
            keywords: ["browder", "supreme court", "upheld", "court", "legal"],
          },
        ],
        commonError:
          "Describing Montgomery in one paragraph and Greensboro in another without making direct comparative points on shared economic pressure, contrasting leadership, and geographic scale.",
      },
      {
        id: "us-civil-rights-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "jim-crow-brown-v-board",
        marks: 4,
        question:
          "Using NOP (Nature, Origin, Purpose) and your own knowledge, evaluate how useful the iconic September 1957 newspaper photograph of 15-year-old Elizabeth Eckford walking calmly past a screaming white mob outside Little Rock Central High School is to a historian studying the crisis.",
        hints: [
          "State Nature and Origin (a contemporary press photograph taken outside Central High School in September 1957 during Governor Faubus's standoff).",
          "Explain Purpose (front-page journalism documenting a dramatic public confrontation for national and international readers).",
          "Weigh what the photo uniquely proves (extreme mob hostility, student dignity, and why images triggered Cold War shock) against what a single snapshot omits (Eisenhower's motives, Faubus's National Guard orders, or the 1958–59 school closures).",
        ],
        modelAnswer:
          "This source is a contemporary front-page press photograph captured outside Little Rock Central High School in September 1957 as the Little Rock Nine attempted to enrol under *Brown v. Board*. Its journalistic purpose was to document a dramatic public clash for national and global audiences. The photograph is enormously useful because it provides direct visual proof of the raw racist hostility of Massive Resistance contrasted against Eckford's calm courage—helping historians explain why domestic shock and Soviet Cold War propaganda pressured President Eisenhower to send 1,000 paratroopers of the 101st Airborne Division. However, a single still photograph captures only one brief moment outside the school gates and cannot reveal Eisenhower's constitutional calculations, Governor Faubus's political motives, or the subsequent 'Lost Year' school closures in 1958–59, so historians must cross-reference it with presidential records and student testimonies.",
        markScheme: [
          {
            point:
              "Identifies Nature and Origin accurately (contemporary press photograph taken outside Central High School in September 1957 during the Little Rock Nine enrolment crisis)",
            keywords: ["press", "front-page", "central high", "little rock nine", "enrol", "contemporary"],
          },
          {
            point:
              "Explains Purpose (journalistic news coverage capturing a dramatic public confrontation for national and global readers)",
            keywords: ["journalistic", "document", "audiences", "global", "clash", "readers"],
          },
          {
            point:
              "Explains strong historical utility with own knowledge (visual evidence of mob hostility vs student calm that fuelled Cold War Soviet propaganda and pushed Eisenhower to deploy the 101st Airborne)",
            keywords: ["cold war", "soviet", "eisenhower", "101st", "paratroopers", "massive resistance"],
          },
          {
            point:
              "Identifies clear limitations of a single snapshot (omits presidential/governor motives and the 1958–59 'Lost Year' school closures; needs cross-referencing with written records)",
            keywords: ["single", "omits", "motives", "lost year", "1958", "cross-reference"],
          },
        ],
        commonError:
          "Assuming 'a photograph never lies so it has no limitations'—even an authentic photo shows only one frozen moment and cannot explain White House motives or later outcomes like the 'Lost Year' without written sources.",
      },
      {
        id: "us-civil-rights-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "montgomery-direct-action",
        marks: 5,
        question:
          "Assess the strategic and ethical debate surrounding SCLC's decision to march thousands of schoolchildren in Birmingham's 'Children's Crusade' in May 1963.",
        hints: [
          "Explain the context: why had adult marches in 'Bombingham' started losing momentum by late April 1963?",
          "Present the strategic case FOR involving young pupils (filling jails, moral impact on TV, pushing JFK to act).",
          "Present the ethical case AGAINST exposing children to fire hoses, attack dogs, and arrest, then reach a balanced judgement.",
        ],
        modelAnswer:
          "In heavily segregated 'Bombingham', adult protests had begun stalling because working parents risked losing their jobs if jailed and MLK Jr. himself had been arrested. Strategically, allowing thousands of trained, fearless pupils to march overwhelmed Birmingham's jails and injected unstoppable fresh energy into Project C. When Bull Connor unleashed high-pressure fire hoses and police dogs on peaceful teenagers, network television broadcasts horrified tens of millions of viewers and helped compel President Kennedy to propose the June 1963 Civil Rights Bill. Ethically, however, critics—including cautious allies and northern commentators—argued that deliberately placing children in harm's way against violent police was morally reckless and risked serious injury or death. Overall, while the personal risks to pupils were genuinely severe, the Children's Crusade proved a decisive strategic turning point that broke a deadly stalemate and accelerated the 1964 Civil Rights Act.",
        markScheme: [
          {
            point:
              "Explains context: Birmingham ('Bombingham') protests were stalling because adult workers feared losing jobs if arrested",
            keywords: ["bombingham", "stalling", "jobs", "parents", "project c", "arrested"],
          },
          {
            point:
              "Strategic case for pupils: thousands of trained youths overwhelmed city jails and revitalised the campaign peacefully",
            keywords: ["jails", "overwhelmed", "energy", "trained", "revitalised", "momentum"],
          },
          {
            point:
              "Decisive media/political outcome: Bull Connor's hoses and dogs against teenagers on TV shocked America and drove JFK's June 1963 Civil Rights Bill",
            keywords: ["bull connor", "hoses", "dogs", "television", "kennedy", "civil rights bill"],
          },
          {
            point:
              "Ethical critique: critics argued placing young people at risk of brutal police violence, arrest, and trauma was morally reckless",
            keywords: ["critics", "reckless", "danger", "harm", "injury", "risk"],
          },
          {
            point:
              "Balanced overall judgement weighing intense moral risk against the campaign's transformative breakthrough",
            keywords: ["overall", "however", "turning point", "stalemate", "1964", "breakthrough"],
          },
        ],
        commonError:
          "Arguing purely that the Children's Crusade was 'a great success' (or purely 'wrong') without weighing BOTH the moral danger to pupils and the strategic breakthrough it achieved.",
      },
      {
        id: "us-civil-rights-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "jim-crow-brown-v-board",
        marks: 6,
        question:
          "'Between 1954 and 1963, Cold War foreign policy pressures were more important than domestic grassroots protests in pushing US presidents to support civil rights.' How far do you agree?",
        hints: [
          "First present the strongest evidence for Cold War pressure (Soviet propaganda in newly independent African/Asian nations, Little Rock 1957, Birmingham 1963).",
          "Next present the strongest evidence for domestic grassroots action (Montgomery's 381-day boycott, Greensboro sit-ins, CORE/SNCC Freedom Riders, Birmingham marchers) alongside federal courts.",
          "Explain how the two interacted—could Cold War embarrassment have happened without activists confronting Jim Crow openly?—and conclude with a clear judgement.",
        ],
        modelAnswer:
          "Cold War rivalry gave US presidents a powerful international motive to act because the Soviet Union eagerly broadcast images of American racism to newly independent African and Asian nations, exposing US democratic hypocrisy. This global pressure helped persuade a reluctant President Eisenhower to deploy 1,000 paratroopers of the 101st Airborne to Little Rock in 1957, and worried President Kennedy as Birmingham's violence played on world screens in 1963. Nevertheless, domestic grassroots activists were the indispensable force that created those crises in the first place: Rosa Parks, the Women's Political Council, and Montgomery commuters broke bus segregation economically; Greensboro freshmen and SNCC desegregated lunch counters across 55+ cities; CORE Freedom Riders forced Robert Kennedy and the ICC to act; and SCLC marchers confronted Bull Connor. Federal court rulings like Brown v. Board (1954) and domestic Northern public outrage on evening television also pressured presidents directly, independent of Moscow. Crucially, Cold War anxiety only mattered once disciplined non-violent protesters dragged hidden Southern injustice into full camera view. Therefore, I disagree with the claim: Cold War rivalry was a vital amplifier that accelerated White House action, but domestic grassroots protest was the primary engine making federal intervention unavoidable.",
        markScheme: [
          {
            point:
              "Explains Cold War mechanism: Soviet propaganda exploited US racism to undermine American credibility among newly independent African and Asian nations",
            keywords: ["soviet", "propaganda", "african", "asian", "hypocrisy", "credibility"],
          },
          {
            point:
              "Provides concrete Cold War examples (Eisenhower sending 101st Airborne to Little Rock 1957 and/or JFK responding to global shock over Birmingham 1963)",
            keywords: ["eisenhower", "101st", "little rock", "1957", "kennedy", "global"],
          },
          {
            point:
              "Evidences domestic grassroots agency across multiple campaigns (Montgomery boycott/WPC, Greensboro sit-ins/SNCC, CORE Freedom Rides, Birmingham marches)",
            keywords: ["montgomery", "greensboro", "freedom riders", "core", "sncc", "bull connor"],
          },
          {
            point:
              "Recognises additional domestic pressures (federal courts such as Brown v. Board and Northern evening-news public outrage)",
            keywords: ["brown", "courts", "northern", "television", "outrage", "icc"],
          },
          {
            point:
              "Analyses causal interaction: Cold War embarrassment only surfaced because disciplined non-violent activists exposed Jim Crow in front of cameras",
            keywords: ["cameras", "exposed", "dragged", "only mattered", "trigger", "amplifier"],
          },
          {
            point:
              "Delivers a clear, substantiated judgement weighing grassroots protest as the primary engine and Cold War pressure as an accelerating amplifier",
            keywords: ["disagree", "therefore", "primary", "engine", "unavoidable", "indispensable"],
          },
        ],
        commonError:
          "Treating Cold War pressure and domestic protests as completely separate lists instead of explaining *how* grassroots confrontation actually triggered the international embarrassment presidents feared.",
      },
    ],
  },
  {
    id: "us-civil-rights-p4",
    title: "Written Paper 4 — Legislation, Black Power & Source Evaluation (1963–68)",
    questions: [
      {
        id: "us-civil-rights-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "mlk-legislation-1964-1965",
        marks: 2,
        question:
          "State two ways the 28 August 1963 March on Washington aimed to build national momentum for federal civil rights reform.",
        hints: [
          "Think about the rally's size, interracial coalition, organisers (A. Philip Randolph and Bayard Rustin), and dual slogan 'Jobs and Freedom'.",
          "Recall how Martin Luther King Jr.'s speech at the Lincoln Memorial appealed to core American ideals.",
        ],
        modelAnswer:
          "First, masterminded by A. Philip Randolph and Bayard Rustin, the rally brought roughly 250,000 Black and white citizens peacefully to the Lincoln Memorial under the banner of 'Jobs and Freedom', showcasing broad interracial backing for JFK's stalled bill. Second, Dr. Martin Luther King Jr.'s 'I Have a Dream' speech framed equality as the true fulfilment of the American Declaration of Independence, winning powerful moral sympathy across the nation.",
        markScheme: [
          {
            point:
              "Scale, peaceful coalition, and economic link: ~250,000 Black and white marchers at the Lincoln Memorial (organised by Randolph and Rustin) campaigning for 'Jobs and Freedom'",
            keywords: ["250,000", "lincoln memorial", "randolph", "rustin", "jobs and freedom", "interracial"],
          },
          {
            point:
              "Moral framing: MLK Jr.'s 'I Have a Dream' speech linked civil rights to the Declaration of Independence to win national sympathy",
            keywords: ["dream", "declaration of independence", "sympathy", "fulfilment", "moral"],
          },
        ],
        commonError:
          "Mentioning only 'Martin Luther King Jr. gave a famous speech' without naming the 250,000 interracial crowd, the Lincoln Memorial, Randolph and Rustin, or how the speech framed American ideals.",
      },
      {
        id: "us-civil-rights-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "malcolm-x-black-power",
        marks: 2,
        question:
          "Outline why Dr. Martin Luther King Jr. shifted toward economic justice in his final year (1967–68) and name the federal housing law Congress passed days after his assassination.",
        hints: [
          "Recall the name of King's 1968 anti-poverty initiative and why he travelled to Memphis, Tennessee in April 1968.",
          "Name the April 1968 Act that banned racial discrimination in selling or renting homes.",
        ],
        modelAnswer:
          "By 1967–68, King recognised that ending written Southern Jim Crow laws had not lifted Black families out of deep poverty, leading him to launch the Poor People's Campaign, oppose the Vietnam War, and travel to Memphis to back striking Black sanitation workers. Days after his assassination on 4 April 1968, Congress passed the Fair Housing Act (1968), outlawing racial discrimination in the sale or rental of homes.",
        markScheme: [
          {
            point:
              "Explains MLK's late-career economic shift (legal rights did not cure poverty; launched Poor People's Campaign / backed Memphis sanitation workers / opposed Vietnam War)",
            keywords: ["poor people", "poverty", "sanitation", "memphis", "vietnam", "economic"],
          },
          {
            point:
              "Correctly names the Fair Housing Act (1968) banning discrimination in selling or renting homes",
            keywords: ["fair housing", "rental", "renting", "sale", "4 april 1968", "discrimination"],
          },
        ],
        commonError:
          "Assuming Martin Luther King Jr.'s work ended with the 1965 Voting Rights Act, or confusing the 1968 Fair Housing Act with the 1964 Civil Rights Act.",
      },
      {
        id: "us-civil-rights-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        marks: 3,
        question:
          "Explain how Mississippi's Freedom Summer (1964) and Selma's 'Bloody Sunday' (7 March 1965) combined to make federal voting-rights legislation politically unstoppable.",
        hints: [
          "Recall the three voter-registration workers murdered by the KKK during SNCC's 1964 Mississippi drive.",
          "Describe what Alabama state troopers did to ~600 peaceful marchers (including John Lewis) on the Edmund Pettus Bridge.",
          "Link interrupted Sunday-night TV broadcasts to President Johnson's speech to Congress and the August 1965 law.",
        ],
        modelAnswer:
          "During SNCC's Freedom Summer (1964), KKK members aided by local police murdered three voter-registration workers—James Chaney, Andrew Goodman, and Michael Schwerner—exposing lethal terror against Black voting drives despite the 1964 Civil Rights Act. Then, with under 2% of Black adults registered in Dallas County, Alabama state troopers clubbed and tear-gassed roughly 600 peaceful marchers—including SNCC chairman John Lewis—on Selma's Edmund Pettus Bridge on 7 March 1965. Television networks interrupted evening programming to beam the bloodshed nationwide, enabling President Lyndon B. Johnson to address Congress echoing 'We shall overcome' and sign the Voting Rights Act on 6 August 1965.",
        markScheme: [
          {
            point:
              "Explains Freedom Summer (1964): KKK murder of Chaney, Goodman, and Schwerner exposed extreme danger facing voter registrars in Mississippi",
            keywords: ["chaney", "goodman", "schwerner", "kkk", "murdered", "sncc"],
          },
          {
            point:
              "Explains Selma Bloody Sunday: fewer than 2% registered; Alabama state troopers clubbed and tear-gassed ~600 marchers (including John Lewis) on the Edmund Pettus Bridge",
            keywords: ["edmund pettus", "bridge", "state troopers", "john lewis", "600", "tear-gassed", "2%"],
          },
          {
            point:
              "Links TV shock to White House action: interrupted TV broadcasts sparked national outrage, prompting LBJ's 'We shall overcome' speech and the August 1965 Voting Rights Act",
            keywords: ["television", "we shall overcome", "johnson", "lbj", "august 1965", "voting rights act"],
          },
        ],
        commonError:
          "Writing only about Selma while skipping Freedom Summer (1964), or misdating the resulting statute as the 1964 Civil Rights Act instead of the 1965 Voting Rights Act.",
      },
      {
        id: "us-civil-rights-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        marks: 3,
        question:
          "Explain how the specific enforcement provisions inside the 1965 Voting Rights Act rapidly transformed Deep South politics.",
        hints: [
          "Name the discriminatory registration barrier the Act immediately abolished.",
          "Explain the two proactive federal tools—federal registrars and 'preclearance'—that prevented Southern states from stalling.",
          "Cite exact voter-registration statistics (overall 1965 total and Mississippi's 1964→1967 jump).",
        ],
        modelAnswer:
          "First, the Voting Rights Act outlawed rigged literacy tests that Southern registrars had long exploited to disqualify Black applicants. Second, rather than relying on slow lawsuits, it sent federal registrars directly into Southern counties to enrol voters and required 'preclearance'—federal approval before states could alter electoral rules. Consequently, over 250,000 new Black voters registered by the end of 1965 and Mississippi registration leaped from roughly 6.7% (1964) to 59.8% (1967), empowering Black citizens to elect accountable local and state officials.",
        markScheme: [
          {
            point:
              "Identifies abolished barrier: outlawed rigged Southern voter literacy tests",
            keywords: ["literacy tests", "outlawed", "banned", "abolished", "disqualify"],
          },
          {
            point:
              "Explains active federal mechanisms: dispatched federal registrars/observers and mandated federal 'preclearance' before changing voting laws",
            keywords: ["federal registrars", "registrars", "preclearance", "approval", "observers"],
          },
          {
            point:
              "Evidences measurable political transformation (250,000+ voters by late 1965, Mississippi jumping from 6.7% to 59.8%, rising Black elected officials)",
            keywords: ["250,000", "6.7", "59.8", "mississippi", "elected", "officials"],
          },
        ],
        commonError:
          "Saying vaguely that 'the law let Black people vote' without naming banned literacy tests, federal registrars/preclearance, or supporting statistics like 6.7% to 59.8%.",
      },
      {
        id: "us-civil-rights-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        marks: 3,
        question:
          "Explain why major urban uprisings erupted in Watts (August 1965), Newark, and Detroit (1967) in cities that had no written Jim Crow statutes.",
        hints: [
          "Distinguish written Southern *de jure* segregation from lived Northern/Western *de facto* barriers in housing and schools.",
          "Mention economic grievances (unemployment and poverty roughly three times the white rate) left unsolved by the 1964–65 Acts.",
          "Include the immediate flashpoint of harsh policing and brutality (remember Watts erupted just five days after the Voting Rights Act!).",
        ],
        modelAnswer:
          "Although Los Angeles, Newark, and Detroit lacked written Jim Crow signs, Black residents endured severe *de facto* segregation in decaying housing slums, redlined neighbourhoods, and underfunded urban schools. The 1964 and 1965 federal statutes ended Southern legal barriers without fixing chronic urban unemployment or poverty rates that remained roughly three times the white rate. Routine police brutality and hostility towards ghetto communities lit the fuse—sparking the six-day Watts uprising just five days after the Voting Rights Act was signed, followed by even deadlier unrest in Newark and Detroit in 1967.",
        markScheme: [
          {
            point:
              "Explains *de facto* segregation in Northern/Western cities (segregated housing slums, redlining, underfunded schools despite no Jim Crow laws)",
            keywords: ["de facto", "slums", "housing", "redlined", "redlining", "schools"],
          },
          {
            point:
              "Explains unresolved economic hardship (high unemployment and poverty ~3× white rate untouched by 1964–65 legal reforms)",
            keywords: ["unemployment", "poverty", "three times", "3x", "economic", "1964"],
          },
          {
            point:
              "Identifies routine police brutality / tensions as the immediate spark (noting Watts began just five days after the 1965 Voting Rights Act)",
            keywords: ["police", "brutality", "five days", "six-day", "spark", "fuse"],
          },
        ],
        commonError:
          "Assuming Northern and Western residents rioted because they could not vote or faced 'Whites Only' restaurant signs—missing the vital distinction between *de jure* and *de facto* inequality.",
      },
      {
        id: "us-civil-rights-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        marks: 4,
        question:
          "Explain why historians argue the Black Panther Party cannot be understood accurately if students focus solely on its armed patrols.",
        hints: [
          "Place the Oakland patrols in their legal context (open-carry California statutes in October 1966 under Huey P. Newton and Bobby Seale).",
          "Describe the concrete social and legal goals written into their Ten-Point Program.",
          "Highlight their grassroots 'Survival Programs' (especially Free Breakfast for Children and free clinics) and why FBI COINTELPRO targeted those too.",
        ],
        modelAnswer:
          "Co-founded in Oakland in October 1966 by Huey P. Newton and Bobby Seale, the Black Panthers did conduct armed community patrols monitoring police brutality—which were initially lawful under California's open-carry gun laws. However, reducing them to guns ignores their structured Ten-Point Program demanding full employment, decent housing, fair trials, and community education. Equally vital were their grassroots 'Survival Programs', notably Free Breakfast for Children (feeding tens of thousands of pupils weekly and helping inspire the 1975 federal School Breakfast Program) alongside free medical clinics. Indeed, FBI Director J. Edgar Hoover's secret COINTELPRO campaign deliberately targeted these breakfast kitchens alongside armed patrols precisely because social aid won the Panthers broad grassroots legitimacy.",
        markScheme: [
          {
            point:
              "Contextualises armed patrols: founded in Oakland (Oct 1966) by Newton and Seale to monitor police brutality legally under California open-carry laws",
            keywords: ["oakland", "newton", "seale", "open-carry", "california", "police brutality"],
          },
          {
            point:
              "Explains the Ten-Point Program demanding jobs, decent housing, fair trials, and education",
            keywords: ["ten-point", "employment", "housing", "fair trials", "education", "jobs"],
          },
          {
            point:
              "Details 'Survival Programs'—especially Free Breakfast for Children (feeding tens of thousands weekly) and free medical clinics",
            keywords: ["survival", "breakfast", "clinics", "tens of thousands", "1975", "medical"],
          },
          {
            point:
              "Explains FBI COINTELPRO targeting of social programmes because they built community respect and legitimacy",
            keywords: ["cointelpro", "hoover", "fbi", "legitimacy", "community", "targeted"],
          },
        ],
        commonError:
          "Dismissing the Black Panthers purely as a violent gang—the exact one-sided stereotype created by FBI propaganda that omits their Ten-Point Program and Free Breakfast survival clinics.",
      },
      {
        id: "us-civil-rights-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        marks: 4,
        question:
          "Explain why Title VII and federal school-funding powers inside the 1964 Civil Rights Act mattered far beyond removing 'Whites Only' restaurant signs—yet still left Southern ballot boxes blocked.",
        hints: [
          "Recall every group protected in employment under Title VII and the new agency (EEOC) created to enforce workplace fairness.",
          "Explain how federal school-funding powers finally broke a decade of post-*Brown* stalling (<2% integrated by 1964).",
          "Connect the 60-working-day Senate filibuster to what the 1964 Act failed to ban—and cite Selma's <2% voter registration rate.",
        ],
        modelAnswer:
          "Beyond outlawing segregation in public accommodations like hotels, cinemas, and parks, Title VII of the 1964 Civil Rights Act banned employment discrimination on the basis of race, colour, religion, sex, or national origin and created the EEOC, transforming American workplace law for everyone. Equally crucial, the Act empowered the federal government to cut funding from segregated school districts and sue defiant boards—giving *Brown v. Board* real financial teeth after ten years in which fewer than 2% of Deep South Black children attended integrated schools. Passed after LBJ broke a 60-working-day Southern Senate filibuster, the statute dismantled written *de jure* segregation in public spaces. Nevertheless, it did not abolish rigged Southern literacy tests or local registrar obstruction, leaving fewer than 2% of Black adults registered to vote in Dallas County (Selma) and making the 1965 Voting Rights Act essential.",
        markScheme: [
          {
            point:
              "Explains Title VII workplace impact: banned employment discrimination by race, colour, religion, sex, or national origin and created the EEOC",
            keywords: ["eeoc", "employment", "workplace", "religion", "sex", "national origin"],
          },
          {
            point:
              "Explains federal school-desegregation enforcement: cutting federal funding and suing non-compliant districts finally gave *Brown* real teeth after <2% Deep South integration by 1964",
            keywords: ["cut funding", "sue", "brown", "teeth", "integrated", "districts"],
          },
          {
            point:
              "Places the statute in political/legal context: ended *de jure* segregation in public accommodations after LBJ broke the 60-working-day Southern Senate filibuster",
            keywords: ["de jure", "public accommodations", "filibuster", "60-working-day", "hotels", "lbj"],
          },
          {
            point:
              "Explains the critical unfinished gap: left rigged literacy tests intact (under 2% Black adults registered in Dallas County/Selma), requiring the 1965 Voting Rights Act",
            keywords: ["literacy tests", "dallas county", "selma", "1965", "voting rights act", "registrars"],
          },
        ],
        commonError:
          "Treating the 1964 Civil Rights Act as simply 'desegregating restaurants'—or mistakenly claiming it abolished literacy tests—while missing Title VII's workplace protections and federal school-funding powers.",
      },
      {
        id: "us-civil-rights-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        marks: 4,
        question:
          "Using NOP (Nature, Origin, Purpose) and your own knowledge, evaluate how useful the 1968 Kerner Commission report's warning of 'two societies, one black, one white—separate and unequal' is to a historian assessing Civil Rights progress.",
        hints: [
          "Identify Nature and Origin: who commissioned this official report after the 1967 Detroit and Newark uprisings?",
          "State its Purpose: investigating the root causes of urban unrest and advising federal policymakers.",
          "Explain why its mainstream origin makes its criticism exceptionally weighty (and note how it inverted *Plessy*), then add one fair limitation.",
        ],
        modelAnswer:
          "The Kerner Report was an official government inquiry commissioned by President Lyndon B. Johnson after the 1967 Detroit and Newark riots and chaired by Illinois Governor Otto Kerner. Its purpose was to investigate the root causes of urban unrest honestly and recommend federal policies to prevent further violence. This mainstream presidential origin makes the source exceptionally valuable: rather than radical activists, the federal government's own panel admitted that white racism, chronic poverty (~3× the white rate), segregated slums, and police hostility left America 'separate and unequal'—deliberately reversing *Plessy v. Ferguson*'s old slogan despite the 1964–65 laws. Its main limitation is that it concentrates heavily on Northern and Western urban crises rather than Southern legal and voting triumphs (such as Mississippi registration jumping from 6.7% to 59.8%), so historians must combine it with Southern evidence for a complete national judgement.",
        markScheme: [
          {
            point:
              "Identifies Nature and Origin accurately (official federal inquiry appointed by President LBJ after the 1967 Detroit and Newark riots, chaired by Otto Kerner)",
            keywords: ["official", "johnson", "lbj", "detroit", "newark", "otto kerner", "1967"],
          },
          {
            point:
              "States Purpose (to diagnose root causes of urban riots and advise federal policy remedies)",
            keywords: ["root causes", "investigate", "policy", "remedies", "prevent", "unrest"],
          },
          {
            point:
              "Explains exceptional weight using own knowledge (mainstream presidential panel admitting white racism, ~3× poverty, and inverting *Plessy*'s 'separate but equal')",
            keywords: ["presidential", "white racism", "plessy", "poverty", "3x", "reversing", "admitted"],
          },
          {
            point:
              "Identifies a clear limitation (focuses mainly on urban crisis outside the South, omitting Southern legal/voting breakthroughs like 6.7% to 59.8%)",
            keywords: ["limitation", "southern", "59.8", "6.7", "combine", "northern"],
          },
        ],
        commonError:
          "Treating the Kerner Commission as a radical protest group's pamphlet instead of recognising that its official White House origin is exactly what makes its confession of inequality so powerful.",
      },
      {
        id: "us-civil-rights-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        marks: 5,
        question:
          "Analyse how the 'radical flank effect' and the escalation of the Vietnam War (1965–68) pulled the US Civil Rights Movement in conflicting political directions during the late 1960s.",
        hints: [
          "Define the 'radical flank effect' clearly using Malcolm X, Stokely Carmichael's Black Power, or the Black Panthers alongside MLK Jr.",
          "Balance that against the conservative 'white backlash' (Nixon's 1968 victory and FBI COINTELPRO).",
          "Explain how Vietnam War spending and MLK's April 1967 opposition drained anti-poverty funds and fractured his alliance with LBJ.",
        ],
        modelAnswer:
          "Sociologists use the 'radical flank effect' to describe how militant voices—such as Malcolm X, Stokely Carmichael's Black Power (1966), and the Black Panthers—rejected slow gradualism and challenged white complacency. Ironically, fear that urban anger would boil over into wider unrest made moderate white politicians far more anxious to negotiate with non-violent leaders like Martin Luther King Jr. At the same time, militant imagery and riots in Watts (1965) and Detroit (1967) alienated moderate white voters, fuelling a conservative white backlash that aided Richard Nixon's 1968 'law and order' victory alongside FBI COINTELPRO disruption. Meanwhile, President Johnson's escalation of the Vietnam War drained billions away from Great Society anti-poverty programmes, while MLK Jr.'s moral opposition to the war in April 1967 shattered his working alliance with LBJ. Together, these cross-currents exposed deep economic injustice even as they fractured the federal coalition that had passed the 1964 and 1965 laws.",
        markScheme: [
          {
            point:
              "Defines the radical flank effect accurately (militant voices like Malcolm X, Carmichael/Black Power, or Panthers rejecting gradualism)",
            keywords: ["malcolm x", "carmichael", "black power", "panthers", "gradualism", "militant"],
          },
          {
            point:
              "Explains how militant pressure helped moderates (fear of wider unrest made white politicians likelier to deal with non-violent reformers like MLK)",
            keywords: ["anxious", "negotiate", "unrest", "moderates", "non-violent", "boil over"],
          },
          {
            point:
              "Balances with white backlash and state repression (riots/militancy aiding Nixon's 1968 'law and order' victory and FBI COINTELPRO targeting)",
            keywords: ["backlash", "nixon", "law and order", "cointelpro", "watts", "detroit"],
          },
          {
            point:
              "Explains Vietnam War's twin blow (draining Great Society anti-poverty funding and MLK's April 1967 anti-war stance breaking his alliance with LBJ)",
            keywords: ["great society", "anti-poverty", "funds", "billions", "april 1967", "alliance"],
          },
          {
            point:
              "Synthesises conflicting effects (sharpened focus on economic justice while fracturing the federal coalition of 1964–65)",
            keywords: ["fractured", "coalition", "cross-currents", "economic", "together", "conflicting"],
          },
        ],
        commonError:
          "Discussing only Black Power OR only the Vietnam War instead of analysing how BOTH reshaped political leverage, funding, and white moderate support between 1965 and 1968.",
      },
      {
        id: "us-civil-rights-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "mlk-legislation-1964-1965",
        marks: 6,
        question:
          "'President Lyndon B. Johnson deserves more credit than grassroots civil rights activists for the landmark federal legislation of 1964–65.' How far do you agree?",
        hints: [
          "Build a detailed case FOR LBJ (former Texan Senate Majority Leader, harnessing post-JFK grief, breaking the 60-working-day Southern filibuster, echoing 'We shall overcome' after Selma despite risking the South).",
          "Build a detailed case FOR grassroots activists (Birmingham's Children's Crusade, 250,000 at Washington, Freedom Summer sacrifices, ~600 marchers on Bloody Sunday).",
          "Link top-down and bottom-up forces ('Make me do it'), cite concrete outcomes (de jure segregation ended; Mississippi jumping 6.7%→59.8%), and reach a balanced verdict.",
        ],
        modelAnswer:
          "There is a strong case for President Lyndon B. Johnson's decisive role: as a former Texan Senate Majority Leader, he harnessed national grief after JFK's assassination and used unmatched Senate bargaining to break a 60-working-day Southern filibuster and sign the Civil Rights Act on 2 July 1964. In 1965, he stood before Congress adopting the movement's own anthem—'We shall overcome'—and drove the Voting Rights Act (with federal registrars and preclearance) into law despite having warned privately in 1964 that Democrats had 'lost the South for a generation'. However, grassroots activists created the unstoppable moral emergencies that made those laws politically possible: SCLC marchers and schoolchildren faced fire hoses in Birmingham, 250,000 demonstrators filled Washington, SNCC workers risked death during Mississippi's Freedom Summer, and John Lewis led ~600 marchers onto Selma's Edmund Pettus Bridge on Bloody Sunday. Without bottom-up disruption forcing evening-news outrage, Southern Dixiecrats in Congress would have buried civil rights reform just as they stalled JFK's bill in 1963—a dynamic often summed up in the phrase 'Make me do it', an anecdote usually told about Franklin D. Roosevelt. Only this alliance dismantled *de jure* Jim Crow signs and lifted Mississippi Black voter registration from 6.7% to 59.8% by 1967. Overall, I only partly agree: LBJ was the indispensable legislative architect who turned demands into enforceable statutes, but grassroots activists deserve at least equal—if not primary—credit for risking their lives to create the crisis that forced Congress to act.",
        markScheme: [
          {
            point:
              "Evidences LBJ's 1964 mastery: former Senate Majority Leader using post-JFK grief and Senate bargaining to break the 60-working-day Southern filibuster",
            keywords: ["majority leader", "filibuster", "60-working-day", "bargaining", "grief", "2 july 1964"],
          },
          {
            point:
              "Evidences LBJ's 1965 commitment: addressing Congress with 'We shall overcome' and passing federal registrars/preclearance despite fearing Democrats 'lost the South'",
            keywords: ["we shall overcome", "preclearance", "registrars", "lost the south", "6 august", "voting rights act"],
          },
          {
            point:
              "Evidences grassroots activists creating the moral crises (Birmingham/Children's Crusade, 250,000 March on Washington, Freedom Summer, Selma Bloody Sunday/John Lewis)",
            keywords: ["birmingham", "250,000", "freedom summer", "bloody sunday", "edmund pettus", "john lewis"],
          },
          {
            point:
              "Analyses interaction between bottom-up disruption and top-down power (JFK's stalled 1963 bill; the 'Make me do it' dynamic)",
            keywords: ["bottom-up", "make me do it", "stalled", "dixiecrats", "outrage", "moral"],
          },
          {
            point:
              "Uses concrete impact evidence of both statutes (ending de jure segregation; Mississippi rising from 6.7% to 59.8%)",
            keywords: ["de jure", "6.7", "59.8", "mississippi", "dismantled", "enforceable"],
          },
          {
            point:
              "Reaches a nuanced, justified overall judgement weighing LBJ as legislative architect against grassroots activists as the essential catalyst",
            keywords: ["partly", "overall", "architect", "catalyst", "equal", "primary"],
          },
        ],
        commonError:
          "Treating 'LBJ vs grassroots' as an all-or-nothing choice instead of explaining how grassroots sacrifice created the national crisis while LBJ's Congressional skill converted it into law.",
      },
    ],
  },
];
