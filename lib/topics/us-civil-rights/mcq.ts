import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "us-civil-rights-m1",
    title: "MCQ Paper 1 — Jim Crow, Courts & Early Direct Action",
    questions: [
      {
        id: "us-civil-rights-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "jim-crow-brown-v-board",
        question: "Which 1896 US Supreme Court ruling legally established the 'separate but equal' doctrine behind Southern Jim Crow laws?",
        options: [
          "Plessy v. Ferguson",
          "Brown v. Board of Education",
          "Browder v. Gayle",
          "Boynton v. Virginia",
        ],
        answerIndex: 0,
        hints: [
          "This 19th-century case involved segregated railway carriages in Louisiana.",
          "It stood as federal precedent for 58 years until 1954.",
        ],
        explanation:
          "In 1896, **Plessy v. Ferguson** upheld segregated facilities under the doctrine of 'separate but equal'. *Brown v. Board* (1954), *Browder v. Gayle* (1956), and *Boynton v. Virginia* (1960) all overturned forms of segregation decades later.",
      },
      {
        id: "us-civil-rights-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "jim-crow-brown-v-board",
        question: "How did Southern states bypass the 15th Amendment to prevent most Black citizens from voting before 1965?",
        options: [
          "By banning all political parties across Southern states",
          "By imposing poll taxes and rigged literacy tests on voters",
          "By passing federal laws restricting voting to city residents",
          "By raising the legal voting age in the South to thirty",
        ],
        answerIndex: 1,
        hints: [
          "The barriers looked 'race-neutral' on paper so states could claim they obeyed the Constitution.",
        ],
        explanation:
          "Southern states used **poll taxes**, unfairly administered **literacy tests**, and intimidation to disenfranchise Black voters without mentioning race explicitly in state statutes. Voting was never limited to thirty-year-olds or city residents.",
      },
      {
        id: "us-civil-rights-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "jim-crow-brown-v-board",
        question: "Who led the NAACP legal team that won the unanimous 1954 ruling in Brown v. Board of Education?",
        options: [
          "Bayard Rustin",
          "Philip Randolph",
          "Thurgood Marshall",
          "James Farmer",
        ],
        answerIndex: 2,
        hints: [
          "He later became the first Black Justice on the US Supreme Court in 1967.",
        ],
        explanation:
          "**Thurgood Marshall** was chief counsel of the NAACP Legal Defense Fund and argued *Brown v. Board* (1954). Bayard Rustin and A. Philip Randolph organised the 1963 March on Washington, while James Farmer led CORE.",
      },
      {
        id: "us-civil-rights-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "Why did school desegregation remain extremely slow across the Deep South during the decade after Brown v. Board (1954)?",
        options: [
          "The NAACP halted all legal cases after winning in Kansas",
          "The Supreme Court later reversed its decision in 1956",
          "Northern parents protested against federal school funding",
          "Brown II set no strict deadline, enabling Massive Resistance",
        ],
        answerIndex: 3,
        hints: [
          "Think about the vague wording used in the 1955 follow-up ruling (*Brown II*).",
          "Southern governors exploited a missing timetable to stall integration.",
        ],
        explanation:
          "In *Brown II* (1955), the Supreme Court ordered integration 'with all deliberate speed' without a binding deadline, allowing Southern states to organise **Massive Resistance** and delay integration for years. The Court never reversed *Brown*.",
      },
      {
        id: "us-civil-rights-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "Why did President Dwight D. Eisenhower send 1,000 federal paratroopers to Little Rock Central High School in September 1957?",
        options: [
          "To enforce federal court authority against Governor Faubus",
          "To pass a sweeping new federal Voting Rights Act immediately",
          "To arrest NAACP lawyers campaigning in Arkansas schools",
          "To rebuild Central High School after an arson attack",
        ],
        answerIndex: 0,
        hints: [
          "Remember what Arkansas Governor Orval Faubus did with the state National Guard.",
          "Eisenhower acted to protect constitutional supremacy and America's Cold War reputation.",
        ],
        explanation:
          "Governor Orval Faubus used Arkansas National Guard troops to defy a federal desegregation order. Eisenhower deployed the **101st Airborne Division** to uphold federal court authority and stop international Cold War embarrassment.",
      },
      {
        id: "us-civil-rights-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "What did Governor Faubus's decision to close all Little Rock public high schools in 1958–59 ('the Lost Year') reveal?",
        options: [
          "Federal troops permanently ended racism across Arkansas",
          "Court orders alone could not easily overcome state defiance",
          "White Southern parents strongly welcomed school integration",
          "The NAACP agreed to keep segregated schools indefinitely",
        ],
        answerIndex: 1,
        hints: [
          "Closing schools kept Black and white students out of class for a full academic year.",
          "Compare legal victory on paper with stubborn local resistance.",
        ],
        explanation:
          "Shutting every public high school in Little Rock showed how far segregationists would go to resist federal orders, proving that **court rulings alone** could not swiftly dismantle Jim Crow without broader federal laws and mass pressure.",
      },
      {
        id: "us-civil-rights-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "montgomery-direct-action",
        question: "How did the Montgomery Bus Boycott (1955–56) apply direct pressure on the city's white leadership?",
        options: [
          "Protesters blocked federal highways linking Alabama cities",
          "Activists organised armed guards around bus depots nightly",
          "Black riders withdrew fares for 381 days, crippling revenue",
          "Boycotters persuaded Congress to ban city bus companies",
        ],
        answerIndex: 2,
        hints: [
          "Black passengers made up roughly three-quarters of Montgomery's bus riders.",
        ],
        explanation:
          "Black citizens made up roughly **75% of bus riders** in Montgomery. Sustaining a disciplined **381-day boycott** through walking and carpools pushed the bus company toward bankruptcy while the NAACP won *Browder v. Gayle* in federal court.",
      },
      {
        id: "us-civil-rights-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "Which statement most accurately explains Rosa Parks's role in starting the 1955 Montgomery Bus Boycott?",
        options: [
          "She was an uninvolved passenger acting with no prior links",
          "She was appointed by President Eisenhower to test state laws",
          "She worked for the bus company to protest low driver wages",
          "She was an experienced NAACP secretary whose arrest rallied allies",
        ],
        answerIndex: 3,
        hints: [
          "Avoid the popular myth that she was simply too tired from work.",
          "Think about her connection to the NAACP and the Women's Political Council.",
        ],
        explanation:
          "**Rosa Parks** was a respected NAACP secretary trained in civil rights strategy. Her arrest gave Jo Ann Robinson's Women's Political Council and the newly formed Montgomery Improvement Association the respected test case they needed.",
      },
      {
        id: "us-civil-rights-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "What officially brought the 381-day Montgomery Bus Boycott to a victorious end in December 1956?",
        options: [
          "The Supreme Court ruling in Browder v. Gayle took effect",
          "The Civil Rights Act outlawed all segregated bus routes",
          "Governor Faubus signed a desegregation bill in Alabama",
          "The Montgomery bus company permanently closed all routes",
        ],
        answerIndex: 0,
        hints: [
          "Economic pressure kept the boycott alive, while a legal challenge worked through federal courts.",
          "Remember the year was 1956—eight years before the 1964 Civil Rights Act.",
        ],
        explanation:
          "In November 1956, the US Supreme Court upheld **Browder v. Gayle**, declaring Alabama's bus segregation unconstitutional; when the ruling took effect on **20 December 1956**, integrated buses rolled again.",
      },
      {
        id: "us-civil-rights-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "montgomery-direct-action",
        question: "Which youth-led civil rights organisation grew directly out of the 1960 Greensboro lunch-counter sit-ins?",
        options: [
          "The National Association for the Advancement of Colored People",
          "The Student Nonviolent Coordinating Committee (SNCC)",
          "The Southern Christian Leadership Conference (SCLC)",
          "The Nation of Islam led by Elijah Muhammad",
        ],
        answerIndex: 1,
        hints: [
          "Veteran organiser Ella Baker helped students form an independent group in April 1960.",
        ],
        explanation:
          "Following the **Greensboro Sit-Ins (Feb 1960)**, Ella Baker convened student activists at Shaw University to launch **SNCC** (Student Nonviolent Coordinating Committee). NAACP (1909) and SCLC (1957) already existed.",
      },
      {
        id: "us-civil-rights-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "Why did the 1960 sit-ins succeed in desegregating Woolworth's and other Southern lunch counters within months?",
        options: [
          "Federal troops guarded every restaurant in North Carolina",
          "Congress immediately outlawed segregated shops in 1960",
          "Occupied seats cut business profits and drew bad publicity",
          "White shopkeepers volunteered to integrate without protests",
        ],
        answerIndex: 2,
        hints: [
          "Think about what happens to a busy lunch counter when disciplined students fill every stool all day.",
          "Combine lost sales with national press attention.",
        ],
        explanation:
          "By politely occupying seats day after day across 55+ cities, sit-in protesters slashed store sales and brought embarrassing national publicity to chains like Woolworth's, persuading owners to desegregate to restore profits.",
      },
      {
        id: "us-civil-rights-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "What was the main strategic goal of the 1961 Freedom Rides organised by CORE and continued by SNCC?",
        options: [
          "To register Black voters across rural Mississippi counties",
          "To campaign against US involvement in the Vietnam War",
          "To build Black-owned bus companies in Northern cities",
          "To force federal enforcement of interstate bus desegregation",
        ],
        answerIndex: 3,
        hints: [
          "Supreme Court rulings already banned segregation on interstate buses, yet Southern terminals ignored them.",
          "CORE wanted to provoke federal authorities into enforcing existing federal law.",
        ],
        explanation:
          "Although *Morgan v. Virginia* (1946) and *Boynton v. Virginia* (1960) banned segregation in interstate transit, Deep South terminals ignored them. The **Freedom Rides (1961)** forced Attorney General Robert Kennedy and the **ICC** to enforce desegregation.",
      },
      {
        id: "us-civil-rights-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "What concrete federal action followed the mob firebombing and beatings of Freedom Riders in Alabama in May 1961?",
        options: [
          "The ICC issued strict rules desegregating interstate terminals",
          "President Kennedy immediately passed the Voting Rights Act",
          "Federal judges banned CORE from travelling across state lines",
          "Southern governors arrested every Klan member in Birmingham",
        ],
        answerIndex: 0,
        hints: [
          "Look at the federal agency that regulated buses and trains crossing state borders.",
          "The new regulations took effect in November 1961.",
        ],
        explanation:
          "After deploying federal marshals to protect riders in Montgomery, Attorney General Robert Kennedy petitioned the **Interstate Commerce Commission (ICC)**, which issued binding rules ending segregated signs in interstate bus terminals from November 1961.",
      },
      {
        id: "us-civil-rights-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "jim-crow-brown-v-board",
        question: "How did the 1955 murder of 14-year-old Emmett Till in Mississippi affect the emerging Civil Rights Movement?",
        options: [
          "It persuaded Mississippi juries to convict Klan leaders quickly",
          "His open-casket photos shocked Americans and galvanised activists",
          "It ended NAACP legal work across Southern courtrooms forever",
          "It led President Eisenhower to abolish Southern poll taxes",
        ],
        answerIndex: 1,
        hints: [
          "Consider what Emmett Till's mother, Mamie Till-Mobley, insisted on at his Chicago funeral.",
          "How did publishing those images in *Jet* magazine affect Black youth and northern audiences?",
        ],
        explanation:
          "Mamie Till-Mobley held an open-casket funeral so the world could see what racism had done; after an all-white jury acquitted his killers, the shock helped energise the generation of activists who led Montgomery and SNCC.",
      },
      {
        id: "us-civil-rights-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "montgomery-direct-action",
        question: "Why did civil rights activists deliberately pair legal challenges with non-violent direct action between 1955 and 1961?",
        options: [
          "Courts banned protesters from ever marching in public streets",
          "Direct action replaced all need for federal Supreme Court cases",
          "Protests enforced court rulings that Southern states ignored",
          "Economic boycotts were illegal unless ordered by state judges",
        ],
        answerIndex: 2,
        hints: [
          "Think about why *Brown* (1954) and *Boynton* (1960) changed very little on their own.",
          "How did Montgomery and the Freedom Rides connect street action with federal courts?",
        ],
        explanation:
          "Court verdicts like *Brown* (1954) and *Boynton* (1960) struck down segregation on paper, but Southern states defied them. **Direct action** created economic and public pressure that forced federal enforcement and local compliance.",
      },
      {
        id: "us-civil-rights-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "jim-crow-brown-v-board",
        question: "Alongside Ku Klux Klan terror, how did White Citizens' Councils help uphold Jim Crow segregation across the US South?",
        options: [
          "By funding federal court appeals against Northern public schools",
          "By lobbying Congress to repeal the 14th Amendment in the 1950s",
          "By organising peaceful counter-marches across Washington, DC",
          "By firing Black workers who tried to register or back integration",
        ],
        answerIndex: 3,
        hints: [
          "Think about pressure aimed at people's livelihoods rather than only physical violence.",
        ],
        explanation:
          "**White Citizens' Councils** used **economic reprisals**—such as firing Black workers or denying loans to families who tried to register to vote or support integration—to defend Jim Crow without wearing Klan hoods. A common trap is assuming resistance only involved physical attacks or national Congressional repeals.",
      },
      {
        id: "us-civil-rights-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "Why did NAACP lawyers decide to challenge the principle of segregation itself in Brown v. Board rather than suing individual Southern school districts for bigger budgets?",
        options: [
          "Federal judges refused to hear any lawsuits about school budgets",
          "Fighting school by school would take centuries and leave inferiority intact",
          "Southern states already spent identical funds on Black and white schools",
          "The NAACP had no lawyers qualified to examine local tax records",
        ],
        answerIndex: 1,
        hints: [
          "Imagine how long it would take to prove unequal funding in thousands of separate Southern school districts.",
          "Think about what attacking 'separate but equal' directly under the 14th Amendment achieved.",
        ],
        explanation:
          "The NAACP realised suing district by district for equal funding would take centuries while leaving racial separation intact; attacking segregation itself as **'inherently unequal'** struck down the legal foundation of *Plessy* nationwide. Students often fall into the trap of assuming budgets were already equal or that courts banned funding cases.",
      },
      {
        id: "us-civil-rights-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "How did widely published photographs of 15-year-old Elizabeth Eckford outside Little Rock Central High School in September 1957 shape the crisis?",
        options: [
          "They horrified Northern Americans and Cold War allies abroad",
          "They persuaded Governor Faubus to welcome all nine pupils immediately",
          "They convinced the Supreme Court to cancel its 1954 school ruling",
          "They led Northern newspapers to call for closing Arkansas high schools",
        ],
        answerIndex: 0,
        hints: [
          "Picture the stark contrast between one calm Black teenager and the screaming white crowd behind her.",
          "Consider how overseas observers reacted when seeing American racial hostility.",
        ],
        explanation:
          "Images of **Elizabeth Eckford** walking calmly past a furious white mob horrified Northern citizens and handed America's Cold War rivals damaging propaganda, intensifying pressure on Eisenhower to act. A common trap is thinking the photos softened Governor Faubus—in reality, he doubled down and closed all Little Rock high schools the following year.",
      },
      {
        id: "us-civil-rights-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "Why was veteran organiser Ella Baker's guidance at Shaw University in April 1960 so influential for the newly formed SNCC?",
        options: [
          "She persuaded students to dissolve their groups and join the FBI",
          "She urged student activists to focus solely on federal Supreme Court cases",
          "She advised students to boycott all future voter-registration work",
          "She encouraged students to stay independent rather than merge under SCLC",
        ],
        answerIndex: 3,
        hints: [
          "Baker believed strongly in grassroots participatory leadership instead of relying on one charismatic minister.",
          "Think about why SNCC developed its own daring tactics after the Greensboro sit-ins.",
        ],
        explanation:
          "**Ella Baker** urged student sit-in leaders to form **SNCC** as an independent, youth-led organisation rather than becoming a junior wing of SCLC, empowering a generation that later drove the Freedom Rides and Freedom Summer. A frequent trap is assuming all direct-action groups simply took orders from Martin Luther King Jr. or worked only through courts.",
      },
      {
        id: "us-civil-rights-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "montgomery-direct-action",
        question: "What event in Anniston, Alabama in May 1961 turned the Freedom Rides into an urgent national crisis for the Kennedy administration?",
        options: [
          "Federal marshals arrested CORE organisers for blocking state railways",
          "Local shop owners voluntarily desegregated every bus station overnight",
          "A white mob firebombed an integrated bus, shocking viewers nationwide",
          "The Supreme Court struck down interstate bus desegregation precedents",
        ],
        answerIndex: 2,
        hints: [
          "Think about the graphic photograph of a burning Greyhound bus on an Alabama roadside.",
          "Violence in Anniston, Birmingham, and Montgomery made it impossible for Washington to stay on the sidelines.",
        ],
        explanation:
          "In **Anniston, Alabama**, a white mob slashed the tyres of a Freedom Riders bus and **firebombed** it, followed by savage beatings in Birmingham and Montgomery—shocking images that forced Attorney General Robert Kennedy to send federal marshals and seek ICC rules. A tempting distractor reverses the federal role by claiming federal marshals arrested CORE instead of protecting riders.",
      },
    ],
  },
  {
    id: "us-civil-rights-m2",
    title: "MCQ Paper 2 — Birmingham, 1964–65 Laws & Black Power",
    questions: [
      {
        id: "us-civil-rights-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "montgomery-direct-action",
        question: "Why did television broadcasts from Birmingham, Alabama in May 1963 prove so damaging to segregationists?",
        options: [
          "They showed police using fire hoses and dogs on peaceful youth",
          "They revealed that Southern shops supported full integration",
          "They proved that Birmingham protesters carried illegal rifles",
          "They featured Governor Wallace endorsing the Civil Rights Bill",
        ],
        answerIndex: 0,
        hints: [
          "Recall Police Commissioner Eugene 'Bull' Connor's reaction to the Children's Crusade.",
        ],
        explanation:
          "Network TV broadcast **Bull Connor** turning high-pressure fire hoses and police dogs on peaceful schoolchildren, horrifying millions of Americans and persuading President Kennedy to propose sweeping civil rights legislation.",
      },
      {
        id: "us-civil-rights-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "In his 'Letter from Birmingham Jail' (April 1963), what key argument did Martin Luther King Jr. make to white clergy who urged him to 'wait'?",
        options: [
          "Courts should stop hearing segregation cases for five years",
          "Justice too long delayed is justice denied, justifying direct action",
          "Activists should abandon non-violence and form armed militias",
          "Protesters should obey every local segregation ordinance strictly",
        ],
        answerIndex: 1,
        hints: [
          "Moderate white ministers criticised MLK's marches as 'unwise and untimely'.",
          "How did MLK distinguish just laws from unjust segregation laws?",
        ],
        explanation:
          "MLK Jr. argued that 'wait' had almost always meant 'never' for Black Americans, and that citizens have a moral duty to peacefully disobey unjust segregation laws while openly accepting the legal penalty.",
      },
      {
        id: "us-civil-rights-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mlk-legislation-1964-1965",
        question: "What was the official full title and purpose of the 28 August 1963 rally where MLK Jr. delivered 'I Have a Dream'?",
        options: [
          "The National March Against Northern Housing Taxes",
          "The Southern Freedom Rally for Immediate Statehood",
          "The March on Washington for Jobs and Freedom",
          "The Selma Memorial March for Rural Land Reform",
        ],
        answerIndex: 2,
        hints: [
          "A. Philip Randolph and Bayard Rustin tied civil rights to economic opportunity as well as legal equality.",
        ],
        explanation:
          "About 250,000 people attended the **March on Washington for Jobs and Freedom** (28 August 1963), linking demands for federal civil rights legislation with fair employment and decent wages.",
      },
      {
        id: "us-civil-rights-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Which major change did President Lyndon B. Johnson secure by signing the Civil Rights Act of 2 July 1964?",
        options: [
          "It abolished all state literacy tests across rural Southern counties",
          "It created free federal breakfast clinics in Northern city schools",
          "It replaced all state governors in the Deep South with judges",
          "It outlawed segregation in public places and job discrimination",
        ],
        answerIndex: 3,
        hints: [
          "Remember the distinction between 1964 (public spaces & employment) and 1965 (ballot access).",
          "Think of 'Whites Only' signs in restaurants, hotels, and theatres.",
        ],
        explanation:
          "The **Civil Rights Act (1964)** outlawed legal segregation in public accommodations (hotels, restaurants, theatres), banned employment discrimination, and empowered federal enforcement of school desegregation. Literacy tests were abolished later in 1965.",
      },
      {
        id: "us-civil-rights-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Why did civil rights activists launch the Selma-to-Montgomery marches in March 1965 despite the 1964 Civil Rights Act?",
        options: [
          "Southern registrars still used literacy tests to block Black voters",
          "The 1964 Act applied only to Northern cities outside Alabama",
          "Supreme Court judges had cancelled the 1964 Act in early 1965",
          "Activists wanted to repeal federal desegregation of lunch counters",
        ],
        answerIndex: 0,
        hints: [
          "Check what percentage of Black adults were registered to vote in Dallas County (Selma) in early 1965.",
          "Which key democratic power had the 1964 statute failed to fully protect?",
        ],
        explanation:
          "The 1964 Act ended public segregation but left Southern **literacy tests** and local registrar obstruction intact; fewer than 2% of Black adults in Selma were registered, prompting the 1965 voting-rights campaign.",
      },
      {
        id: "us-civil-rights-m2-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mlk-legislation-1964-1965",
        question: "What happened on 'Bloody Sunday' (7 March 1965) during the first Selma-to-Montgomery march?",
        options: [
          "President Johnson signed the Voting Rights Act in Montgomery",
          "Alabama state troopers beat peaceful marchers on Edmund Pettus Bridge",
          "Federal marshals escorted 25,000 demonstrators to the state capitol",
          "SNCC students staged a silent lunch-counter boycott in Selma",
        ],
        answerIndex: 1,
        hints: [
          "John Lewis was among roughly 600 marchers attacked in front of television cameras.",
        ],
        explanation:
          "On **7 March 1965**, Alabama state troopers attacked ~600 peaceful voting-rights marchers with clubs and tear gas on the **Edmund Pettus Bridge**. Televised nationwide, the brutality accelerated the **Voting Rights Act (1965)**.",
      },
      {
        id: "us-civil-rights-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Which statistic best demonstrates the immediate impact of the Voting Rights Act of August 1965?",
        options: [
          "Black home ownership doubled across Chicago within six months",
          "Every Southern state elected a Black governor by November 1966",
          "Mississippi Black voter registration rose from ~7% to ~60% by 1967",
          "Unemployment in Watts fell to zero within one year of the law",
        ],
        answerIndex: 2,
        hints: [
          "Focus on what the Voting Rights Act specifically changed—electoral registration in the Deep South.",
          "Remember the dramatic leap in Mississippi between 1964 and 1967.",
        ],
        explanation:
          "By outlawing literacy tests and sending federal registrars, the **Voting Rights Act (1965)** raised Black voter registration in Mississippi from roughly **6.7% (1964) to 59.8% (1967)** and registered over 250,000 new Black voters by late 1965.",
      },
      {
        id: "us-civil-rights-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "Why did devastating urban riots erupt in Watts (Los Angeles, 1965) and Detroit (1967) even after the 1964 and 1965 Acts?",
        options: [
          "California and Michigan reintroduced Southern Jim Crow signs",
          "Northern Black residents opposed the end of Southern poll taxes",
          "The Supreme Court banned Black citizens from owning businesses",
          "Federal laws did not fix urban poverty, slums, or police brutality",
        ],
        answerIndex: 3,
        hints: [
          "Think about the difference between legal (*de jure*) segregation in the South and lived (*de facto*) inequality in Northern/Western cities.",
          "What triggered the Watts riot just five days after the Voting Rights Act?",
        ],
        explanation:
          "The 1964–65 laws dismantled legal Jim Crow in the South, but left **de facto** problems in Northern and Western ghettos untouched: chronic unemployment, poor housing, underfunded schools, and harsh policing.",
      },
      {
        id: "us-civil-rights-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "How did Malcolm X's early message with the Nation of Islam differ most sharply from Martin Luther King Jr.'s strategy?",
        options: [
          "He rejected integration and urged Black separatism and armed self-defence",
          "He campaigned exclusively for federal court lawsuits in Kansas",
          "He urged Black Americans to vote faithfully for Southern governors",
          "He promoted interracial lunch-counter sit-ins across small towns",
        ],
        answerIndex: 0,
        hints: [
          "Contrast MLK's Christian non-violence and integration with Malcolm X's view of Black pride and self-protection.",
          "Recall his insistence on the right to defend oneself against racist violence.",
        ],
        explanation:
          "As Nation of Islam spokesperson, **Malcolm X** argued that strict non-violence left Black people defenceless and urged pride, economic self-reliance, and self-defence (later summed up in his 1964 phrase **'by any means necessary'**) rather than integration.",
      },
      {
        id: "us-civil-rights-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "How did Malcolm X's political outlook change after his 1964 pilgrimage (Hajj) to Mecca?",
        options: [
          "He stopped criticising racial injustice in Northern US cities",
          "He rejected racial hatred and welcomed multiracial solidarity",
          "He joined Southern segregationists to oppose federal voting laws",
          "He abandoned all concern for Black pride and African heritage",
        ],
        answerIndex: 1,
        hints: [
          "Think about what Malcolm X witnessed in Mecca when Muslims of every race worshipped together.",
          "Notice that he founded the Organization of Afro-American Unity after breaking with Elijah Muhammad.",
        ],
        explanation:
          "Witnessing multiracial brotherhood on the **Hajj (April 1964)** — weeks after breaking with the Nation of Islam — convinced Malcolm X to reject blanket hatred of white people and seek broader coalitions against racism before his 1965 assassination.",
      },
      {
        id: "us-civil-rights-m2-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "malcolm-x-black-power",
        question: "Who popularised the slogan 'Black Power' during the June 1966 Meredith March Against Fear in Mississippi?",
        options: [
          "Thurgood Marshall",
          "Lyndon B. Johnson",
          "Stokely Carmichael",
          "Bayard Rustin",
        ],
        answerIndex: 2,
        hints: [
          "He was the newly elected chairman of SNCC in 1966 and later took the name Kwame Ture.",
        ],
        explanation:
          "SNCC chairman **Stokely Carmichael** popularised **'Black Power'** in June 1966, calling for independent Black political control, economic self-reliance, and cultural dignity.",
      },
      {
        id: "us-civil-rights-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "Which pairing accurately reflects the dual programme of the Black Panther Party founded in Oakland in 1966?",
        options: [
          "Federal Senate lobbying paired with Southern bus boycotts",
          "Silent church vigils paired with Supreme Court school lawsuits",
          "Strict pacifist marches paired with overseas trade embargoes",
          "Armed community police patrols paired with Free Breakfast clinics",
        ],
        answerIndex: 3,
        hints: [
          "Remember Huey Newton and Bobby Seale's Ten-Point Program.",
          "They combined visible self-defence with practical 'Survival Programs' for poor families.",
        ],
        explanation:
          "Founded by Huey P. Newton and Bobby Seale, the **Black Panthers** combined legal open-carry patrols monitoring police brutality with community **'Survival Programs'** such as Free Breakfast for Children and free health clinics.",
      },
      {
        id: "us-civil-rights-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "What was the main purpose of the FBI's secret COINTELPRO operations against Black Power groups in the late 1960s?",
        options: [
          "To infiltrate, divide, and disrupt militant Black organisations",
          "To fund Free Breakfast kitchens in Oakland public schools",
          "To protect SNCC voter registrars from Southern police raids",
          "To negotiate treaties between the Black Panthers and Congress",
        ],
        answerIndex: 0,
        hints: [
          "FBI Director J. Edgar Hoover viewed the Black Panthers as a major internal threat.",
          "Think about covert surveillance, informants, and efforts to provoke internal splits.",
        ],
        explanation:
          "Under J. Edgar Hoover, **COINTELPRO** used wiretaps, infiltrators, forged letters, and coordinated police raids to fracture and destroy the Black Panther Party and undermine civil rights leaders.",
      },
      {
        id: "us-civil-rights-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "Why did Dr. Martin Luther King Jr. launch the Poor People's Campaign shortly before his assassination in April 1968?",
        options: [
          "He believed the 1964 Civil Rights Act had been repealed by Congress",
          "He recognised that legal rights alone could not end deep poverty",
          "He wanted to replace the NAACP with a single rural farming union",
          "He decided to abandon voting-rights activism in Northern cities",
        ],
        answerIndex: 1,
        hints: [
          "Connect MLK's post-1965 work in Chicago and Memphis with economic inequality.",
          "Ask what good an integrated restaurant is if a family cannot afford a meal.",
        ],
        explanation:
          "By 1967–68, MLK Jr. recognised that abolishing legal segregation was only half the battle: economic justice, decent wages, and housing reform were essential to lift Black and poor Americans out of poverty.",
      },
      {
        id: "us-civil-rights-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "What did the 1968 Fair Housing Act (Civil Rights Act of 1968) ban, and what major challenge still remained?",
        options: [
          "It banned poll taxes, though Southern railways stayed segregated",
          "It banned school uniforms, though private colleges stayed closed",
          "It banned housing discrimination, though wealth gaps stayed wide",
          "It banned urban police forces, though federal courts stayed shut",
        ],
        answerIndex: 2,
        hints: [
          "Passed days after MLK's assassination in April 1968, this law targeted selling and renting homes.",
          "Compare outlawing discrimination on paper with reversing decades of unequal wealth and redlining.",
        ],
        explanation:
          "The **Fair Housing Act (April 1968)** prohibited racial discrimination in the sale or rental of housing, yet decades of unequal wealth, redlining, and residential segregation left deep *de facto* divides across American cities.",
      },
      {
        id: "us-civil-rights-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mlk-legislation-1964-1965",
        question: "Which two veteran civil rights organisers masterminded the logistics and peaceful marshalling of roughly 250,000 demonstrators at the 1963 March on Washington?",
        options: [
          "Huey P. Newton and Bobby Seale",
          "Orval Faubus and Eugene Connor",
          "Thurgood Marshall and Earl Warren",
          "A. Philip Randolph and Bayard Rustin",
        ],
        answerIndex: 3,
        hints: [
          "Think beyond Martin Luther King Jr.'s speech to the two seasoned labour and Gandhian strategists behind the rally.",
        ],
        explanation:
          "Veteran labour leader **A. Philip Randolph** and non-violent strategist **Bayard Rustin** organised the massive logistics of the **28 August 1963 March on Washington**. A classic student trap is confusing them with NAACP/Supreme Court figures (Thurgood Marshall and Earl Warren) or later Oakland activists (Huey P. Newton and Bobby Seale).",
      },
      {
        id: "us-civil-rights-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Beyond desegregating hotels and restaurants, what landmark workplace protection did Title VII of the 1964 Civil Rights Act introduce?",
        options: [
          "It guaranteed every adult a salaried federal government post",
          "It abolished all state literacy tests for factory union voters",
          "It banned job discrimination by race, colour, religion, sex, or origin",
          "It ordered private firms to pay equal bonuses across all industries",
        ],
        answerIndex: 2,
        hints: [
          "Remember which federal agency—the EEOC—was created to enforce this part of the 1964 statute.",
          "Notice that the clause protected more than race alone.",
        ],
        explanation:
          "**Title VII of the 1964 Civil Rights Act** banned **employment discrimination** based on race, colour, religion, sex, or national origin and created the EEOC to enforce it. Students often fall into the trap of confusing the 1964 Act with voting literacy tests (abolished in 1965) or assuming it guaranteed federal jobs.",
      },
      {
        id: "us-civil-rights-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "What did the 'preclearance' provision of the 1965 Voting Rights Act require covered Southern states to do?",
        options: [
          "Seek federal approval before changing local electoral or voting rules",
          "Submit every state school textbook to the Supreme Court for review",
          "Obtain permission from Northern governors before holding town meetings",
          "Allow federal marshals to select candidates for Southern city elections",
        ],
        answerIndex: 0,
        hints: [
          "Southern states had invented new tricks whenever an older voting barrier was struck down.",
          "Focus on the prefix 'pre-'—getting approval *before* introducing a new voting law.",
        ],
        explanation:
          "Under **preclearance**, states with records of voter discrimination had to win **federal approval** before altering voting laws, stopping registrars from replacing banned literacy tests with new barriers. A tempting distractor confuses electoral oversight with federal marshals choosing candidates or reviewing school textbooks.",
      },
      {
        id: "us-civil-rights-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "Why did Malcolm X dismiss the 1963 March on Washington as the 'Farce on Washington' during his Nation of Islam years?",
        options: [
          "He opposed all protests demanding better wages for Black families",
          "He argued white sponsors had watered down Black anger into a tame rally",
          "He believed Congress had already passed full voting rights in 1962",
          "He claimed Martin Luther King Jr. refused to speak at the Lincoln Memorial",
        ],
        answerIndex: 1,
        hints: [
          "Think about Malcolm X's Nation of Islam critique of working alongside white liberals and the federal government.",
          "Did he think a tightly choreographed march in Washington was militant enough?",
        ],
        explanation:
          "During his Nation of Islam phase, **Malcolm X** scorned the 1963 rally as the **'Farce on Washington'** because he believed white liberal backers and Washington officials had co-opted grassroots militancy into a safe, polite spectacle. A common student trap is thinking Malcolm X opposed higher wages or claimed voting rights were already won.",
      },
      {
        id: "us-civil-rights-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "Which organisation did Malcolm X found in 1964 after leaving the Nation of Islam and completing his Hajj pilgrimage to Mecca?",
        options: [
          "The Southern Christian Leadership Conference (SCLC)",
          "The Congress of Racial Equality (CORE)",
          "The Black Panther Party for Self-Defense",
          "The Organisation of Afro-American Unity (OAAU)",
        ],
        answerIndex: 3,
        hints: [
          "He modelled this new group on pan-African solidarity to connect US racism to international human rights.",
          "Remember that the Black Panther Party was founded in October 1966—after Malcolm X's death.",
        ],
        explanation:
          "After leaving the Nation of Islam and making the Hajj in 1964, Malcolm X founded the **Organisation of Afro-American Unity (OAAU)** to champion Black human rights and welcome broader anti-racist alliances. A very common exam trap is attributing the **Black Panther Party** directly to Malcolm X—Newton and Seale founded it in October 1966, over a year after his assassination.",
      },
    ],
  },
  {
    id: "us-civil-rights-m3",
    title: "MCQ Paper 3 — Causation, Sources & Historical Judgements",
    questions: [
      {
        id: "us-civil-rights-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "Why did SCLC's 1963 Birmingham campaign succeed where its 1961–62 Albany, Georgia campaign had largely stalled?",
        options: [
          "Birmingham's safety commissioner used televised brutality",
          "Albany already had fully integrated schools before protesters came",
          "President Eisenhower sent paratroopers to occupy Birmingham shops",
          "Birmingham protesters abandoned boycotts to run in state elections",
        ],
        answerIndex: 0,
        hints: [
          "Compare Albany Police Chief Laurie Pritchett's calm mass arrests with Bull Connor's response in Birmingham.",
          "Which key ingredient turned Northern public opinion overnight?",
        ],
        explanation:
          "In Albany, Police Chief Laurie Pritchett made quiet arrests that gave TV cameras little drama. In **Birmingham**, **Bull Connor's** fire hoses and attack dogs provoked nationwide television outrage that forced JFK to act.",
      },
      {
        id: "us-civil-rights-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "A historian reads a 1957 speech by Arkansas Governor Orval Faubus claiming integration would cause 'chaos' and blaming 'outside agitators'. Why is this source STILL useful to a historian?",
        options: [
          "It proves that Black students secretly caused violence in schools",
          "It reveals the political arguments used to justify segregation",
          "It offers an objective statistical record of Arkansas school budgets",
          "It demonstrates that President Eisenhower opposed Brown v. Board",
        ],
        answerIndex: 1,
        hints: [
          "In Year 9 History, never reject a biased source as 'useless'—ask: useful *for what*?",
          "Consider what a segregationist governor's rhetoric reveals about Massive Resistance.",
        ],
        explanation:
          "Even though Faubus's speech is biased propaganda, it is highly useful for showing **how segregationist politicians framed resistance**—claiming to defend 'law and order' against 'outsiders' to rally white Southern voters.",
      },
      {
        id: "us-civil-rights-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "How did the Cold War rivalry with the Soviet Union indirectly help the US Civil Rights Movement between 1954 and 1965?",
        options: [
          "Soviet armies funded SNCC voter drives throughout Mississippi",
          "US presidents ignored Southern racism to focus solely on Europe",
          "Global coverage of US racism damaged America's democratic image",
          "The United Nations replaced Jim Crow courts with global tribunals",
        ],
        answerIndex: 2,
        hints: [
          "Think about how Moscow used photos of Little Rock (1957) and Birmingham (1963) in newly independent Asian and African nations.",
          "Why did American presidents worry about appearing hypocritical abroad?",
        ],
        explanation:
          "As the US competed with the USSR for allies in newly independent African and Asian nations, televised images of Little Rock, Birmingham, and Selma embarrassed Washington—pushing Eisenhower, JFK, and LBJ toward federal action.",
      },
      {
        id: "us-civil-rights-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Which sequence lists four major Civil Rights milestones in the exact chronological order in which they happened?",
        options: [
          "Montgomery Boycott → Brown v. Board → Selma March → Sit-Ins",
          "Little Rock Nine → Greensboro Sit-Ins → Brown v. Board → Selma",
          "Civil Rights Act → Birmingham March → Freedom Rides → Brown",
          "Brown v. Board → Montgomery Boycott → Greensboro Sit-Ins → Selma",
        ],
        answerIndex: 3,
        hints: [
          "Check the dates: 1954, 1955–56, 1960, and 1965.",
          "Remember the legal breakthrough in education came first.",
        ],
        explanation:
          "The accurate chronological sequence is **Brown v. Board (1954)** → **Montgomery Bus Boycott (1955–56)** → **Greensboro Sit-Ins (1960)** → **Selma Marches (1965)**.",
      },
      {
        id: "us-civil-rights-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mlk-legislation-1964-1965",
        question: "Why do many historians reject a pure 'Great Man' explanation crediting Martin Luther King Jr. alone for civil rights legislation?",
        options: [
          "Grassroots women, students, and local groups drove key campaigns",
          "Martin Luther King Jr. played no significant part in Birmingham",
          "Federal laws were passed purely due to Supreme Court petitions",
          "Southern governors voluntarily ended Jim Crow before 1963",
        ],
        answerIndex: 0,
        hints: [
          "Think of Jo Ann Robinson, Ella Baker, the Greensboro Four, Freedom Riders, and Selma's local organisers.",
          "A balanced explanation keeps MLK's vital role while crediting wider grassroots organisation.",
        ],
        explanation:
          "While MLK Jr. was an extraordinary speaker and strategist, the movement depended on **grassroots organisers**—including Black women's networks (WPC), SNCC students, CORE riders, NAACP lawyers, and thousands of ordinary marchers.",
      },
      {
        id: "us-civil-rights-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "What do historians mean by the 'radical flank effect' when comparing Malcolm X and Black Power with MLK Jr.?",
        options: [
          "Militant protests permanently stopped Congress passing any laws",
          "Militant voices made white leaders likelier to deal with moderates",
          "Black Power groups merged directly into President Johnson's cabinet",
          "Non-violent marchers copied armed patrols during the 1963 March",
        ],
        answerIndex: 1,
        hints: [
          "Ask yourself: if white politicians feared growing militant anger in cities, how did that change their view of MLK's peaceful demands?",
          "Contrast negotiating with non-violent reformers versus facing wider unrest.",
        ],
        explanation:
          "The **radical flank effect** argues that assertive voices like Malcolm X and Black Power warned white politicians that ignoring peaceful reformers risked far deeper unrest—making compromise with moderates like MLK look more urgent.",
      },
      {
        id: "us-civil-rights-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "What crucial feature did the 1955–56 Montgomery Bus Boycott and the 1960 Greensboro Sit-Ins have in common?",
        options: [
          "Both were planned inside the White House by federal cabinet teams",
          "Both relied on armed volunteers patrolling city streets at night",
          "Both hit white-owned businesses financially to force negotiation",
          "Both aimed solely at repealing poll taxes in federal elections",
        ],
        answerIndex: 2,
        hints: [
          "Look at the economic pressure applied to Montgomery City Lines and Woolworth's department stores.",
          "Why did business owners push city leaders to compromise?",
        ],
        explanation:
          "Both campaigns used **economic leverage**—starving Montgomery's bus company of 75% of its fares and slashing Woolworth's lunch-counter revenue—to make maintaining segregation financially costly.",
      },
      {
        id: "us-civil-rights-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Why was President Lyndon B. Johnson able to pass the 1964 Civil Rights Act after President Kennedy's bill had stalled in Congress?",
        options: [
          "Johnson cancelled all Southern Senate seats during the 1964 vote",
          "Southern senators unanimously backed immediate school integration",
          "The Supreme Court bypassed Congress and signed the bill directly",
          "Johnson combined post-assassination sympathy with Senate mastery",
        ],
        answerIndex: 3,
        hints: [
          "Remember LBJ's long prior career as Senate Majority Leader from Texas.",
          "How did he frame the bill after JFK's murder in November 1963?",
        ],
        explanation:
          "As a former Senate Majority Leader, **LBJ** framed the bill as a memorial to JFK and used unmatched legislative bargaining to assemble the bipartisan two-thirds vote needed to break a 60-working-day Southern filibuster.",
      },
      {
        id: "us-civil-rights-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "Why is the 1968 Kerner Commission report especially strong evidence that Civil Rights progress remained incomplete?",
        options: [
          "It was a presidential inquiry admitting stark racial inequality",
          "It was a Black Panther pamphlet calling for immediate revolution",
          "It was a segregationist brochure defending Southern poll taxes",
          "It was a foreign newspaper article written without US statistics",
        ],
        answerIndex: 0,
        hints: [
          "Apply NOP (Origin & Purpose): who appointed the Kerner Commission in 1967?",
          "Why does an official government admission carry strong historical weight?",
        ],
        explanation:
          "Appointed by President Johnson himself, the **Kerner Commission (1968)** carried official authority when it concluded white racism and urban poverty were splitting America into 'two societies, one black, one white—separate and unequal.'",
      },
      {
        id: "us-civil-rights-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "How did Freedom Summer (1964) in Mississippi expose the extreme danger faced by grassroots voting-rights activists?",
        options: [
          "Mississippi closed every university campus throughout the summer",
          "Three civil rights workers were murdered by the KKK in Neshoba County",
          "Federal marshals arrested SNCC volunteers for holding peaceful rallies",
          "Black churches refused to host any voter-registration workshops",
        ],
        answerIndex: 1,
        hints: [
          "Recall the names James Chaney, Andrew Goodman, and Michael Schwerner.",
          "Their disappearance sparked a massive FBI search and national shock.",
        ],
        explanation:
          "During **Freedom Summer (1964)**, KKK members (assisted by local police) murdered activists **James Chaney, Andrew Goodman, and Michael Schwerner**, showing why federal protection was vital for Black voters.",
      },
      {
        id: "us-civil-rights-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "Which detail best explains how Mahatma Gandhi's Indian independence struggle influenced the US Civil Rights Movement?",
        options: [
          "US activists adopted armed guerrilla raids across rural states",
          "US courts borrowed British parliamentary statutes on school fees",
          "Leaders like MLK adapted non-violent civil disobedience tactics",
          "American boycotters focused solely on making home-spun textiles",
        ],
        answerIndex: 2,
        hints: [
          "Connect Gandhi's *satyagraha* (Salt March & boycotts) with Bayard Rustin and MLK Jr.",
          "Think about exposing moral hypocrisy through disciplined peaceful protest.",
        ],
        explanation:
          "Advised by **Bayard Rustin** and inspired by Gandhi's *satyagraha* (even visiting India in 1959), **MLK Jr.** adapted boycotts, marches, and disciplined non-violent civil disobedience to expose Jim Crow's moral hypocrisy.",
      },
      {
        id: "us-civil-rights-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "Which historical judgement best balances the achievements and limits of the US Civil Rights Movement by 1968?",
        options: [
          "It achieved total economic equality while leaving Jim Crow intact",
          "It failed completely in both Southern law and Northern politics",
          "It solved Northern urban poverty before tackling Southern voting",
          "It dismantled legal segregation yet left deep economic divides",
        ],
        answerIndex: 3,
        hints: [
          "Separate *de jure* legal/political gains (1964, 1965, 1968) from *de facto* economic and housing realities.",
          "Avoid extreme 'total success' or 'total failure' claims.",
        ],
        explanation:
          "By 1968, the movement had scored monumental **legal and political** victories (ending *de jure* Jim Crow and securing Southern ballot access), yet **economic and housing** gaps (*de facto* inequality) remained deeply entrenched.",
      },
      {
        id: "us-civil-rights-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "jim-crow-brown-v-board",
        question: "Why did NAACP lawyers cite psychologists Kenneth and Mamie Clark's 'doll tests' during Brown v. Board of Education (1954)?",
        options: [
          "To prove segregation damaged Black children's sense of self-worth",
          "To prove segregated schools cost Southern states too much tax",
          "To argue that bus routes in Topeka were geographically too long",
          "To demonstrate that white parents preferred separate classrooms",
        ],
        answerIndex: 0,
        hints: [
          "Remember Chief Justice Warren's ruling that separate schools are *inherently* unequal.",
          "Even if buildings had identical budgets, what harm did forced separation cause children?",
        ],
        explanation:
          "The Clarks' doll experiments showed that legally enforced segregation implanted a sense of inferiority in Black children—helping convince the Supreme Court that separate schools could **never** be truly equal.",
      },
      {
        id: "us-civil-rights-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "What was the symbolic significance of Tommie Smith and John Carlos raising gloved fists at the 1968 Mexico City Olympics?",
        options: [
          "It celebrated the immediate end of poverty across US inner cities",
          "It broadcast Black Power and human-rights demands to global TV",
          "It protested against President Eisenhower's Little Rock decision",
          "It announced the merger of SNCC and the US Olympic Committee",
        ],
        answerIndex: 1,
        hints: [
          "Think about how many millions of viewers worldwide watched the Olympic medal ceremony.",
          "They stood barefoot in black socks to represent Black poverty while raising fists for pride and human rights.",
        ],
        explanation:
          "By raising black-gloved fists during the US national anthem on a global Olympic broadcast, Smith and Carlos projected **Black Power** pride and ongoing American racial injustice to hundreds of millions worldwide.",
      },
      {
        id: "us-civil-rights-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mlk-legislation-1964-1965",
        question: "Why did voting rights prove more transformative in the long run than desegregating lunch counters alone?",
        options: [
          "Lunch counters immediately reopened as whites-only clubs in 1966",
          "Voting immediately doubled every Black worker's hourly pay rate",
          "Ballots enabled Black citizens to elect officials and reshape power",
          "The Voting Rights Act banned all federal income taxes in Alabama",
        ],
        answerIndex: 2,
        hints: [
          "Think about who appointed Southern sheriffs, school boards, and local judges.",
          "Once Black citizens voted in large numbers, how did politicians have to treat them?",
        ],
        explanation:
          "Desegregating lunch counters ended daily indignities, but **the ballot** redistributed political power—allowing Black citizens to vote out segregationist sheriffs and elect thousands of Black local, state, and federal officials.",
      },
      {
        id: "us-civil-rights-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "Why does the US Supreme Court's lack of its own army or police force explain the pattern of Civil Rights struggles between 1954 and 1961?",
        options: [
          "It meant Supreme Court rulings applied only to federal highways",
          "It allowed state governors to rewrite the US Constitution directly",
          "It stopped NAACP lawyers from appealing cases above county courts",
          "It meant court wins acted as levers needing presidents to enforce them",
        ],
        answerIndex: 3,
        hints: [
          "Think about the American federal system: judges declare laws unconstitutional, while another branch commands troops and marshals.",
          "Connect *Brown v. Board* (1954) with Eisenhower at Little Rock (1957) and RFK during the Freedom Rides (1961).",
        ],
        explanation:
          "Because the Supreme Court has **no army or police force**, landmark verdicts like *Brown* (1954) and *Boynton* (1960) worked as **constitutional levers**—putting segregationist governors on the wrong side of federal law so protests could compel presidents to enforce them. A common trap is thinking Supreme Court rulings had no constitutional reach or allowed governors to amend the Constitution.",
      },
      {
        id: "us-civil-rights-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "Why did white downtown shopkeepers and bus operators often press Southern city councils to compromise sooner than segregationist state governors did?",
        options: [
          "Boycotts and sit-ins cut business profits directly, while governors won votes by resisting",
          "State governors had no legal power over city police or state National Guard units",
          "Southern shopkeepers had already supported NAACP lawsuits since Plessy v. Ferguson",
          "Federal marshals paid cash subsidies to every Southern store that stayed segregated",
        ],
        answerIndex: 0,
        hints: [
          "Compare what Montgomery City Lines and Woolworth's stood to lose against what politicians like Orval Faubus gained from white voters.",
          "Think about the difference between commercial financial pressure and segregationist electoral politics.",
        ],
        explanation:
          "Sustained boycotts (75% of Montgomery bus riders) and sit-ins (55+ cities against Woolworth's) directly threatened **business revenue and commercial reputations**, pushing owners toward compromise—whereas segregationist governors won white votes by staging public defiance. A common trap assumes Southern business owners voluntarily backed integration from the start.",
      },
      {
        id: "us-civil-rights-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Looking at 1964–67 Black voter registration figures (Mississippi 6.7%→59.8%, Alabama 19.3%→51.6%, Georgia 27.4%→52.6%), what pattern best explains the impact of the 1965 Voting Rights Act?",
        options: [
          "Voter registration fell wherever federal registrars supervised counties",
          "Only border states outside the Deep South experienced meaningful change",
          "Registration rates rose equally across every state by exactly 20%",
          "The sharpest jump hit the most disenfranchised Deep South state",
        ],
        answerIndex: 3,
        hints: [
          "Compare the percentage-point gains: Mississippi rose by 53.1 points, Alabama by 32.3, and Georgia by 25.2.",
          "Ask which state had the toughest local barriers before federal registrars arrived.",
        ],
        explanation:
          "Mississippi—the Deep South state with the harshest local suppression (just **6.7%** in 1964)—recorded the largest surge (**+53.1 percentage points** to **59.8%** by 1967), proving federal registrars and banning literacy tests broke entrenched local barriers. A common student trap is misreading percentage tables as uniform gains or assuming only border states changed.",
      },
      {
        id: "us-civil-rights-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mlk-legislation-1964-1965",
        question: "Why did President Lyndon B. Johnson privately warn after signing the 1964 Civil Rights Act that the Democratic Party had 'lost the South for a generation'?",
        options: [
          "He expected Southern states to abolish all congressional elections",
          "He feared Black Southern voters would boycott presidential ballots",
          "He foresaw white Southern voters deserting Democrats in backlash",
          "He believed the Supreme Court would dissolve the Democratic Party",
        ],
        answerIndex: 2,
        hints: [
          "Remember that white Southern segregationists had historically formed a loyal Democratic voting bloc.",
          "Connect LBJ's prediction with the 'Southern Strategy' and Richard Nixon's 1968 victory.",
        ],
        explanation:
          "By aligning the Democratic Party firmly with federal civil rights and voting enforcement, **LBJ** knew white segregationist voters across the South would defect in a **white backlash**—fueling conservative 'Southern Strategy' politics by 1968. Students often misread the quote as claiming Black voters boycotted elections rather than white Southern voters switching allegiance.",
      },
      {
        id: "us-civil-rights-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "How did the phrasing of the 1968 Kerner Commission's warning directly echo and invert the 1896 Plessy v. Ferguson ruling?",
        options: [
          "It endorsed segregated urban housing as constitutionally justified",
          "It reversed 'separate but equal' into 'separate and unequal' realities",
          "It declared that poll taxes had successfully replaced literacy tests",
          "It argued Northern cities needed federal marshals for interstate buses",
        ],
        answerIndex: 1,
        hints: [
          "Compare *Plessy*'s famous three-word doctrine with the Kerner Report's conclusion about 'two societies'.",
          "Think about the difference between Jim Crow's legal fiction and 1968 urban reality.",
        ],
        explanation:
          "Where *Plessy v. Ferguson* (1896) had defended Jim Crow with the phrase **'separate but equal'**, the 1968 **Kerner Commission** warned America was splitting into two societies—**'separate and unequal'**—exposing how *de facto* poverty and housing divides survived the end of legal segregation. A common trap is misinterpreting the report as endorsing segregation rather than condemning it.",
      },
    ],
  },
  {
    id: "us-civil-rights-m4",
    title: "MCQ Paper 4 — Grassroots Organisers, Legal Tactics & Federal Limits",
    questions: [
      {
        id: "us-civil-rights-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "jim-crow-brown-v-board",
        question: "In which decade did Reconstruction collapse across the US South, paving the way for Southern states to pass widespread Jim Crow segregation laws?",
        options: [
          "The early 1840s",
          "The mid-1910s",
          "The late 1870s",
          "The late 1930s",
        ],
        answerIndex: 2,
        hints: [
          "Slavery ended in 1865, and federal protection of Southern Black rights collapsed roughly a decade afterward.",
        ],
        explanation:
          "After **Reconstruction collapsed in the late 1870s**, white Southern state governments enacted **Jim Crow laws** segregating public life—later blessed constitutionally by *Plessy v. Ferguson* in 1896. A frequent trap is confusing Reconstruction's collapse with the 1840s (before emancipation) or the 1930s Great Depression.",
      },
      {
        id: "us-civil-rights-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "jim-crow-brown-v-board",
        question: "Which constitutional amendment—guaranteeing Black men the right to vote—did Southern states bypass with poll taxes, literacy tests, and grandfather clauses?",
        options: [
          "The 15th Amendment",
          "The 19th Amendment",
          "The 1st Amendment",
          "The 22nd Amendment",
        ],
        answerIndex: 0,
        hints: [
          "Think of the Reconstruction-era voting amendment ratified after the 14th Amendment's equal protection clause.",
        ],
        explanation:
          "Southern states systematically evaded the **15th Amendment** (which guaranteed Black men the vote) using race-neutral-looking obstacles such as poll taxes and rigged literacy tests. Students often confuse the 15th Amendment with the 19th Amendment (women's suffrage) or the 1st Amendment (free speech).",
      },
      {
        id: "us-civil-rights-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "How did 'grandfather clauses' help Southern states block Black voting while keeping poor or illiterate white men on the electoral rolls?",
        options: [
          "They required every voter to prove ownership of inherited farmland",
          "They barred citizens under age fifty from voting in state primaries",
          "They paid white voters a federal bonus for completing ballot exams",
          "They exempted men whose grandfathers could vote before 1867",
        ],
        answerIndex: 3,
        hints: [
          "Ask yourself who could legally vote in the US South before 1867—and whose descendants could not.",
          "Notice how this rule shielded white voters from failing impossible literacy tests.",
        ],
        explanation:
          "**Grandfather clauses** excused men from poll taxes or rigged literacy tests if their grandfathers had been eligible to vote before 1867 (when Black men were still barred from voting)—protecting white men while disqualifying Black citizens whose grandfathers had been enslaved. A common trap is assuming the clause imposed an age limit of fifty or required owning farmland.",
      },
      {
        id: "us-civil-rights-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "By 1954—on the eve of Brown v. Board of Education—roughly what share of eligible Black adults were registered to vote in Deep South states such as Mississippi and Alabama?",
        options: [
          "Roughly 35% of eligible Black adults",
          "Fewer than 10% of eligible Black adults",
          "Slightly over 50% of eligible Black adults",
          "Nearly 75% of eligible Black adults",
        ],
        answerIndex: 1,
        hints: [
          "Remember how thoroughly poll taxes, literacy tests, and KKK terror suppressed registration before 1965.",
          "Do not confuse pre-1965 voting percentages with Montgomery's Black bus-rider share.",
        ],
        explanation:
          "By 1954, disenfranchisement kept **fewer than 10%** of eligible Black adults registered in Deep South states like Mississippi and Alabama. A classic student trap is confusing this figure with post-1965 registration (~50–60%) or the ~75% Black share of Montgomery bus passengers.",
      },
      {
        id: "us-civil-rights-m4-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "jim-crow-brown-v-board",
        question: "Which US Supreme Court Chief Justice delivered the unanimous 9–0 verdict in Brown v. Board of Education (1954) declaring segregated schools 'inherently unequal'?",
        options: [
          "Chief Justice Thurgood Marshall",
          "Chief Justice Otto Kerner",
          "Chief Justice Orval Faubus",
          "Chief Justice Earl Warren",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish carefully between the NAACP lawyer who argued the case and the Chief Justice who wrote the unanimous ruling.",
          "His surname shares a name with the famous Supreme Court era of the 1950s and 1960s.",
        ],
        explanation:
          "**Chief Justice Earl Warren** built a unanimous 9–0 Supreme Court majority and delivered the historic *Brown v. Board* opinion in May 1954. A major exam trap is naming **Thurgood Marshall** as Chief Justice—Marshall argued *Brown* as NAACP chief counsel and later became an Associate Justice in 1967.",
      },
      {
        id: "us-civil-rights-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "montgomery-direct-action",
        question: "Which church-based non-violent civil rights organisation was founded in 1957 after the Montgomery Bus Boycott with Dr. Martin Luther King Jr. as leader?",
        options: [
          "The Congress of Racial Equality (CORE)",
          "The Student Nonviolent Coordinating Committee (SNCC)",
          "The Southern Christian Leadership Conference (SCLC)",
          "The Women's Political Council (WPC)",
        ],
        answerIndex: 2,
        hints: [
          "Notice the clue 'church-based' and the founding year 1957—just after Montgomery's victory.",
        ],
        explanation:
          "Founded in 1957 to spread Montgomery's non-violent tactics across Southern churches, the **Southern Christian Leadership Conference (SCLC)** was led by Dr. Martin Luther King Jr. Students often confuse SCLC (1957) with SNCC (founded by students in 1960) or the WPC (which printed Montgomery's 1955 boycott flyers).",
      },
      {
        id: "us-civil-rights-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "montgomery-direct-action",
        question: "Why did Montgomery civil rights leaders choose Rosa Parks's arrest rather than 15-year-old Claudette Colvin's March 1955 arrest as the public spark for the boycott?",
        options: [
          "Parks was a respected adult NAACP secretary able to withstand press scrutiny",
          "Colvin had refused to testify in federal court against Alabama bus laws",
          "Parks was the first Black passenger ever arrested on a Montgomery bus",
          "Colvin lived outside Alabama and did not attend Montgomery public schools",
        ],
        answerIndex: 0,
        hints: [
          "Local leaders knew white newspapers would attack the personal reputation of whoever fronted a major boycott.",
        ],
        explanation:
          "Although **Claudette Colvin** bravely refused her seat nine months earlier (and later served as a plaintiff in *Browder v. Gayle*), leaders rallied publicly around **Rosa Parks** because she was a respected, experienced NAACP adult activist whose standing could withstand hostile media attacks. A common trap is assuming Rosa Parks was the first person arrested or that Colvin refused to join the court case.",
      },
      {
        id: "us-civil-rights-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "Why had Birmingham, Alabama earned the grim nickname 'Bombingham' even before SCLC began its spring 1963 protest campaign?",
        options: [
          "Because federal troops had shelled segregationist forts during 1957",
          "Because racist extremists repeatedly dynamited Black homes and churches",
          "Because striking factory unions blew up segregated city bus depots",
          "Because the city hosted wartime military munitions tests in the 1960s",
        ],
        answerIndex: 1,
        hints: [
          "Think about why Birmingham was known as America's most fiercely segregated industrial city.",
          "Recall how Klan terror targeted Black neighbourhoods and civil rights leaders' homes.",
        ],
        explanation:
          "Birmingham was dubbed **'Bombingham'** due to frequent Ku Klux Klan dynamite attacks targeting Black churches, homes, and activists—making it a dangerous yet high-impact battleground for SCLC's 1963 campaign. Students sometimes mistakenly guess wartime munitions tests or federal military shelling.",
      },
      {
        id: "us-civil-rights-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "In which month and year did Woolworth's desegregate its Greensboro lunch counter after sustained sit-ins and falling sales?",
        options: [
          "July 1960",
          "December 1956",
          "August 1963",
          "July 1964",
        ],
        answerIndex: 0,
        hints: [
          "The four North Carolina A&T freshmen launched the Greensboro sit-ins on 1 February 1960.",
          "Economic pressure forced Woolworth's to act within half a year—long before the 1964 Civil Rights Act.",
        ],
        explanation:
          "Facing months of lost lunch-counter sales and national bad publicity across 55+ cities, **Woolworth's desegregated its Greensboro counter in July 1960**—less than six months after the sit-ins began. A classic trap is choosing **July 1964** (the Civil Rights Act) or **December 1956** (the end of Montgomery's bus boycott).",
      },
      {
        id: "us-civil-rights-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "Why did Attorney General Robert F. Kennedy hesitate initially before deploying federal marshals during the May 1961 Freedom Rides?",
        options: [
          "He believed the Interstate Commerce Commission had been abolished",
          "He opposed the Supreme Court's earlier rulings on interstate travel",
          "He expected the Freedom Riders to end their journey in Washington",
          "He feared alienating white Southern Democrats and hoped states would act",
        ],
        answerIndex: 3,
        hints: [
          "Think about President Kennedy's slim political majority in Congress, which relied on Southern Democratic votes.",
          "Did Washington jump in immediately, or only after shocking mob violence in Alabama?",
        ],
        explanation:
          "The Kennedy administration initially hoped Southern governors would protect interstate travellers because federal intervention risked alienating white Southern Democrats in Congress; only savage mob violence in Anniston, Birmingham, and Montgomery forced **Robert F. Kennedy** to dispatch marshals and petition the ICC. A common trap is assuming the Kennedy administration enthusiastically backed every protest from day one.",
      },
      {
        id: "us-civil-rights-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mlk-legislation-1964-1965",
        question: "At which iconic Washington, DC landmark did roughly 250,000 people gather on 28 August 1963 for Martin Luther King Jr.'s 'I Have a Dream' speech?",
        options: [
          "The US Supreme Court steps",
          "The Lincoln Memorial",
          "Independence Hall",
          "The Edmund Pettus Bridge",
        ],
        answerIndex: 1,
        hints: [
          "Think about the 19th-century president who issued the Emancipation Proclamation 100 years earlier in 1863.",
        ],
        explanation:
          "Holding the **28 August 1963 March on Washington** at the **Lincoln Memorial** symbolically linked the centenary of emancipation to modern civil rights demands. Students occasionally confuse it with Independence Hall (Philadelphia) or the Edmund Pettus Bridge (Selma, 1965).",
      },
      {
        id: "us-civil-rights-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "What parliamentary tactic did Southern 'Dixiecrat' senators use for 60 working days in spring 1964 to try to block the Civil Rights Bill?",
        options: [
          "Calling a nationwide referendum to repeal the 15th Amendment",
          "Impeaching Chief Justice Earl Warren for opposing segregation",
          "Staging a marathon filibuster until bipartisan votes closed debate",
          "Boycotting every presidential election across the Deep South",
        ],
        answerIndex: 2,
        hints: [
          "Think of the Senate procedure where opponents keep talking indefinitely to delay a final vote.",
          "LBJ needed unmatched Senate bargaining to break this marathon obstruction.",
        ],
        explanation:
          "Southern Dixiecrats mounted a **60-working-day Senate filibuster**—delivering endless speeches to prevent a vote—until President Johnson's legislative bargaining assembled the bipartisan two-thirds majority needed to close debate and pass the **1964 Civil Rights Act**. A common trap is confusing a legislative filibuster with a national referendum or judicial impeachment.",
      },
      {
        id: "us-civil-rights-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "How did the Civil Rights Act of 1964 finally equip the federal government to accelerate school desegregation ten years after Brown v. Board?",
        options: [
          "It placed federal soldiers permanently inside every American classroom",
          "It transferred all local school taxes directly to the NAACP budget",
          "It ordered private schools to close across Northern industrial states",
          "It let federal officials cut funding from segregated districts and sue",
        ],
        answerIndex: 3,
        hints: [
          "Remember that fewer than 2% of Deep South Black pupils were in integrated schools by 1964.",
          "Think about financial pressure combined with federal lawsuits against defiant school boards.",
        ],
        explanation:
          "The **1964 Civil Rights Act** empowered the federal government to **withhold federal funding** from segregated school districts and sue non-compliant boards, finally giving *Brown v. Board* real financial teeth. A tempting distractor exaggerates federal powers by claiming soldiers occupied every classroom permanently.",
      },
      {
        id: "us-civil-rights-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Which young SNCC chairman marched at the front of the line and was severely beaten by Alabama state troopers on 'Bloody Sunday' (7 March 1965)?",
        options: [
          "John Lewis",
          "Stokely Carmichael",
          "Huey P. Newton",
          "James Farmer",
        ],
        answerIndex: 0,
        hints: [
          "He led SNCC from 1963 to 1966—just before Stokely Carmichael took over and popularised 'Black Power'.",
          "He suffered a fractured skull on the Edmund Pettus Bridge.",
        ],
        explanation:
          "SNCC chairman **John Lewis** marched at the front of ~600 demonstrators across the Edmund Pettus Bridge on **7 March 1965** and was brutally clubbed by state troopers. A classic student trap is confusing him with **Stokely Carmichael**, who succeeded Lewis as SNCC chair in 1966 and launched the 'Black Power' slogan.",
      },
      {
        id: "us-civil-rights-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mlk-legislation-1964-1965",
        question: "Why did President Lyndon B. Johnson's prior career as a Texan Senate Majority Leader prove decisive between November 1963 and August 1965?",
        options: [
          "It allowed him to pass federal civil rights laws without Senate votes",
          "It ensured Southern governors immediately supported federal registrars",
          "It gave him the bargaining mastery needed to break Senate obstruction",
          "It prevented television networks from covering Southern civil rights riots",
        ],
        answerIndex: 2,
        hints: [
          "Compare JFK's stalled 1963 bill with LBJ's rapid legislative victories in 1964 and 1965.",
          "Think about who knew every senator's leverage points and legislative rules.",
        ],
        explanation:
          "Having spent years as **Senate Majority Leader**, **LBJ** understood Congressional procedures and personal horse-trading better than any president, enabling him to overcome Southern filibusters and pass both the 1964 and 1965 Acts. A frequent trap is thinking LBJ bypassed Congress altogether or won unanimous Southern governor support.",
      },
      {
        id: "us-civil-rights-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "malcolm-x-black-power",
        question: "In which California city did Huey P. Newton and Bobby Seale co-found the Black Panther Party in October 1966?",
        options: [
          "Detroit",
          "Oakland",
          "Watts",
          "Memphis",
        ],
        answerIndex: 1,
        hints: [
          "They met at Merritt College in the San Francisco Bay Area and began monitoring local police patrols there.",
        ],
        explanation:
          "Huey P. Newton and Bobby Seale founded the **Black Panther Party** in **Oakland, California** in October 1966. Students frequently confuse Oakland with **Watts** (site of the August 1965 Los Angeles uprising) or **Detroit** (site of the July 1967 riot).",
      },
      {
        id: "us-civil-rights-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "Why were the Black Panther Party's armed community patrols monitoring Oakland police officers initially lawful when they began in 1966?",
        options: [
          "California's open-carry laws allowed citizens to carry unconcealed guns",
          "President Johnson had licensed Panthers as federal city marshals",
          "Oakland police had formally invited armed patrols to share stations",
          "The 1964 Civil Rights Act required armed volunteers at city clinics",
        ],
        answerIndex: 0,
        hints: [
          "Huey Newton studied California statutes carefully before organising police-watch patrols.",
          "Think about state firearm laws regarding openly carried versus hidden weapons.",
        ],
        explanation:
          "Under **California's open-carry laws** in 1966, citizens could legally carry loaded firearms in public provided the weapons were openly visible, allowing Panther patrols to monitor police stops lawfully while carrying law books. A common trap is assuming the patrols were automatically illegal or licensed by President Johnson.",
      },
      {
        id: "us-civil-rights-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "Alongside ending police brutality, which combination of demands formed the core of the Black Panther Party's Ten-Point Program?",
        options: [
          "Ending federal voting rights and closing all urban public clinics",
          "Expanding Jim Crow railways and increasing Southern poll taxes",
          "Banning Black Studies courses and dissolving local trade unions",
          "Full employment, decent housing, fair trials, and community control",
        ],
        answerIndex: 3,
        hints: [
          "Think about the daily *de facto* struggles facing Black families in Northern and Western ghettos.",
          "Remember that the Panthers' manifesto addressed economic and legal justice as well as policing.",
        ],
        explanation:
          "The Panthers' **Ten-Point Program** called for **jobs, decent housing, fair trials, relevant education, and an end to police brutality**, proving they had a structured social agenda beyond armed imagery. A classic misconception reduces the Panthers to mindless violence while ignoring their concrete manifesto.",
      },
      {
        id: "us-civil-rights-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "How did SNCC's financial position change after Stokely Carmichael embraced 'Black Power' and expelled white members in 1966?",
        options: [
          "Southern state legislatures doubled grants to SNCC field offices",
          "The FBI began paying stipends to SNCC student organisers directly",
          "Many Northern white liberal donors withdrew financial support",
          "Woolworth's funded SNCC voter drives across California cities",
        ],
        answerIndex: 2,
        hints: [
          "Think about who had previously supplied much of SNCC's Northern fundraising donations.",
          "Consider both the gain in Black-led autonomy and the practical financial cost.",
        ],
        explanation:
          "When **SNCC** adopted **'Black Power'** and voted to become a strictly Black-led organisation, many **Northern white liberal donors withdrew funding**, weakening SNCC's finances even as it strengthened independent Black identity. Students sometimes mistakenly think Black Power cost nothing in movement resources.",
      },
      {
        id: "us-civil-rights-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "Why was Dr. Martin Luther King Jr. visiting Memphis, Tennessee on 4 April 1968 when he was assassinated?",
        options: [
          "He was defending segregationist school boards in a federal appeal",
          "He was supporting striking Black sanitation workers seeking fair pay",
          "He was campaigning alongside Richard Nixon for a law-and-order bill",
          "He was launching a new bus boycott after Montgomery re-segregated",
        ],
        answerIndex: 1,
        hints: [
          "Connect MLK's Memphis trip to his 1967–68 pivot from legal signs toward economic justice.",
          "Think about poor city workers marching with signs declaring 'I AM A MAN'.",
        ],
        explanation:
          "In April 1968, **MLK Jr.** travelled to Memphis to support **striking Black sanitation workers** demanding fair wages and safe conditions—embodying his late-career shift toward economic equality and the Poor People's Campaign. A common trap is assuming MLK was still campaigning solely on Southern bus or lunch-counter segregation in 1968.",
      },
    ],
  },
  {
    id: "us-civil-rights-m5",
    title: "MCQ Paper 5 — Turning Points, Chronology & Comparative Protest",
    questions: [
      {
        id: "us-civil-rights-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "jim-crow-brown-v-board",
        question: "By 1964—ten full years after Brown v. Board of Education—roughly what proportion of Black children in the Deep South attended integrated public schools?",
        options: [
          "Roughly 25% of Black children",
          "Fewer than 2% of Black children",
          "Just over 50% of Black children",
          "Nearly 75% of Black children",
        ],
        answerIndex: 1,
        hints: [
          "Remember how effectively Southern 'Massive Resistance' and *Brown II* stalled classroom integration for a decade.",
        ],
        explanation:
          "Ten years after *Brown v. Board* (1954), **fewer than 2%** of Black children in the Deep South attended integrated public schools—proving that court verdicts alone could not overcome state defiance without the 1964 Civil Rights Act. Students commonly fall into the trap of assuming *Brown* integrated schools quickly or mixing up this tiny figure with post-1965 voting percentages.",
      },
      {
        id: "us-civil-rights-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "How did all-white Southern juries reinforce Ku Klux Klan violence during the Jim Crow era?",
        options: [
          "They ordered federal marshals to dissolve White Citizens' Councils",
          "They fined Southern governors who refused to integrate county courts",
          "They required integrated juries whenever civil rights cases went to trial",
          "They routinely acquitted white attackers, shielding racist terror from law",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happened in court after the 1955 murder of 14-year-old Emmett Till in Mississippi.",
          "Remember that jury lists were drawn from registered voters—from which Black citizens were excluded.",
        ],
        explanation:
          "Because disenfranchisement excluded Black citizens from jury duty, **all-white juries** routinely acquitted perpetrators of lynchings and bombings—notoriously in Emmett Till's murder trial—showing racist attackers they faced virtually no legal penalty. A tempting distractor confuses Jim Crow courts with later federal civil rights interventions.",
      },
      {
        id: "us-civil-rights-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "Which vague wording in the Supreme Court's 1955 Brown II implementation ruling did Southern segregationists exploit as a loophole to stall school integration?",
        options: [
          "'With all deliberate speed'",
          "'Separate but equal'",
          "'By any means necessary'",
          "'We shall overcome'",
        ],
        answerIndex: 0,
        hints: [
          "The Justices hoped to avoid a violent backlash by leaving out a strict calendar deadline.",
          "Do not mix up *Brown II* (1955) with the 1896 *Plessy* doctrine.",
        ],
        explanation:
          "In *Brown II* (1955), the Supreme Court instructed districts to desegregate **'with all deliberate speed'** rather than setting a binding deadline, giving Southern governors room to stall for years. A very frequent exam trap is picking **'separate but equal'**—which came from *Plessy v. Ferguson* (1896), not *Brown II*.",
      },
      {
        id: "us-civil-rights-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "Why does comparing Brown v. Board (1954) with the Little Rock Nine crisis (1957) reveal a major shift in federal civil rights involvement?",
        options: [
          "In 1957 Congress permanently abolished all Southern state governments",
          "In 1957 the Supreme Court reversed its own 1954 education verdict",
          "In 1957 a US President deployed federal troops to back a court ruling",
          "In 1957 Southern governors voluntarily ended segregated classrooms",
        ],
        answerIndex: 2,
        hints: [
          "Think about which branch of federal government acted in 1954 versus which branch sent soldiers in September 1957.",
          "Remember President Dwight D. Eisenhower sending the 101st Airborne Division to Arkansas.",
        ],
        explanation:
          "Whereas 1954 delivered a **judicial** verdict with no enforcement mechanism of its own, September 1957 saw the **executive branch** (President Eisenhower) deploy 1,000 federal paratroopers to uphold court authority against Governor Faubus. A common misconception claims Congress abolished state governments or that the Court reversed *Brown*.",
      },
      {
        id: "us-civil-rights-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "jim-crow-brown-v-board",
        question: "Why did winning Brown v. Board of Education (1954) not automatically end segregation on city buses, at lunch counters, or in polling stations?",
        options: [
          "The ruling struck down segregation solely in public schools, not other areas",
          "The ruling applied exclusively to private colleges in Kansas and Arkansas",
          "The NAACP agreed not to challenge bus or restaurant laws until 1968",
          "The Supreme Court lacked constitutional authority over Southern states",
        ],
        answerIndex: 0,
        hints: [
          "Check the exact scope of the 1954 decision: what specific institution did *Board of Education* cover?",
          "Recall why activists still needed *Browder v. Gayle* (1956), sit-ins (1960), and the 1964–65 Acts.",
        ],
        explanation:
          "*Brown v. Board* overturned *Plessy* **specifically in public education**, leaving Jim Crow statutes in buses, restaurants, interstate terminals, and elections standing until activists forced new court cases (*Browder v. Gayle*) and federal statutes (1964–65). A common trap is assuming *Brown* banned every form of Jim Crow overnight or applied only to Kansas.",
      },
      {
        id: "us-civil-rights-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "montgomery-direct-action",
        question: "Roughly how many volunteer cars did the Montgomery Improvement Association organise into a dispatch pool to sustain the 381-day bus boycott?",
        options: [
          "About 30 volunteer cars",
          "About 300 volunteer cars",
          "About 3,000 volunteer cars",
          "About 10,000 volunteer cars",
        ],
        answerIndex: 1,
        hints: [
          "Picture a disciplined community system of pick-up stations and drivers replacing Montgomery City Lines.",
        ],
        explanation:
          "The **Montgomery Improvement Association (MIA)** coordinated an extraordinary **300-car volunteer pool** alongside thousands of walkers so Black residents could reach work without boarding segregated buses for 381 days. Students sometimes guess a tiny fleet (30 cars) that could not move a city or an unrealistic number like 10,000.",
      },
      {
        id: "us-civil-rights-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "By 1963, roughly what share of American households owned a television set—magnifying the national shock of Birmingham and Selma?",
        options: [
          "Under 20% of US homes",
          "Roughly 40% of US homes",
          "Around 65% of US homes",
          "Over 90% of US homes",
        ],
        answerIndex: 3,
        hints: [
          "Think about how evening network news beamed Bull Connor's fire hoses into tens of millions of living rooms simultaneously.",
          "Television ownership had exploded during the 1950s prosperity boom.",
        ],
        explanation:
          "By 1963, **over 90% of US households owned a television**, turning Bull Connor's police dogs in Birmingham and Bloody Sunday in Selma into shared national evening-news crises. A common trap is underestimating 1960s TV reach as a minority luxury rather than a mass medium.",
      },
      {
        id: "us-civil-rights-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "How did the geographic scale and leadership of the 1960 Greensboro sit-ins differ from the 1955–56 Montgomery Bus Boycott?",
        options: [
          "Montgomery was led by teenagers, while Greensboro was run by federal judges",
          "Montgomery lasted five weeks, while Greensboro lasted nearly four full years",
          "Montgomery targeted one city via churches, while sit-ins hit 55+ cities via youth",
          "Montgomery relied on armed guards, while Greensboro relied on Senate filibusters",
        ],
        answerIndex: 2,
        hints: [
          "Compare the MIA's church-based 381-day city campaign with the rapid student wave across 13 states.",
          "Recall how Woolworth's desegregated within months as sit-ins multiplied across the South.",
        ],
        explanation:
          "The **Montgomery Bus Boycott** relied on church-led community endurance inside a single Alabama city (paired with *Browder v. Gayle*), whereas the **Greensboro Sit-Ins** sparked a rapid, student-led wave across **over 55 cities in 13 states** within weeks. A frequent trap flips their leadership or timelines.",
      },
      {
        id: "us-civil-rights-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "What was the main purpose of the non-violent training workshops led by activists such as Rev. James Lawson before sit-ins and Freedom Rides?",
        options: [
          "To teach protesters how to outrun police dogs during street riots",
          "To prepare students to endure insults and blows without retaliating",
          "To train activists to draft federal Supreme Court appeals privately",
          "To rehearse militant armed patrols along segregated lunch counters",
        ],
        answerIndex: 1,
        hints: [
          "Imagine hecklers pouring ketchup, blowing smoke, and punching seated students.",
          "Why would striking back destroy the moral contrast captured by news photographers?",
        ],
        explanation:
          "Workshops such as **Rev. James Lawson's** in Nashville drilled students through role-play to stay calm and **never retaliate** under verbal or physical abuse, preserving the sharp moral contrast between dignified activists and racist mobs. Students sometimes mistakenly think non-violence happened spontaneously without intense preparation.",
      },
      {
        id: "us-civil-rights-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "montgomery-direct-action",
        question: "Using the M-E-T-F mechanism (Moral discipline, Economic pressure, Television shock, Federal intervention), which link failed during SCLC's 1961–62 Albany, Georgia campaign?",
        options: [
          "Police Chief Laurie Pritchett avoided televised violence via calm arrests",
          "Protesters refused to dress neatly or keep peaceful discipline in public",
          "Federal marshals invaded Albany and shut down every local news camera",
          "Local Black churches banned boycotts and endorsed Jim Crow segregation",
        ],
        answerIndex: 0,
        hints: [
          "Contrast Albany Police Chief Laurie Pritchett with Birmingham's Eugene 'Bull' Connor.",
          "Think about why evening news networks quickly lost interest in Albany.",
        ],
        explanation:
          "In **Albany (1961–62)**, Police Chief **Laurie Pritchett** studied non-violent tactics and made calm, polite mass arrests—denying SCLC the **television shock** link of M-E-T-F needed to force federal intervention, a lesson SCLC applied in Birmingham (1963). A common trap is blaming protesters for losing discipline rather than recognising Pritchett's tactical restraint.",
      },
      {
        id: "us-civil-rights-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mlk-legislation-1964-1965",
        question: "Roughly how long was the March 1965 voting-rights march route from Selma to Alabama's state capital, Montgomery?",
        options: [
          "About 12 miles",
          "About 150 miles",
          "About 280 miles",
          "About 54 miles",
        ],
        answerIndex: 3,
        hints: [
          "SCLC and SNCC planned a multi-day highway march linking Dallas County to the state capitol.",
        ],
        explanation:
          "SCLC and SNCC organised a **54-mile march** from Selma to Montgomery to demand voting rights after Dallas County blocked over 98% of Black adults from registering. A common trap is overestimating the distance: the marchers covered the 54 miles along US Highway 80 in five days (21–25 March 1965).",
      },
      {
        id: "us-civil-rights-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "How did Martin Luther King Jr.'s 'I Have a Dream' speech strategically appeal to white American moderates watching on 28 August 1963?",
        options: [
          "He threatened to boycott all Northern factories if Congress stalled",
          "He framed civil rights as fulfilling the Declaration of Independence",
          "He urged Black Americans to reject the US Constitution completely",
          "He praised Southern Dixiecrats for supporting gradual state delays",
        ],
        answerIndex: 1,
        hints: [
          "Recall how MLK quoted America's own founding promise that 'all men are created equal'.",
          "Why did linking civil rights to American patriotism win broad sympathy?",
        ],
        explanation:
          "By framing civil rights as the true fulfilment of the **American Declaration of Independence** and Christian brotherhood, MLK Jr. made segregation look un-American and built broad national sympathy for JFK's Civil Rights Bill. Students sometimes mistakenly think the speech rejected American founding ideals (a view closer to early Nation of Islam critiques).",
      },
      {
        id: "us-civil-rights-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Approximately how many new Black voters were registered across the US South by the end of 1965, just months after the Voting Rights Act became law?",
        options: [
          "Roughly 15,000 new Black voters",
          "Roughly 65,000 new Black voters",
          "Over 250,000 new Black voters",
          "Nearly 4 million new Black voters",
        ],
        answerIndex: 2,
        hints: [
          "Think about the immediate wave of registrations once literacy tests were banned and federal registrars arrived in August 1965.",
          "Notice that the figure matches the approximate crowd size of the 1963 March on Washington.",
        ],
        explanation:
          "Within months of President Johnson signing the **Voting Rights Act (6 August 1965)**, **over 250,000 new Black voters** had registered across the South—showing how fast federal registrars broke decades of obstruction. A tempting distractor underestimates the surge (15,000) or exaggerates it to 4 million within five months.",
      },
      {
        id: "us-civil-rights-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Which chronological sequence places four decisive events from 1963 to 1965 in exact historical order?",
        options: [
          "Civil Rights Act → March on Washington → Birmingham → Selma",
          "Selma Bloody Sunday → Birmingham → Civil Rights Act → March on Washington",
          "March on Washington → Civil Rights Act → Birmingham → Selma",
          "Birmingham → March on Washington → Civil Rights Act → Selma",
        ],
        answerIndex: 3,
        hints: [
          "Check the dates: May 1963, August 1963, July 1964, and March 1965.",
          "Remember that Birmingham prompted JFK's bill, the March rallied support for it, LBJ signed it in 1964, and Selma pushed the 1965 voting law.",
        ],
        explanation:
          "The exact cause-and-effect timeline is **Birmingham (May 1963)** → **March on Washington (Aug 1963)** → **Civil Rights Act (July 1964)** → **Selma Bloody Sunday (March 1965)**. A frequent exam error puts the Civil Rights Act *before* the March on Washington or mixes up Birmingham (1963) with Selma (1965).",
      },
      {
        id: "us-civil-rights-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mlk-legislation-1964-1965",
        question: "What key difference distinguished the grassroots crises behind the 1964 Civil Rights Act from those behind the 1965 Voting Rights Act?",
        options: [
          "1964 followed public-space protests in Birmingham; 1965 followed voter drives in Mississippi and Selma",
          "1964 followed Northern urban riots in Detroit; 1965 followed school closures in Little Rock",
          "1964 was passed solely via Supreme Court petitions; 1965 was passed via Woolworth's boycotts",
          "1964 resulted from Black Panther patrols; 1965 resulted from the Kerner Commission report",
        ],
        answerIndex: 0,
        hints: [
          "Match each Act's core target (public spaces/jobs vs ballot access) to the specific campaign that dramatised that injustice.",
          "Check the years carefully: Detroit riots (1967), Black Panthers (1966), and Kerner Report (1968) all came *after* 1965.",
        ],
        explanation:
          "The **1964 Civil Rights Act** (ending public and workplace segregation) grew out of **Birmingham (1963)** and the March on Washington, whereas the **1965 Voting Rights Act** grew out of voter-registration terror during **Freedom Summer (1964)** and **Selma (March 1965)**. A major chronology trap links 1964–65 laws to later events like the Black Panthers (1966) or Detroit (1967).",
      },
      {
        id: "us-civil-rights-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "malcolm-x-black-power",
        question: "Which pair of Northern cities suffered major urban riots in summer 1967, prompting President Johnson to appoint the Kerner Commission?",
        options: [
          "Selma and Montgomery",
          "Greensboro and Anniston",
          "Newark and Detroit",
          "Topeka and Little Rock",
        ],
        answerIndex: 2,
        hints: [
          "Think of Northern industrial cities in New Jersey and Michigan two years after the 1965 Watts uprising in Los Angeles.",
        ],
        explanation:
          "Devastating summer 1967 uprisings in **Newark** (New Jersey) and **Detroit** (Michigan) exposed fierce anger over *de facto* poverty, housing slums, and policing outside the South, prompting LBJ to create the Kerner Commission. A common trap mixes up Northern riot cities with Southern civil rights protest towns like Selma or Greensboro.",
      },
      {
        id: "us-civil-rights-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "By 1968, how did the Black poverty rate in the United States still compare with the white poverty rate despite a decade of landmark federal laws?",
        options: [
          "It had fallen to match the white poverty rate almost identically",
          "It stood at roughly half the white poverty rate nationwide",
          "It stood at roughly ten times the white poverty rate nationwide",
          "It remained roughly three times as high as the white poverty rate",
        ],
        answerIndex: 3,
        hints: [
          "Think about how far Black family incomes still lagged behind white incomes in the late 1960s.",
          "Legal rights dismantled Jim Crow signs without quickly closing entrenched wealth and wage gaps.",
        ],
        explanation:
          "Even after the 1964, 1965, and 1968 Acts, **Black poverty remained roughly three times (~3×) the white rate** by 1968, underlining the gap between *de jure* legal rights and *de facto* economic equality. A common trap assumes legal laws instantly equalised incomes or exaggerates the gap to ten times.",
      },
      {
        id: "us-civil-rights-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "How did the Black Panther Party's Free Breakfast for Children programme leave an unexpected lasting imprint on US national policy?",
        options: [
          "It convinced Congress to hand all public school cafeterias to SNCC",
          "Its success helped spur permanent expansion of the federal School Breakfast Program",
          "It led the Supreme Court to outlaw free meals inside private clinics",
          "It persuaded California to ban community food banks during the 1970s",
        ],
        answerIndex: 1,
        hints: [
          "Think about how government policymakers responded in 1975 after seeing how popular the Panthers' breakfast clinics were.",
          "Connect militant grassroots survival aid with lasting federal social policy.",
        ],
        explanation:
          "Feeding tens of thousands of pupils weekly, the Black Panthers' **Free Breakfast for Children** programme was so popular and effective that it helped push the US federal government to expand its nationwide **School Breakfast Program** permanently in 1975. Students who view the Panthers solely through gun stereotypes often miss this lasting social legacy.",
      },
      {
        id: "us-civil-rights-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "Which chronological sequence accurately traces four key developments in Black militancy and urban unrest between 1964 and 1968?",
        options: [
          "Malcolm X's Hajj → Watts uprising → Black Panthers founded → Fair Housing Act",
          "Black Panthers founded → Malcolm X's Hajj → Fair Housing Act → Watts uprising",
          "Watts uprising → Fair Housing Act → Malcolm X's Hajj → Black Panthers founded",
          "Fair Housing Act → Watts uprising → Malcolm X's Hajj → Black Panthers founded",
        ],
        answerIndex: 0,
        hints: [
          "Check the years: 1964, August 1965, October 1966, and April 1968.",
          "Remember that Malcolm X was assassinated in February 1965—before both Watts and the founding of the Black Panthers.",
        ],
        explanation:
          "The accurate timeline is **Malcolm X's Hajj (April 1964)** → **Watts uprising (Aug 1965)** → **Black Panther Party founded (Oct 1966)** → **Fair Housing Act (April 1968)**. A classic chronology trap places the Black Panthers *before* Malcolm X's Hajj or assassination.",
      },
      {
        id: "us-civil-rights-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "In what significant way did Martin Luther King Jr.'s final campaigns (1967–68) converge with themes long stressed by Malcolm X and Black Power?",
        options: [
          "King endorsed armed patrols and broke completely with Christian non-violence",
          "King urged Congress to repeal the 1965 Voting Rights Act in Northern states",
          "King pivoted toward tackling systemic poverty, urban slums, and the Vietnam War",
          "King dissolved SCLC and merged its churches into the Nation of Islam",
        ],
        answerIndex: 2,
        hints: [
          "Think about MLK's Poor People's Campaign, his support for Memphis sanitation workers, and his April 1967 anti-war speech.",
          "Notice he kept his commitment to non-violence even while his economic critique grew far more radical.",
        ],
        explanation:
          "By 1967–68, **MLK Jr.** kept non-violence yet pivoted sharply toward **systemic poverty, urban housing injustice, and opposing the Vietnam War**—converging with the economic and structural critiques raised by Malcolm X and Black Power. A common trap mistakenly claims MLK abandoned non-violence or joined the Nation of Islam.",
      },
    ],
  },
  {
    id: "us-civil-rights-m6",
    title: "MCQ Paper 6 — Source Evaluation (NOP), Interpretations & 1968 Assessment",
    questions: [
      {
        id: "us-civil-rights-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "jim-crow-brown-v-board",
        question: "A student writes: 'In 1954, Congress passed Brown v. Board of Education to outlaw every Jim Crow law in America.' What key factual correction is needed?",
        options: [
          "Brown v. Board was passed by President Eisenhower in 1957, not 1954",
          "Brown v. Board was a state law passed by Kansas voters to fund railways",
          "Brown v. Board only banned voter literacy tests across Mississippi counties",
          "Brown v. Board was a Supreme Court ruling overturning Plessy in schools",
        ],
        answerIndex: 3,
        hints: [
          "Check which branch of US government decides 'X v. Y' cases—and which area of life *Board of Education* covered.",
        ],
        explanation:
          "**Brown v. Board of Education (1954)** was a unanimous **US Supreme Court decision** (not an Act of Congress) that struck down *Plessy*'s 'separate but equal' doctrine specifically in **public education**; Congress only outlawed broader Jim Crow public segregation a decade later in 1964. Blurring Supreme Court rulings with Acts of Congress is a classic Year 9 exam mistake.",
      },
      {
        id: "us-civil-rights-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "A historian inspects a 1950 Southern state education budget showing four times more funding per white pupil than per Black pupil and no science labs for Black schools. What does this source directly prove?",
        options: [
          "That NAACP lawyers had already secured equal funding before 1954",
          "That 'separate but equal' under Plessy v. Ferguson was a fiction in practice",
          "That Black families preferred separate classrooms without science labs",
          "That President Eisenhower had cut federal school funding across Mississippi",
        ],
        answerIndex: 1,
        hints: [
          "Compare official state budget numbers against the legal claim made in *Plessy v. Ferguson* (1896).",
          "Why is an official state ledger such powerful evidence for a historian?",
        ],
        explanation:
          "Official budget figures showing fourfold higher spending on white pupils provide hard primary evidence that Jim Crow facilities were blatantly inferior, exposing *Plessy*'s **'separate but equal'** doctrine as a constitutional fiction. A common trap misreads unequal funding data as proof that equality was already underway or caused by Eisenhower (who took office in 1953).",
      },
      {
        id: "us-civil-rights-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "jim-crow-brown-v-board",
        question: "Why should a historian studying the 1957 Little Rock crisis cross-reference newspaper photos of Elizabeth Eckford with President Eisenhower's private papers and speeches?",
        options: [
          "Because photographs from the 1950s are always forged by state governors",
          "Because Eisenhower never commented publicly on events in Arkansas",
          "Because photos show street mob hostility while records explain presidential motives",
          "Because newspapers refused to publish images of the 101st Airborne Division",
        ],
        answerIndex: 2,
        hints: [
          "Think about what a street photograph can show versus what it *cannot* reveal about decisions inside the White House.",
          "Combine grassroots street experience with constitutional and Cold War decision-making.",
        ],
        explanation:
          "Cross-referencing lets a historian combine **eyewitness visual evidence** of screaming segregationist mobs confronting Elizabeth Eckford with **executive records** explaining why a cautious president intervened to defend constitutional law and halt Cold War damage. Dismissing photos as forged or ignoring motive sources weakens historical analysis.",
      },
      {
        id: "us-civil-rights-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "jim-crow-brown-v-board",
        question: "A 1958 leaflet from a Mississippi White Citizens' Council urges local employers to sack any Black worker who signs an NAACP school petition. What makes this biased primary source valuable?",
        options: [
          "It exposes how Massive Resistance used economic intimidation alongside terror",
          "It proves Black families faced no threat of physical violence in Mississippi",
          "It offers an impartial survey of how many schools integrated after Brown",
          "It demonstrates that Southern employers supported the 1954 Court ruling",
        ],
        answerIndex: 0,
        hints: [
          "Apply NOP: never throw away a biased source—ask what hidden mechanism of Jim Crow it unwittingly exposes.",
          "Notice the tactic named in the leaflet: sacking workers for exercising constitutional rights.",
        ],
        explanation:
          "Although blatantly prejudiced, the leaflet is gold-standard evidence that **Massive Resistance** operated through organised **economic reprisals** (firing workers and squeezing families financially) alongside courtroom stalling and KKK violence. A frequent exam trap is rejecting biased sources as useless or claiming economic threats meant physical terror did not exist.",
      },
      {
        id: "us-civil-rights-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "jim-crow-brown-v-board",
        question: "Historian X argues Brown v. Board (1954) failed because fewer than 2% of Deep South Black pupils were in integrated schools by 1964. Which counter-evidence best challenges this verdict?",
        options: [
          "Governor Faubus closed every Little Rock public high school in 1958",
          "The Supreme Court omitted a fixed timetable when issuing Brown II",
          "Brown broke Plessy's legal authority and energised mass direct action",
          "101 Southern Congressmen signed the 1956 Southern Manifesto against it",
        ],
        answerIndex: 2,
        hints: [
          "Look carefully: three options actually *support* Historian X's point about slow implementation—find the one that *challenges* it!",
          "Think about legal legitimacy and psychological momentum for Montgomery and beyond.",
        ],
        explanation:
          "While Faubus's closures, *Brown II*'s loophole, and the Southern Manifesto all illustrate limits, **Brown v. Board** destroyed *Plessy*'s constitutional legitimacy in schools and inspired grassroots campaigns like Montgomery and Little Rock—making it a pivotal turning point despite slow enforcement. A classic exam trap picks extra evidence of resistance when asked for *counter-evidence*.",
      },
      {
        id: "us-civil-rights-m6-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "montgomery-direct-action",
        question: "A simplified storybook calls Rosa Parks 'just a tired seamstress who spontaneously refused to stand up'. Why do Year 9 historians challenge this portrayal?",
        options: [
          "Because Rosa Parks refused to participate in the Montgomery Bus Boycott",
          "Because Rosa Parks was actually a federal judge appointed in 1955",
          "Because Rosa Parks never boarded a segregated Montgomery city bus",
          "Because it erases her NAACP training and the WPC's rapid boycott planning",
        ],
        answerIndex: 3,
        hints: [
          "Think about which organisation Rosa Parks served as secretary, and who printed boycott leaflets overnight.",
        ],
        explanation:
          "Calling Rosa Parks merely 'tired' hides the historical truth: she was a **trained NAACP secretary** and committed activist whose arrest triggered a planned mobilisation led overnight by Jo Ann Robinson's **Women's Political Council** and the MIA. Falling for the 'tired seamstress' myth is one of the most common misconceptions in US Civil Rights history.",
      },
      {
        id: "us-civil-rights-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "A historian examines an original 2 December 1955 leaflet mimeographed by Jo Ann Robinson's Women's Political Council urging 50,000 Montgomery citizens to boycott buses. What does this source best demonstrate?",
        options: [
          "That federal marshals organised Montgomery's carpool routes from Washington",
          "That local Black women's networks had the organisation to mobilise overnight",
          "That Martin Luther King Jr. personally printed every leaflet before Parks's arrest",
          "That the bus company agreed to integrate before the boycott even began",
        ],
        answerIndex: 1,
        hints: [
          "Notice the date—2 December 1955, the very day after Rosa Parks's arrest on 1 December.",
          "Think about how this source challenges 'Great Man' history.",
        ],
        explanation:
          "Printing and distributing ~50,000 boycott leaflets overnight proves that **Jo Ann Robinson** and Montgomery's **Women's Political Council** already had a disciplined local women's network ready to launch mass action before MLK Jr. rose to national fame. Attributing every single step to MLK Jr. alone is the classic 'Great Man' exam error.",
      },
      {
        id: "us-civil-rights-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "Consider the direct-action causation chain: Disciplined non-violent protest → [ X ] → Televised national outrage → Federal intervention. Which step belongs accurately in [ X ]?",
        options: [
          "Brutal overreaction by segregationist police or white mobs",
          "Quiet voluntary compliance by every Southern city council",
          "Immediate secret withdrawal of all national television crews",
          "Total abandonment of economic boycotts by local churches",
        ],
        answerIndex: 0,
        hints: [
          "Recall how Birmingham (Bull Connor) and Anniston (bus firebombing) differed from Albany (Laurie Pritchett).",
          "What turned peaceful protests into front-page and evening-news moral shocks?",
        ],
        explanation:
          "Non-violent direct action worked by exposing Jim Crow's hidden cruelty: when disciplined protesters met **violent segregationist overreaction** (firebombed Freedom Ride buses, Bull Connor's hoses and dogs), TV broadcasts ignited national outrage that forced federal action. Choosing 'voluntary compliance' misses why confrontation happened in the first place.",
      },
      {
        id: "us-civil-rights-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "montgomery-direct-action",
        question: "A student writes in an essay: 'Television alone ended segregation in Birmingham in 1963.' What is the strongest analytical correction a historian should make?",
        options: [
          "Television networks refused to broadcast any footage from Alabama in 1963",
          "Birmingham remained untouched by television because few US homes owned sets",
          "TV only worked because brave marchers stayed non-violent under Connor's assault",
          "Television ended segregation solely because Southern governors welcomed cameras",
        ],
        answerIndex: 2,
        hints: [
          "Avoid single-factor explanations—ask *what* television cameras actually needed to film to move public opinion.",
          "Think about the multi-factor chain linking protesters, Bull Connor, TV viewers, and President Kennedy.",
        ],
        explanation:
          "Television was an amplifier, not a solo cause: it forced JFK to propose the Civil Rights Bill only because **disciplined non-violent protesters** (including the Children's Crusade) risked injury and **Bull Connor** reacted violently on camera. Writing 'TV ended segregation' without explaining the multi-factor chain is a frequent exam mistake.",
      },
      {
        id: "us-civil-rights-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "montgomery-direct-action",
        question: "Using NOP (Nature, Origin, Purpose), what is the main limitation of relying solely on a July 1960 Woolworth's corporate press release announcing lunch-counter desegregation?",
        options: [
          "It cannot confirm the month when Woolworth's opened counters to Black diners",
          "Its PR purpose likely downplays how badly sit-ins and lost profits forced change",
          "Corporate press releases were banned across North Carolina until 1965",
          "Woolworth's never operated any segregated lunch counters in the US South",
        ],
        answerIndex: 1,
        hints: [
          "Think about the *Purpose* of a big retail company issuing a public statement to customers and shareholders.",
          "Would executives happily admit students forced them to back down, or would they try to protect their brand?",
        ],
        explanation:
          "Because a **corporate press release** is written to safeguard a store's reputation and reassure customers, executives were likely to frame desegregation as calm business policy while downplaying how fiercely student sit-ins and plummeting sales pressured them. A common NOP mistake is confusing a source's *spin* with claiming basic facts like dates are useless.",
      },
      {
        id: "us-civil-rights-m6-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mlk-legislation-1964-1965",
        question: "An exam script states: 'Because the 1964 Civil Rights Act banned literacy tests, the 1965 Selma march was unnecessary.' What exact error has the student made?",
        options: [
          "1964 ended public and job segregation; literacy tests stayed until 1965's VRA",
          "Selma happened in 1960 before Greensboro rather than in March 1965",
          "The 1964 Civil Rights Act was vetoed by President Lyndon B. Johnson",
          "Literacy tests had already been outlawed by Plessy v. Ferguson in 1896",
        ],
        answerIndex: 0,
        hints: [
          "Use the revision mnemonic: '64 = Door (public spaces & jobs), 65 = Vote Alive (ballot access)'.",
        ],
        explanation:
          "The **1964 Civil Rights Act** dismantled Jim Crow in public spaces and banned workplace discrimination, but left Southern **literacy tests** intact—which is precisely why activists marched at **Selma** to win the **1965 Voting Rights Act**. Confusing the 1964 and 1965 statutes is the single most common exam mistake on this topic.",
      },
      {
        id: "us-civil-rights-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Why do historians explaining the 1964–65 laws borrow the remark 'Make me do it'—an anecdote usually told about President Franklin D. Roosevelt and the activist A. Philip Randolph?",
        options: [
          "It proves Johnson secretly opposed passing the 1965 Voting Rights Act",
          "It proves Martin Luther King Jr. personally drafted every Senate clause",
          "It shows Congress refused to listen to presidents during the Cold War",
          "It sums up how executive power needed grassroots protest to build urgency",
        ],
        answerIndex: 3,
        hints: [
          "Think about the partnership between bottom-up disruption (Selma, Birmingham) and top-down legislative mastery (LBJ).",
          "Even a skilled president could not defeat Southern senators without an undeniable national crisis.",
        ],
        explanation:
          "The remark **'Make me do it'** (an anecdote usually told about Franklin D. Roosevelt, not a recorded LBJ quotation) captures the interaction of **bottom-up activism** and **top-down politics**: grassroots campaigns like Selma created the national moral urgency LBJ needed to defeat Southern obstruction in Congress. Students sometimes misread the phrase as proving LBJ opposed voting rights rather than explaining political leverage.",
      },
      {
        id: "us-civil-rights-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mlk-legislation-1964-1965",
        question: "Why are 1964–67 statewide voter-registration tables especially valuable to a historian when paired with eyewitness testimony from 'Bloody Sunday' in Selma?",
        options: [
          "Because voter tables prove no violence happened on the Edmund Pettus Bridge",
          "Because tables measure concrete legal impact while testimony reveals human cost",
          "Because eyewitness accounts are always fictional while statistics never err",
          "Because registration rolls list the exact television ratings of 1965 news",
        ],
        answerIndex: 1,
        hints: [
          "Compare what quantitative data (e.g. Mississippi jumping from 6.7% to 59.8%) shows versus what John Lewis's testimony shows.",
          "Great historians combine statistical outcomes with lived human experience.",
        ],
        explanation:
          "Pairing **official registration data** (proving massive measurable change—Mississippi rising from **6.7% to 59.8%**) with **eyewitness Selma accounts** lets historians capture both the terrifying human sacrifice that sparked the law and its concrete democratic results. Treating numbers as flawless or dismissing personal accounts as fictional weakens source analysis.",
      },
      {
        id: "us-civil-rights-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mlk-legislation-1964-1965",
        question: "A March 1965 editorial in a pro-segregation Alabama newspaper attacks Selma marchers as 'troublemakers performing for Northern TV cameras'. Why is this hostile source STILL useful to a historian?",
        options: [
          "It provides reliable proof that Dallas County allowed 80% of Black adults to vote",
          "It gives an unbiased medical record of injuries suffered on Bloody Sunday",
          "It shows segregationist anger and their fear of national TV eroding control",
          "It proves President Johnson withdrew the Voting Rights Bill in spring 1965",
        ],
        answerIndex: 2,
        hints: [
          "Use NOP: why would a segregationist editor specifically complain about 'Northern TV cameras'?",
          "Look for what the writer unintentionally reveals about what frightened Jim Crow defenders.",
        ],
        explanation:
          "Even though it is fiercely biased against marchers, the editorial is valuable evidence of **segregationist rhetoric** and reveals that Southern elites recognised how **network television** was fatally undermining white supremacist control. A common trap is calling a hostile editorial 'completely useless' instead of analysing what its complaints unwittingly admit.",
      },
      {
        id: "us-civil-rights-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mlk-legislation-1964-1965",
        question: "How did the US Supreme Court's 2013 Shelby County v. Holder decision show the continuing modern relevance of the 1965 Voting Rights Act?",
        options: [
          "It reinstated 19th-century grandfather clauses across all fifty US states",
          "It declared the 1964 Civil Rights Act's workplace rules unconstitutional",
          "It required federal troops to monitor every US high school graduation",
          "It struck down the Act's preclearance formula, reigniting ballot-access debates",
        ],
        answerIndex: 3,
        hints: [
          "Remember the 1965 safeguard requiring states with discriminatory histories to win federal approval before altering voting rules.",
          "Think about how removing that federal check sparked fresh arguments over voter ID laws.",
        ],
        explanation:
          "In **Shelby County v. Holder (2013)**, the Supreme Court struck down the **1965 Voting Rights Act's preclearance formula**, reigniting modern 21st-century debates over voter ID rules and equal ballot access. A tempting distractor confuses this ruling with repealing the 1964 Civil Rights Act or reviving grandfather clauses.",
      },
      {
        id: "us-civil-rights-m6-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "malcolm-x-black-power",
        question: "Which statement directly corrects the widespread misconception that racial segregation and inequality existed only in the US South during the 1960s?",
        options: [
          "Northern and Western cities enforced severe de facto housing and job divides",
          "Northern states passed strict Jim Crow railway laws throughout the 1960s",
          "California and Michigan banned Black citizens from registering to vote",
          "Southern states experienced urban riots long before Northern cities did",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish written Southern *de jure* statutes from lived Northern/Western *de facto* barriers in Watts, Newark, and Detroit.",
        ],
        explanation:
          "Although Northern and Western cities lacked written Jim Crow signs, severe **de facto segregation** in housing, underfunded schools, unemployment, and harsh policing fuelled major uprisings in **Watts (1965)**, **Newark**, and **Detroit (1967)**. A common trap is confusing Northern *de facto* segregation with written Jim Crow statutes or voting bans.",
      },
      {
        id: "us-civil-rights-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "A student writes: 'Malcolm X simply told Black Americans to attack white people and never changed his mind.' Which pair of facts refutes this stereotype?",
        options: [
          "He led the Greensboro sit-ins and co-founded SCLC alongside MLK Jr.",
          "He served as US Attorney General and passed the 1968 Fair Housing Act",
          "He preached self-defence against attacks and embraced multiracial allies after Hajj",
          "He drafted the Southern Manifesto and opposed Black cultural pride",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish *self-defence* from unprovoked aggression.",
          "Remember what changed after his April 1964 pilgrimage to Mecca.",
        ],
        explanation:
          "Malcolm X championed **self-defence ('by any means necessary')** against racist violence—not unprovoked attacks—and, after breaking with the Nation of Islam (March 1964) and making his **Hajj to Mecca** (April 1964), welcomed **multiracial alliances** against racism. Reducing him to a static caricature of violence is a frequent Year 9 exam error.",
      },
      {
        id: "us-civil-rights-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "malcolm-x-black-power",
        question: "Using NOP (Nature, Origin, Purpose), why must a historian read a 1968 FBI memorandum labelling the Black Panthers 'solely a violent terrorist gang' with serious caution?",
        options: [
          "The FBI's COINTELPRO aimed to destroy them, omitting Free Breakfast clinics",
          "FBI Director J. Edgar Hoover knew nothing about events inside Oakland",
          "The Black Panther Party had already dissolved completely before 1966",
          "FBI records from 1968 never mentioned armed patrols or police shootouts",
        ],
        answerIndex: 0,
        hints: [
          "Think about the *Origin* (J. Edgar Hoover's FBI) and *Purpose* (COINTELPRO covert disruption).",
          "What major half of the Panthers' work does the label 'solely a violent gang' leave out?",
        ],
        explanation:
          "Because the FBI ran secret **COINTELPRO** operations specifically designed to infiltrate and crush the Black Panthers, internal FBI memos deliberately painted them solely as violent extremists while hiding their **Ten-Point Program**, **Free Breakfast for Children**, and medical clinics. Ignoring source purpose leads students to repeat one-sided Cold War propaganda.",
      },
      {
        id: "us-civil-rights-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "How did Richard Nixon's 1968 presidential victory on a 'law and order' platform reflect the political limits of the Civil Rights Movement?",
        options: [
          "It showed Northern and Southern voters unanimously demanded school busing",
          "It confirmed that urban poverty and housing divides had ended nationwide",
          "It revealed Congress had repealed the 1964 Civil Rights Act that spring",
          "It showed white backlash against riots and militancy slowed federal reform",
        ],
        answerIndex: 3,
        hints: [
          "Connect urban uprisings (Watts 1965, Detroit 1967) and militant headlines with moderate white voter anxiety.",
          "Remember the terms 'white backlash' and 'Southern Strategy'.",
        ],
        explanation:
          "Alarmed by televised urban riots, militant slogans, and battles over school busing, many white voters backed **Richard Nixon's 1968 'law and order' campaign**—showing how **white backlash** slowed federal momentum for economic and housing equality. A common trap claims the 1964 Act was repealed rather than noting a shift in political priorities.",
      },
      {
        id: "us-civil-rights-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "malcolm-x-black-power",
        question: "Which conclusion would earn the highest Year 9 History band on the essay question: 'How far had the US Civil Rights Movement succeeded by 1968?'",
        options: [
          "It succeeded totally because the 1964 and 1965 Acts ended all racism forever",
          "It won huge de jure legal and voting gains yet left deep de facto economic divides",
          "It failed completely because Brown v. Board never changed any US laws",
          "It succeeded solely in Northern ghettos while Jim Crow stayed legal in the South",
        ],
        answerIndex: 1,
        hints: [
          "Remember the top-band essay strategy: split your final judgement into *legal/political* versus *economic/social* outcomes.",
          "Avoid simplistic 'total success' or 'total failure' claims.",
        ],
        explanation:
          "Top-band Year 9 judgements distinguish clearly between monumental **de jure legal and political triumphs** (ending Jim Crow in 1964, transforming Southern voting in 1965, passing the 1968 Fair Housing Act) and persistent **de facto economic and housing inequalities** (~3× Black poverty rate, Kerner Commission warnings). One-sided 'total success' or 'total failure' verdicts always cap exam marks.",
      },
    ],
  },
];
