import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "anti-apartheid-south-africa-p3",
    title: "Written Paper 3 — Apartheid Architecture, Early Resistance & Soweto (1948–1977)",
    questions: [
      {
        id: "anti-apartheid-south-africa-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "apartheid-system-1948",
        marks: 2,
        question:
          "Distinguish between **'petty apartheid'** and **'grand apartheid'** after 1948, citing one specific apartheid statute to illustrate each.",
        hints: [
          "Link everyday public spaces (benches, beaches, buses, toilets) to the 1953 law that segregated amenities.",
          "Link structural territorial, labour, and political exclusion to a pillar law such as Group Areas (1950), Pass Laws (1952), or Bantustans (1959).",
        ],
        modelAnswer:
          "Everyday segregation of public spaces—including beaches, buses, benches, hospitals, and toilets—was enforced under the 1953 Reservation of Separate Amenities Act to maintain daily racial hierarchy. By contrast, structural territorial, economic, and political exclusion reshaped where Black citizens could live, work, and vote through laws such as the 1950 Group Areas Act (uprooting hundreds of thousands of people) and the 1959 Bantu Self-Government Act (assigning ~70%+ Black citizens to ten Bantustans on 13% of the land).",
        markScheme: [
          {
            point:
              "Defines petty apartheid (everyday segregation of beaches, buses, benches, hospitals, toilets) and names the 1953 Reservation of Separate Amenities Act.",
            keywords: ["separate amenities", "amenities", "beaches", "benches", "buses", "everyday"],
          },
          {
            point:
              "Defines grand apartheid (structural exclusion over land, labour, citizenship, and voting) and names a relevant pillar statute (Group Areas 1950, Pass Laws 1952, or Bantustans / Bantu Self-Government 1959).",
            keywords: ["group areas", "bantustans", "bantu self-government", "pass laws", "citizenship", "territorial"],
          },
        ],
        commonError:
          "Describing petty apartheid as 'unimportant' or 'short-lived', or failing to name a concrete statute for each half of the system.",
      },
      {
        id: "anti-apartheid-south-africa-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "apartheid-system-1948",
        marks: 2,
        question:
          "Explain how the **Population Registration Act (1950)**, the **Prohibition of Mixed Marriages Act (1949)**, and the **Immorality Amendment Act (1950)** intruded into private family life under apartheid.",
        hints: [
          "Recall the four racial categories assigned at birth and what arbitrary classification tests did to mixed-heritage households.",
          "Explain what the 1949 and 1950 relationship statutes made illegal.",
        ],
        modelAnswer:
          "First, birth classification sorted every citizen into White, Coloured, Indian/Asian, or Black (Bantu) categories using arbitrary tests that tore mixed-heritage families apart into different housing zones and legal statuses. Second, the 1949 and 1950 statutes criminalised interracial marriages and personal relationships across racial boundaries, policing even intimate private life.",
        markScheme: [
          {
            point:
              "Explains birth classification into White, Coloured, Indian/Asian, or Black (Bantu) via arbitrary tests tearing mixed-heritage families apart.",
            keywords: ["coloured", "arbitrary", "mixed-heritage", "tore", "bantu", "four"],
          },
          {
            point:
              "Explains that the 1949 Mixed Marriages Act and 1950 Immorality Amendment Act criminalised interracial marriages and sexual relationships.",
            keywords: ["criminalised", "interracial", "relationships", "illegal", "boundaries", "intimate"],
          },
        ],
        commonError:
          "Writing vaguely that these laws 'stopped people from being friends' without naming the four racial categories, arbitrary tests splitting mixed-heritage families, or the criminalisation of interracial marriage.",
      },
      {
        id: "anti-apartheid-south-africa-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "apartheid-system-1948",
        marks: 3,
        question:
          "Explain why **grand apartheid** contained a fundamental economic contradiction from the 1950s onward, using the **Pass Laws** and urban townships to support your answer.",
        hints: [
          "Contrast what apartheid ideologues wanted territorially (13% Bantustans vs 87% white South Africa) with what white-owned mines, farms, and factories actually needed.",
          "Explain how the 1952 dompas tried to manage migrant labour—and why huge permanent townships like Soweto still grew beside white cities.",
        ],
        modelAnswer:
          "Apartheid ideologues aimed for total racial separation by assigning over 70% of the population to ten impoverished rural Bantustans covering just 13% of the land while reserving 87% for whites. Yet white-owned gold mines, farms, factories, and homes depended completely on millions of cheap Black workers inside white cities. Although the 1952 dompas reference-book system arrested hundreds of thousands annually to treat Black workers as temporary migrants, massive urban settlements like Soweto grew permanently beside Johannesburg—creating the urban workforce and youth who eventually broke the regime.",
        markScheme: [
          {
            point:
              "States apartheid's ideological aim of total territorial separation (~70%+ Black majority assigned to 13% rural Bantustans vs 87% white land).",
            keywords: ["13%", "87%", "bantustans", "separation", "homelands", "ideologues"],
          },
          {
            point:
              "Identifies the white economy's structural dependence on millions of cheap Black workers in mines, farms, and factories.",
            keywords: ["mines", "factories", "cheap", "depended", "workers", "labour"],
          },
          {
            point:
              "Explains how the dompas system tried to police temporary migrant labour (arresting hundreds of thousands annually), yet huge permanent settlements like Soweto grew anyway and later powered resistance.",
            keywords: ["dompas", "migrants", "soweto", "arrested", "permanent", "johannesburg"],
          },
        ],
        commonError:
          "Explaining only that the Pass Laws were harsh without showing the tension between *ideological racial separation* and *economic reliance on Black urban labour*.",
      },
      {
        id: "anti-apartheid-south-africa-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "sharpeville-armed-struggle",
        marks: 3,
        question:
          "Explain how the **ANC Youth League** transformed anti-apartheid tactics during the 1950s, illustrating your answer with TWO major peaceful actions between 1952 and 1956.",
        hints: [
          "Name key Youth League figures (Nelson Mandela, Oliver Tambo, Walter Sisulu) and contrast their approach with earlier polite petitions.",
          "Give specific details for two campaigns from 1952 (Defiance Campaign), 1955 (Freedom Charter at Kliptown), or 1956 (Women's March to Pretoria).",
        ],
        modelAnswer:
          "Energised by Nelson Mandela, Oliver Tambo, and Walter Sisulu, the Youth League pushed the ANC away from polite petitions toward mass, multiracial non-violent civil disobedience partly inspired by Gandhi. First, in the 1952 Defiance Campaign organised jointly with the South African Indian Congress, over 8,000 volunteers deliberately broke petty apartheid laws to fill jails peacefully, lifting ANC membership from roughly 7,000 to 100,000. Second, on 26 June 1955, around 3,000 multiracial delegates met at Kliptown to adopt the Freedom Charter declaring 'South Africa belongs to all who live in it, black and white' (followed by ~20,000 women marching to Pretoria's Union Buildings on 9 August 1956 against pass laws for women).",
        markScheme: [
          {
            point:
              "Explains the tactical shift driven by Youth League leaders (Mandela, Tambo, Sisulu) from polite petitions to mass multiracial non-violent civil disobedience.",
            keywords: ["petitions", "mandela", "tambo", "sisulu", "civil disobedience", "multiracial"],
          },
          {
            point:
              "Describes a first 1952–56 peaceful campaign with concrete evidence (e.g., 1952 Defiance Campaign with South African Indian Congress, 8,000 volunteers, ANC membership rising from ~7,000 to ~100,000).",
            keywords: ["defiance", "8,000", "100,000", "indian congress", "jails", "7,000"],
          },
          {
            point:
              "Describes a second distinct 1952–56 peaceful action with concrete evidence (e.g., 1955 Kliptown Freedom Charter — 'belongs to all who live in it' — or 1956 Women's March of 20,000 women to Pretoria's Union Buildings).",
            keywords: ["freedom charter", "kliptown", "belongs to all", "women's march", "20,000", "union buildings"],
          },
        ],
        commonError:
          "Anachronistically claiming the Youth League launched armed MK sabotage during the 1950s—MK was only co-founded in December 1961 after Sharpeville.",
      },
      {
        id: "anti-apartheid-south-africa-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "sharpeville-armed-struggle",
        marks: 3,
        question:
          "Explain why **Robert Sobukwe** launched the **Pan Africanist Congress (PAC)** in 1959 and describe how the PAC's March 1960 campaign unfolded at Sharpeville.",
        hints: [
          "Contrast Sobukwe's Africanist stance with the ANC's multiracial Freedom Charter coalition.",
          "Describe the peaceful pass-law tactic used outside Sharpeville police station on 21 March 1960 and the exact scale of police violence.",
        ],
        modelAnswer:
          "Breaking away from the ANC in 1959, Sobukwe formed a new party favouring a strictly Africanist stance rather than the ANC's multiracial Freedom Charter alliance. On 21 March 1960, his organisation staged a peaceful anti-pass protest in which unarmed Black citizens gathered outside the local police station without their passbooks, inviting mass arrest to clog the system. Panicked police opened fire with automatic rifles on the unarmed crowd, killing 69 people (including children) and wounding roughly 180—most shot in the back while fleeing.",
        markScheme: [
          {
            point:
              "Explains Sobukwe's 1959 breakaway from the ANC in favour of an Africanist stance over the ANC's multiracial Freedom Charter alliance.",
            keywords: ["breakaway", "breaking away", "multiracial", "freedom charter", "split", "stance"],
          },
          {
            point:
              "Describes the peaceful 21 March 1960 anti-pass tactic (unarmed citizens gathering outside the police station without passbooks inviting arrest).",
            keywords: ["21 march", "passbooks", "inviting", "unarmed", "police station", "anti-pass"],
          },
          {
            point:
              "Details the police shooting: automatic rifles killing 69 people (including children) and wounding ~180, mostly shot in the back while fleeing.",
            keywords: ["69", "180", "back", "fleeing", "automatic", "rifles"],
          },
        ],
        commonError:
          "Wrongly crediting the ANC with organising the Sharpeville protest, or confusing Sharpeville's 1960 anti-pass protest with the 1976 Soweto student uprising.",
      },
      {
        id: "anti-apartheid-south-africa-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "sharpeville-armed-struggle",
        marks: 4,
        question:
          "After the **1963–64 Rivonia Trial** smashed MK's internal command, explain how **Oliver Tambo** abroad and imprisoned leaders on **Robben Island** kept the anti-apartheid cause alive.",
        hints: [
          "State briefly who was arrested at Liliesleaf Farm (July 1963) and why internal resistance went quiet in the late 1960s.",
          "Explain Tambo's three-decade exile role (from Lusaka and London) alongside Mandela's global symbolism and secret education inside prison ('Robben Island University').",
        ],
        modelAnswer:
          "Following the July 1963 Liliesleaf Farm raid, Walter Sisulu, Govan Mbeki, Ahmed Kathrada, Denis Goldberg, and Nelson Mandela received life sentences in June 1964, temporarily crushing organised internal opposition during the silent late 1960s. Outside South Africa, however, Mandela's former law partner escaped abroad in 1960 and led the ANC in exile from Lusaka and London for nearly three decades, lobbying foreign governments, the UN, and global activists for sanctions. Meanwhile, Mandela's courtroom 'I am Prepared to Die' speech turned his 27-year imprisonment into a towering moral symbol fueling worldwide 'Free Nelson Mandela' campaigns. Inside the island prison itself—where Mandela broke limestone for 18 years—jailed leaders secretly educated comrades in 'Robben Island University' and preserved unified ANC discipline until negotiations began.",
        markScheme: [
          {
            point:
              "Contextualises the Rivonia blow: July 1963 Liliesleaf Farm raid and June 1964 life sentences for Mandela, Sisulu, Mbeki, Kathrada, and Goldberg silencing internal organisation in the late 1960s.",
            keywords: ["liliesleaf", "sisulu", "life sentences", "late 1960s", "mbeki", "kathrada"],
          },
          {
            point:
              "Explains Oliver Tambo's exile role: escaped in 1960 and ran the ANC abroad (Lusaka and London) lobbying foreign governments, the UN, and global groups for sanctions.",
            keywords: ["exile", "lusaka", "london", "lobbying", "sanctions", "escaped"],
          },
          {
            point:
              "Explains Mandela's global moral symbolism: his 'I am Prepared to Die' speech turned his 27-year jail term into an international 'Free Nelson Mandela' rallying emblem.",
            keywords: ["prepared to die", "symbol", "27", "free nelson mandela", "moral", "courtroom"],
          },
          {
            point:
              "Explains Robben Island internal resilience: over 18 years breaking limestone, prisoners secretly educated comrades ('Robben Island University') and kept unified leadership intact.",
            keywords: ["18", "limestone", "university", "educated", "discipline", "unified"],
          },
        ],
        commonError:
          "Writing a 'Great Man' answer focusing only on Nelson Mandela while ignoring Oliver Tambo's three-decade leadership in exile and the collective solidarity of Sisulu, Kathrada, and Mbeki.",
      },
      {
        id: "anti-apartheid-south-africa-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "soweto-1976-sanctions",
        marks: 3,
        question:
          "Explain what **Steve Biko** meant by declaring *'The most potent weapon in the hands of the oppressor is the mind of the oppressed,'* and describe TWO practical ways the **Black Consciousness Movement** acted on this message.",
        hints: [
          "Connect psychological inferiority and pride to the influence of Malcolm X and US Black Power.",
          "For practical actions, think about how Biko defined 'Black' politically across groups AND what grassroots projects SASO/BCM built.",
        ],
        modelAnswer:
          "Echoing Malcolm X and US Black Power, this famous statement meant that apartheid depended not only on police and statutes, but on convincing Black people to accept psychological inferiority—so mental liberation and pride had to come first. Practically, Biko and the South African Students' Organisation (SASO) first defined 'Black' politically to unite African, Coloured, and Indian South Africans together, directly challenging apartheid's divide-and-rule labels. Second, they built self-reliant grassroots programmes such as community clinics to prove Black communities could lead their own uplift without white paternalism (before Biko was beaten to death in police custody in September 1977).",
        markScheme: [
          {
            point:
              "Explains psychological liberation: apartheid relied on mental inferiority, so rebuilding Black pride and self-belief (echoing Malcolm X / Black Power) was essential for freedom.",
            keywords: ["inferiority", "psychological", "pride", "malcolm x", "black power", "mental"],
          },
          {
            point:
              "Practical action 1: united African, Coloured, and Indian South Africans politically under one proud 'Black' identity (via SASO/BCM) to defeat apartheid's divide-and-rule.",
            keywords: ["coloured", "indian", "saso", "unite", "divide-and-rule", "solidarity"],
          },
          {
            point:
              "Practical action 2: established self-reliant community projects such as community clinics without white paternalism.",
            keywords: ["clinics", "self-reliant", "self-reliance", "community", "paternalism", "grassroots"],
          },
        ],
        commonError:
          "Confusing Steve Biko's psychological and community-based Black Consciousness Movement with MK's armed sabotage wing, or forgetting that he united African, Coloured, and Indian South Africans.",
      },
      {
        id: "anti-apartheid-south-africa-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sharpeville-armed-struggle",
        marks: 4,
        question:
          "Using NOP (Nature, Origin, Purpose) and contextual knowledge, evaluate how useful the **1955 Freedom Charter** (*'South Africa belongs to all who live in it, black and white'*) is to a historian investigating 1950s anti-apartheid resistance.",
        hints: [
          "Identify Nature and Origin (a primary democratic manifesto adopted on 26 June 1955 at the Congress of the People in Kliptown by ~3,000 multiracial delegates).",
          "Explain Purpose and usefulness (shows non-racial goals of the ANC alliance and explains why the state launched the 1956–61 Treason Trial).",
          "Add a thoughtful limitation (e.g., represents idealised goals rather than total unity—Robert Sobukwe's PAC split in 1959 over Africanism—so cross-referencing is needed).",
        ],
        modelAnswer:
          "Adopted on 26 June 1955 at the Congress of the People in Kliptown by roughly 3,000 delegates of all races, this primary manifesto aimed to unite anti-apartheid groups around a shared vision of a non-racial democratic state. It is highly useful because it proves directly that 1950s ANC-led opposition pursued peaceful, inclusive multiracial democracy rather than anti-white revenge, and explains why the alarmed regime charged 156 leaders in the five-year Treason Trial (1956–61). However, its usefulness is limited because a public manifesto presents idealised consensus rather than every disagreement—by 1959 Robert Sobukwe's Pan Africanist Congress broke away favouring an Africanist stance, and the document itself repealed no laws—so historians must cross-reference it with PAC records and state archives.",
        markScheme: [
          {
            point:
              "Accurately identifies Nature and Origin (primary political manifesto adopted 26 June 1955 at the Congress of the People in Kliptown by ~3,000 multiracial delegates).",
            keywords: ["kliptown", "26 june", "3,000", "congress of the people", "manifesto", "primary"],
          },
          {
            point:
              "Explains Purpose (to rally all racial groups behind a shared non-racial democratic blueprint opposing apartheid).",
            keywords: ["non-racial", "democratic", "unite", "blueprint", "vision", "inclusive"],
          },
          {
            point:
              "Explains high usefulness with contextual knowledge (evidences peaceful multiracial 1950s aims and explains why Pretoria launched the 1956–61 Treason Trial of 156 leaders).",
            keywords: ["treason trial", "156", "revenge", "peaceful", "1956"],
          },
          {
            point:
              "Identifies a balanced limitation and suggests cross-referencing (idealised unity overlooks the 1959 PAC Africanist split under Sobukwe and repealed no laws; cross-reference with PAC/state sources).",
            keywords: ["sobukwe", "pac", "africanist", "cross-reference", "limitation", "archives"],
          },
        ],
        commonError:
          "Simply quoting the Charter and calling it 'very useful because it is a primary source' without analysing Origin, Purpose, the Treason Trial context, and the limitation of the 1959 PAC split.",
      },
      {
        id: "anti-apartheid-south-africa-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "soweto-1976-sanctions",
        marks: 4,
        question:
          "Explain how the **16 June 1976 Soweto Uprising** reshaped the anti-apartheid struggle by analysing its immediate trigger, global media impact, effect on exiled resistance, and 1977 international response.",
        hints: [
          "Trigger: compulsory Afrikaans teaching of mathematics and social studies on top of overcrowded Bantu Education schools.",
          "Media & toll: Sam Nzima's photograph of dying 12-year-old Hector Pieterson (carried by Mbuyisa Makhubo) and 500–700 nationwide deaths.",
          "Exile & 1977 response: youth fleeing across borders to join MK, plus the 1977 UN mandatory arms embargo and Commonwealth Gleneagles sporting boycott.",
        ],
        modelAnswer:
          "First, the immediate spark came when 15,000–20,000 pupils marched peacefully against a decree forcing mathematics and social studies in overcrowded Bantu Education schools to be taught in Afrikaans ('the language of the oppressor'). Second, when police opened fire, Sam Nzima's haunting photograph of Mbuyisa Makhubo carrying dying 12-year-old Hector Pieterson flashed onto front pages worldwide as nationwide protests left an estimated 500–700 dead over following months. Third, police brutality radicalised an entire generation, breaking the late-1960s quiet as thousands of angry youth fled across borders to join and revitalise MK in exile. Fourth, global horror at shootings of schoolchildren drove the United Nations to impose a mandatory arms embargo in 1977 and accelerated the Commonwealth's 1977 Gleneagles sporting boycott.",
        markScheme: [
          {
            point:
              "Explains immediate trigger: 15,000–20,000 pupils marched against compulsory Afrikaans for mathematics and social studies in underfunded Bantu Education schools.",
            keywords: ["afrikaans", "mathematics", "social studies", "bantu education", "15,000", "20,000"],
          },
          {
            point:
              "Explains global media impact and scale: Sam Nzima's photo of dying 12-year-old Hector Pieterson (carried by Mbuyisa Makhubo) shocked front pages worldwide as ~500–700 died nationwide.",
            keywords: ["pieterson", "nzima", "makhubo", "photograph", "500", "700", "front pages"],
          },
          {
            point:
              "Explains effect on exiled resistance: broke the silent 1960s lull as thousands of radicalised youth fled across borders to join MK.",
            keywords: ["mk", "borders", "fled", "revitalise", "generation", "thousands"],
          },
          {
            point:
              "Explains 1977 international response: mandatory UN arms embargo and Commonwealth Gleneagles Agreement sporting boycott.",
            keywords: ["arms embargo", "mandatory", "gleneagles", "commonwealth", "sporting"],
          },
        ],
        commonError:
          "Stopping after describing the 16 June march and Hector Pieterson without linking Soweto to youth recruitment into MK and the specific 1977 UN arms embargo and Gleneagles boycott.",
      },
      {
        id: "anti-apartheid-south-africa-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sharpeville-armed-struggle",
        marks: 5,
        question:
          "*'The Sharpeville Massacre of 21 March 1960 damaged the apartheid state more than it damaged the anti-apartheid movement.'* How far do you agree with this judgement? Weigh evidence on both sides before reaching a conclusion.",
        hints: [
          "Weigh short-term harm to resistance: 69 unarmed protesters killed, State of Emergency, banning of ANC & PAC, and eventual Rivonia arrests silencing internal action in the late 1960s.",
          "Weigh immediate & long-term harm to Pretoria: shocking photos causing early capital flight, UN condemnation, 1961 Commonwealth exit, plus forcing resistance into MK sabotage and Oliver Tambo's exile campaign.",
          "Deliver a clear judgement distinguishing short-term tactical loss from long-term strategic and moral turning point.",
        ],
        modelAnswer:
          "In the short term, the crackdown inflicted devastating damage on internal resistance: police shot 69 unarmed PAC demonstrators (wounding ~180), Pretoria imposed a State of Emergency and banned both the ANC and PAC, and the resulting underground struggle led to the 1963–64 Rivonia life sentences that largely silenced internal organisation through the late 1960s. Yet the shootings also inflicted severe diplomatic and financial injury on Pretoria: global newspaper photos of fleeing victims sparked immediate foreign capital flight, UN condemnation, and South Africa's withdrawal from the Commonwealth in 1961. Moreover, shutting down legal peaceful protest backfired strategically by convincing Nelson Mandela to co-found Umkhonto we Sizwe (MK) in December 1961 for infrastructure sabotage while Oliver Tambo escaped abroad to build international sanctions campaigns. Comparing these timeframes shows a sharp contrast: Pretoria gained temporary internal control during the 1960s, but permanently lost global moral legitimacy. Therefore, I largely agree over the long term: although resistance suffered crippling immediate repression, 1960 planted the diplomatic isolation and global anti-apartheid movement that eventually helped topple the regime.",
        markScheme: [
          {
            point:
              "Evidences heavy short-term damage to the anti-apartheid movement (69 killed, State of Emergency, banning of ANC & PAC, leading toward Rivonia and late-1960s internal silence).",
            keywords: ["69", "banned", "state of emergency", "rivonia", "late 1960s", "short term"],
          },
          {
            point:
              "Evidences immediate diplomatic and economic damage to Pretoria (global photos, early capital flight, UN condemnation, 1961 Commonwealth withdrawal).",
            keywords: ["capital flight", "commonwealth", "1961", "condemnation", "photographs", "photos"],
          },
          {
            point:
              "Explains strategic shift triggered by closing legal opposition (Mandela co-founding MK sabotage in December 1961; Oliver Tambo lobbying globally in exile).",
            keywords: ["mk", "umkhonto", "sabotage", "tambo", "exile", "backfired"],
          },
          {
            point:
              "Explicitly compares short-term state control against long-term moral and diplomatic isolation.",
            keywords: ["timeframes", "legitimacy", "contrast", "temporary", "long term", "isolation"],
          },
          {
            point:
              "Delivers a clear, substantiated overall judgement directly answering 'How far do you agree?'.",
            keywords: ["largely agree", "partially agree", "therefore", "overall", "planted"],
          },
        ],
        commonError:
          "Arguing only one side ('it hurt Black protesters more because 69 died') without weighing capital flight, the 1961 Commonwealth exit, and the long-term moral isolation of apartheid.",
      },
    ],
  },
  {
    id: "anti-apartheid-south-africa-p4",
    title: "Written Paper 4 — Township Revolt, Global Pressure, Negotiation & Legacy (1980–1998)",
    questions: [
      {
        id: "anti-apartheid-south-africa-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "soweto-1976-sanctions",
        marks: 2,
        question:
          "Explain how **P.W. Botha's 'Total Strategy'** in the 1980s combined cosmetic reform with harsh repression, citing one concrete example of each.",
        hints: [
          "For cosmetic reform, name the 1983 parliamentary structure that still excluded the ~75% Black majority (or relaxing minor petty apartheid rules).",
          "For harsh repression, name the emergency security powers imposed between 1985 and 1990.",
        ],
        modelAnswer:
          "On one hand, the regime introduced minor cosmetic changes—most notably the 1983 Tricameral Parliament, which created limited chambers for Coloured and Indian voters while still completely excluding the ~75% Black majority (alongside relaxing a few petty apartheid rules). On the other hand, it enforced brutal States of Emergency from 1985 to 1990 to detain activists and crush township protests by force.",
        markScheme: [
          {
            point:
              "Gives a concrete cosmetic reform (1983 Tricameral Parliament giving limited chambers to Coloured and Indian voters while excluding the ~75% Black majority, or relaxing minor petty apartheid rules).",
            keywords: ["tricameral", "1983", "coloured", "indian", "75%", "petty apartheid"],
          },
          {
            point:
              "Gives a concrete repressive security measure (harsh States of Emergency between 1985 and 1990 crushing township unrest).",
            keywords: ["states of emergency", "state of emergency", "1985", "1990", "force", "detain"],
          },
        ],
        commonError:
          "Claiming Botha granted genuine voting rights to all South Africans in 1983, or describing only the States of Emergency without explaining the cosmetic side of his strategy.",
      },
      {
        id: "anti-apartheid-south-africa-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "end-of-apartheid-1994",
        marks: 2,
        question:
          "Identify TWO concrete political or legal steps taken in South Africa between **February 1990** and **December 1991** that dismantled core barriers to multiracial democracy.",
        hints: [
          "Recall F.W. de Klerk's 2 February 1990 speech and Nelson Mandela's release nine days later.",
          "Recall the 1991 repeal of key apartheid statutes and the opening of multiparty CODESA talks.",
        ],
        modelAnswer:
          "First, on 2 February 1990 President F.W. de Klerk unbanned the ANC, PAC, and South African Communist Party (SACP), followed nine days later by Nelson Mandela walking free from Victor Verster Prison on 11 February 1990 after 27 years. Second, in 1991 Parliament repealed foundational apartheid laws—the Population Registration Act, Group Areas Act, and Land Acts—while multiparty CODESA negotiations opened to design an interim democratic constitution.",
        markScheme: [
          {
            point:
              "Identifies a 1990 breakthrough (2 February 1990 unbanning of ANC, PAC, and SACP OR 11 February 1990 release of Nelson Mandela from Victor Verster Prison after 27 years).",
            keywords: ["unbanned", "anc", "pac", "sacp", "victor verster", "11 february", "27"],
          },
          {
            point:
              "Identifies a 1991 legal/negotiating step (repeal of Population Registration, Group Areas, and Land Acts OR start of CODESA multiparty talks).",
            keywords: ["repealed", "population registration", "group areas", "land acts", "codesa", "interim"],
          },
        ],
        commonError:
          "Listing the April 1994 elections or the 1995 TRC, which occurred outside the requested February 1990–December 1991 window.",
      },
      {
        id: "anti-apartheid-south-africa-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "soweto-1976-sanctions",
        marks: 3,
        question:
          "Explain why **P.W. Botha's 1983 Tricameral Parliament** and **1985–90 States of Emergency** backfired inside South Africa, citing the roles of the **UDF**, **COSATU**, and **Archbishop Desmond Tutu**.",
        hints: [
          "Show how excluding the ~75% Black majority united 400+ civic, church, student, and community groups inside the UDF.",
          "Explain how COSATU's worker action hit business profits and how Desmond Tutu's 1984 Nobel Peace Prize amplified moral and sanctions pressure.",
        ],
        modelAnswer:
          "Because excluding the ~75% Black majority exposed the 1983 parliament as cosmetic divide-and-rule, over 400 non-racial civic, church, student, and community groups united in the United Democratic Front to run rent, school, and consumer boycotts that crippled local councils. From 1985, the Congress of South African Trade Unions mobilised Black mine and factory workers in nationwide stay-aways and strikes that paralysed profits and kept townships ungovernable despite harsh emergency crackdowns. Meanwhile, awarded the 1984 Nobel Peace Prize, the Anglican Archbishop of Cape Town used his global moral standing to defend peaceful resistance and campaign fearlessly for international economic sanctions.",
        markScheme: [
          {
            point:
              "Explains how excluding the ~75% Black majority sparked the 400+-group non-racial UDF launching rent, school, and consumer boycotts.",
            keywords: ["400", "rent", "consumer", "school", "boycotts", "75%", "divide-and-rule"],
          },
          {
            point:
              "Explains how COSATU (founded 1985) organised nationwide mine/factory strikes and stay-aways paralysing profits and making townships ungovernable.",
            keywords: ["stay-aways", "strikes", "mine", "profits", "ungovernable", "trade unions"],
          },
          {
            point:
              "Explains Archbishop Desmond Tutu's role (1984 Nobel Peace Prize, fearless defence of peaceful resistance and global campaign for economic sanctions).",
            keywords: ["1984", "nobel", "sanctions", "moral", "peaceful", "anglican"],
          },
        ],
        commonError:
          "Mentioning the names UDF, COSATU, and Tutu without specifying their concrete methods (rent/consumer boycotts, nationwide mine stay-aways, and 1984 Nobel-backed sanctions advocacy).",
      },
      {
        id: "anti-apartheid-south-africa-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "soweto-1976-sanctions",
        marks: 3,
        question:
          "Explain the 1980s debate over **economic sanctions** between Western conservative leaders (**Margaret Thatcher** and **Ronald Reagan**) and **Archbishop Desmond Tutu**, and explain how the **US Congress** responded in 1986.",
        hints: [
          "State why Thatcher and Reagan initially opposed strict sanctions (their claim about Black workers and 'constructive engagement').",
          "Explain Tutu's and the ANC's counter-argument about short-term pain versus permanent oppression.",
          "Describe the dramatic 1986 vote in Washington overriding a presidential veto.",
        ],
        modelAnswer:
          "Conservative Western leaders initially opposed strict trade bans—favouring 'constructive engagement'—arguing that slowing South Africa's economy would cause job losses hurting Black South African workers. In reply, the Cape Town Archbishop and the ANC insisted that Black citizens were already suffering daily under apartheid and would gladly endure short-term hardship to hasten freedom, since financial pressure squeezed white business owners and Pretoria's treasury. Driven by outrage over Botha's State of Emergency and relentless campus and civic campaigning, a bipartisan two-thirds majority of lawmakers in October 1986 overrode Reagan's veto to enact the Comprehensive Anti-Apartheid Act.",
        markScheme: [
          {
            point:
              "Explains Thatcher's and Reagan's anti-sanctions stance ('constructive engagement', claiming sanctions would hurt Black workers with job losses).",
            keywords: ["constructive engagement", "job losses", "black workers", "hurt", "opposed"],
          },
          {
            point:
              "Explains Tutu's and the ANC's rebuttal (short-term hardship preferable to permanent oppression; sanctions squeezed white elites and state finances).",
            keywords: ["short-term", "hardship", "suffering", "permanent", "white business", "treasury"],
          },
          {
            point:
              "Explains the 1986 Congressional response (bipartisan two-thirds majority overrode Reagan's veto to pass the Comprehensive Anti-Apartheid Act).",
            keywords: ["overrode", "veto", "bipartisan", "two-thirds", "comprehensive anti-apartheid act", "october"],
          },
        ],
        commonError:
          "Assuming the US government backed sanctions unanimously under President Reagan, instead of explaining that Congress had to override Reagan's veto in 1986.",
      },
      {
        id: "anti-apartheid-south-africa-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "soweto-1976-sanctions",
        marks: 3,
        question:
          "Explain the causal feedback loop linking **1984–85 township unrest**, **P.W. Botha's August 1985 'Rubicon Speech'**, and **South Africa's international financial crisis**.",
        hints: [
          "Step 1: How did UDF boycotts, COSATU strikes, and televised States of Emergency look to international lenders?",
          "Step 2: What had investors expected in August 1985, and what did Botha actually say?",
          "Step 3: Name the major New York bank that refused to roll over loans and trace what happened to the Rand and white South African business leaders.",
        ],
        modelAnswer:
          "First, relentless UDF boycotts, COSATU worker strikes, and televised State of Emergency brutality convinced foreign lenders that minority rule made South Africa politically unstable and financially dangerous. Second, diplomats and markets had expected major concessions in Botha's August 1985 address, yet his defiant refusal to reform or free Mandela destroyed remaining investor confidence. Third, Chase Manhattan Bank's late-July refusal to roll over South African loans was followed rapidly by other foreign banks and corporate disinvestment by Barclays, IBM, and General Motors—crashing the Rand, triggering a debt freeze, and prompting white South African business executives to fly to Lusaka to urge negotiated reform with the ANC.",
        markScheme: [
          {
            point:
              "Explains how internal township unrest (UDF/COSATU and televised States of Emergency) frightened foreign lenders into viewing South Africa as high-risk.",
            keywords: ["udf", "cosatu", "televised", "unstable", "risk", "lenders"],
          },
          {
            point:
              "Explains how Botha's defiant refusal to reform in his August 1985 address dashed market expectations and destroyed confidence.",
            keywords: ["defiant", "refusal", "confidence", "expected", "concessions", "reforms"],
          },
          {
            point:
              "Traces the financial fallout: Chase Manhattan Bank refusing to roll over loans, Rand collapse/debt freeze, corporate disinvestment (Barclays/IBM/GM), and white business leaders flying to Lusaka to urge talks.",
            keywords: ["chase manhattan", "roll over", "rand", "debt", "disinvestment", "lusaka"],
          },
        ],
        commonError:
          "Treating the 1985 banking crisis as an isolated external event without showing how internal township resistance and Botha's defiant speech directly triggered Chase Manhattan's loan freeze.",
      },
      {
        id: "anti-apartheid-south-africa-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "end-of-apartheid-1994",
        marks: 4,
        question:
          "Explain how the **fall of the Berlin Wall (November 1989)** altered the strategic position of BOTH the **National Party government** and the **ANC**, helping trigger F.W. de Klerk's February 1990 announcement.",
        hints: [
          "Think about how Pretoria had justified apartheid to the United States and Britain during the Cold War—and what disappeared when Soviet power collapsed.",
          "Think about where the ANC/MK got weapons before 1989, and why de Klerk saw a narrow negotiating window alongside economic crisis and ungovernable townships.",
        ],
        modelAnswer:
          "For decades, Pretoria had shielded apartheid from full Western hostility by portraying South Africa as a vital anti-communist ally; once communism collapsed across Eastern Europe in late 1989, Western powers no longer needed that Cold War shield and intensified pressure for reform. Simultaneously, Moscow's retreat from the Cold War cut off the ANC's primary foreign weapons supplier, weakening fears of a Soviet-backed communist revolution inside South Africa. Realising the ANC had lost Soviet backing, de Klerk spotted a narrow window to negotiate from a stronger position and secure white minority safeguards before his own position worsened further. Combined with sanctions, costly wars in Angola and Namibia, and ungovernable townships, this geopolitical shift drove his historic 2 February 1990 unbanning of the ANC, PAC, and SACP.",
        markScheme: [
          {
            point:
              "Explains loss of Pretoria's Cold War shield: Western allies no longer needed apartheid South Africa as an 'anti-communist' bastion once Soviet power collapsed.",
            keywords: ["anti-communist", "shield", "western", "soviet", "cold war"],
          },
          {
            point:
              "Explains impact on the ANC: lost its Soviet weapons supplier, weakening fears of a Moscow-backed communist takeover.",
            keywords: ["weapons", "arms", "supplier", "moscow", "backing", "communist"],
          },
          {
            point:
              "Explains de Klerk's pragmatic calculation: saw a narrow window to negotiate from relative strength and protect white minority safeguards.",
            keywords: ["window", "stronger", "safeguards", "pragmatic", "negotiate"],
          },
          {
            point:
              "Links the 1989 shift to converging structural pressures (sanctions/economy, Angola/Namibia wars, ungovernable townships) producing the 2 February 1990 unbanning of ANC, PAC, and SACP.",
            keywords: ["angola", "namibia", "ungovernable", "sanctions", "unbanning", "sacp"],
          },
        ],
        commonError:
          "Stating simply that 'the Cold War ended so apartheid ended' without explaining *both* halves—the loss of Western Cold War tolerance for Pretoria AND the loss of Soviet arms for the ANC.",
      },
      {
        id: "anti-apartheid-south-africa-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "end-of-apartheid-1994",
        marks: 4,
        question:
          "Explain why **South Africa's 1991–93 CODESA talks** nearly collapsed into racial civil war, and describe how **Nelson Mandela** helped save the democratic transition in **April 1993**.",
        hints: [
          "State CODESA's goal (negotiating an interim constitution and multiracial elections).",
          "Cite both township political violence (ANC vs IFP, e.g., 1992 Boipatong massacre) AND the April 1993 assassination of Chris Hani by far-right extremists.",
          "Describe Mandela's calm national TV address and what concrete political step followed.",
        ],
        modelAnswer:
          "Created as multiparty negotiations between the National Party, ANC, and smaller parties to agree an interim non-racial constitution, CODESA repeatedly teetered on the edge of collapse. Fierce township clashes between ANC and Inkatha Freedom Party (IFP) supporters—most notoriously the 1992 Boipatong massacre—killed thousands and stalled talks. Worse still, in April 1993 white far-right extremists assassinated popular ANC and SACP leader Chris Hani in a deliberate bid to ignite racial civil war. Stepping onto national television like a president-in-waiting, Mandela appealed calmly for peace—specifically praising the white Afrikaner woman who had reported the killer's licence plate—which defused retaliatory violence and locked in the 27 April 1994 election date.",
        markScheme: [
          {
            point:
              "Explains CODESA's role: multiparty negotiations (NP, ANC, and others) hammering out an interim non-racial constitution.",
            keywords: ["multiparty", "interim", "constitution", "non-racial", "national party"],
          },
          {
            point:
              "Cites severe ANC–IFP township bloodshed, including the 1992 Boipatong massacre.",
            keywords: ["ifp", "inkatha", "boipatong", "1992", "massacre", "clashes"],
          },
          {
            point:
              "Explains the April 1993 assassination of popular ANC/SACP leader Chris Hani by far-right extremists trying to wreck talks.",
            keywords: ["chris hani", "hani", "assassinated", "far-right", "extremists", "sacp"],
          },
          {
            point:
              "Describes Mandela's statesmanlike national TV appeal (praising the white Afrikaner woman who reported the killer's licence plate) calming rage and securing the 27 April 1994 election date.",
            keywords: ["television", "tv", "afrikaner woman", "licence plate", "27 april 1994", "president-in-waiting"],
          },
        ],
        commonError:
          "Skipping straight from Mandela's 1990 release to the 1994 election as if the transition were smooth, omitting Boipatong, Chris Hani's murder, and Mandela's television intervention.",
      },
      {
        id: "anti-apartheid-south-africa-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "end-of-apartheid-1994",
        marks: 4,
        question:
          "Explain how **Nelson Mandela** combined **institutional power-sharing** in May 1994 with **public national symbolism** in 1995 to reassure white South Africans and prevent post-election conflict.",
        hints: [
          "Recall the ANC's 62.6% victory in April 1994, why security forces and far-right militias still posed a threat, and who served as Deputy President in the coalition cabinet.",
          "Recall Mandela's famous gesture with Captain François Pienaar at Ellis Park during the 1995 Rugby World Cup Final.",
        ],
        modelAnswer:
          "Although the ANC won a commanding 62.6% of the vote in the 27 April 1994 elections (inauguration 10 May 1994), South Africa's new democracy remained fragile because armed far-right militias and apartheid-era security forces feared retribution. Institutionally, Mandela honoured the coalition Government of National Unity—including the National Party (20.4%, with F.W. de Klerk as a Deputy President) and the IFP (10.5%)—to guarantee white minorities a political voice and encourage skilled professionals to stay. Symbolically, at the 1995 Rugby World Cup Final in Ellis Park stadium, Mandela walked out wearing Captain François Pienaar's green-and-gold Springbok No. 6 jersey, transforming an emblem once hated as a symbol of white dominance into a unifying banner for the 'Rainbow Nation'. Combining constitutional inclusion with generous cultural reconciliation built cross-racial trust and averted post-election bloodshed.",
        markScheme: [
          {
            point:
              "Notes fragile post-election context (ANC won 62.6% on 27 April / inaugurated 10 May 1994, yet far-right militias and security forces still risked conflict).",
            keywords: ["62.6%", "10 may", "militias", "security forces", "fragile", "retribution"],
          },
          {
            point:
              "Explains institutional inclusion via the Government of National Unity (including de Klerk as Deputy President, NP 20.4%, IFP 10.5% to reassure white citizens and retain skilled professionals).",
            keywords: ["government of national unity", "deputy president", "de klerk", "20.4%", "professionals", "coalition"],
          },
          {
            point:
              "Explains symbolic nation-building at the 1995 Rugby World Cup Final (wearing Captain François Pienaar's Springbok No. 6 jersey at Ellis Park for the 'Rainbow Nation').",
            keywords: ["rugby", "springbok", "pienaar", "ellis park", "jersey", "rainbow nation"],
          },
          {
            point:
              "Concludes how combining political safeguards with cultural gestures won white trust and helped prevent civil war.",
            keywords: ["trust", "reconciliation", "averted", "bloodshed", "civil war", "unifying"],
          },
        ],
        commonError:
          "Mentioning the Rugby World Cup jersey as a pleasant trivia detail without pairing it with the institutional Government of National Unity and the real threat of far-right violence in 1994.",
      },
      {
        id: "anti-apartheid-south-africa-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "end-of-apartheid-1994",
        marks: 4,
        question:
          "Explain why **political freedom in April 1994** did not automatically erase **economic inequality** in post-apartheid South Africa, linking modern wealth divides directly to TWO historical apartheid policies.",
        hints: [
          "Contrast what changed in April 1994 ('one person, one vote' and a progressive democratic constitution) with what remained unequal (land, housing, wealth).",
          "Trace those wealth divides back to two specific statutes—such as Group Areas removals (part of 3.5 million forced removals), Bantustans (13% vs 87% land), or Bantu Education (10× funding gap)—and note the TRC's limits.",
        ],
        modelAnswer:
          "South Africa's first 'one person, one vote' election on 27 April 1994 and its progressive democratic constitution ended legal white minority rule, yet overturning statutes could not rapidly undo generations of stolen wealth. First, territorial engineering—forcing hundreds of thousands of Black, Coloured, and Indian citizens from urban property like Sophiatown and District Six under the 1950 Group Areas Act (part of some 3.5 million forced removals overall), while confining over 70% of the population to 13% poor Bantustan land—left cities, gold mines, and best farmland overwhelmingly in white hands. Second, the 1953 Bantu Education Act spent roughly ten times more per white pupil than per Black pupil to restrict Black youth to unskilled manual labour, creating deep generational skill and income disparities. Because neither the 1994 constitution nor Archbishop Tutu's Truth and Reconciliation Commission redistributed historical land and wealth, South Africa—much like the post-1968 United States—achieved constitutional equality while remaining one of the world's most economically unequal nations.",
        markScheme: [
          {
            point:
              "Distinguishes 1994 political/constitutional triumph ('one person, one vote', progressive constitution ending legal segregation) from persistent economic disparities.",
            keywords: ["one person, one vote", "constitution", "legal", "progressive", "disparities"],
          },
          {
            point:
              "Links wealth/land inequality to a first apartheid policy with concrete evidence (Group Areas removals from Sophiatown/District Six, part of 3.5 million forced removals overall OR 13% Bantustans vs 87% rich land/mines).",
            keywords: ["3.5 million", "group areas", "13%", "bantustan", "sophiatown", "district six", "farmland"],
          },
          {
            point:
              "Links skills/income gaps to a second apartheid policy with concrete evidence (1953 Bantu Education Act's 10× funding gap confining Black pupils to unskilled manual labour).",
            keywords: ["bantu education", "ten times", "10", "unskilled", "manual", "skills"],
          },
          {
            point:
              "Concludes with limits of post-1994 transition (TRC did not redistribute land/wealth; reversing historical poverty takes generations, paralleling post-1968 US Civil Rights).",
            keywords: ["trc", "redistributed", "redistribute", "generations", "united states", "unequal"],
          },
        ],
        commonError:
          "Asserting vaguely that 'South Africa stayed poor after 1994' without tracing concrete land, housing, and educational wealth gaps directly back to Group Areas, 13% Bantustans, and Bantu Education.",
      },
      {
        id: "anti-apartheid-south-africa-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "end-of-apartheid-1994",
        marks: 5,
        question:
          "*'Ending apartheid in 1994 owed more to unnamed ordinary South Africans than to famous leaders like Nelson Mandela and F.W. de Klerk.'* How far do you agree with this judgement? Weigh grassroots activism against top-down statesmanship.",
        hints: [
          "Bottom-up social history: cite ordinary volunteers (1952 Defiance, 1956 Women's March), Soweto pupils (1976), Steve Biko's students, 400+ UDF civic groups, and COSATU strikers making townships ungovernable and triggering the 1985 debt freeze.",
          "Top-down leadership ('Great Man' history): cite Oliver Tambo's exile diplomacy, Desmond Tutu's sanctions lobbying, de Klerk's 1990 pragmatic break with National Party orthodoxy, and Mandela's restraint during CODESA, Chris Hani's 1993 murder, and the 1994 coalition.",
          "Synthesise how bottom-up pressure forced elites to negotiate while top-down statesmanship prevented civil war, then state your clear verdict.",
        ],
        modelAnswer:
          "There is powerful evidence for bottom-up social history. Long before 1990, over 8,000 Defiance Campaign volunteers, 20,000 women in the 1956 Pretoria march, Steve Biko's Black Consciousness students, and 15,000–20,000 schoolchildren in the 1976 Soweto Uprising shattered apartheid's aura of invincibility and shocked global opinion. Even more decisively in the 1980s, unnamed organisers across 400+ UDF community groups and COSATU mine and factory workers sustained rent boycotts and stay-aways that made townships ungovernable—directly scaring foreign banks like Chase Manhattan into the 1985 loan freeze. Yet top-down leadership also proved indispensable: Oliver Tambo kept the banned ANC alive in exile while Archbishop Desmond Tutu rallied global sanctions; F.W. de Klerk took the political risk of unbanning the ANC in February 1990 once the 1989 Cold War collapse opened a window; and Nelson Mandela's extraordinary restraint after Chris Hani's 1993 assassination, his Government of National Unity, and Tutu's TRC pulled South Africa back from racial civil war. Crucially, the two levels depended on each other: grassroots pressure created the structural crisis that forced elites to negotiate, whereas top-down statesmanship shaped *how* apartheid ended peacefully rather than in bloodshed. Therefore, I largely agree that ordinary South Africans were the primary engine forcing apartheid's collapse, though statesmanship was essential to secure a peaceful democratic settlement.",
        markScheme: [
          {
            point:
              "Evidences early/1970s grassroots activism (8,000 Defiance volunteers, 20,000 women in 1956, Steve Biko's students, 15,000–20,000 Soweto pupils reviving resistance).",
            keywords: ["soweto", "biko", "defiance", "20,000", "8,000", "social history"],
          },
          {
            point:
              "Evidences 1980s mass pressure making apartheid unsustainable (400+ UDF civic boycotts and COSATU workers making townships ungovernable and triggering the 1985 bank loan freeze).",
            keywords: ["udf", "cosatu", "ungovernable", "chase manhattan", "1985", "stay-aways"],
          },
          {
            point:
              "Evidences indispensable top-down leadership (Tambo in exile, Tutu's sanctions drive, de Klerk's 1990 pivot after the 1989 Cold War shift, and Mandela averting civil war after Chris Hani's murder via coalition/TRC).",
            keywords: ["tambo", "tutu", "cold war", "chris hani", "civil war", "trc"],
          },
          {
            point:
              "Synthesises how bottom-up pressure and top-down statesmanship interacted (grassroots struggle forced elites to the table; leadership ensured peaceful negotiation rather than civil war).",
            keywords: ["interacted", "depended", "forced elites", "structural", "bloodshed", "negotiate"],
          },
          {
            point:
              "Delivers a clear, substantiated judgement answering 'How far do you agree?'.",
            keywords: ["largely agree", "partially agree", "therefore", "primary engine", "overall"],
          },
        ],
        commonError:
          "Writing a one-sided 'Great Man' essay crediting only Mandela and de Klerk—or praising unnamed protesters without explaining how leadership restraint prevented civil war in 1990–94.",
      },
    ],
  },
];
