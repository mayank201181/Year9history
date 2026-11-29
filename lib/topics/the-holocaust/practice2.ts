import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "the-holocaust-p3",
    title: "Written Paper 3: Ideology, Escalation & Wartime Genocide",
    questions: [
      {
        id: "the-holocaust-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "roots-nazi-ideology",
        marks: 2,
        question:
          "Distinguish between older medieval religious antisemitism in Europe and the racial antisemitism promoted by the Nazi Party.",
        hints: [
          "Explain what older European prejudice targeted and whether religious conversion changed a person's legal position.",
          "Contrast that with how Nazi ideology falsely defined Jewish identity through biology and ancestry.",
        ],
        modelAnswer:
          "Older medieval antisemitism targeted Jewish religious faith and practice, meaning that in theory conversion to Christianity could alter a person's status. By contrast, Nazi ideology falsely defined Jews as an unchangeable biological 'anti-race' determined by ancestry, so conversion, assimilation, or loyal wartime service offered zero protection.",
        markScheme: [
          {
            point: "Medieval antisemitism targeted religious belief/practice where conversion could theoretically alter status",
            keywords: ["faith", "practice", "conversion", "christianity", "convert"],
          },
          {
            point: "Nazi antisemitism falsely defined Jews as a permanent biological 'race' so conversion/assimilation gave no escape",
            keywords: ["biological", "anti-race", "ancestry", "unchangeable", "no protection", "zero protection"],
          },
        ],
        commonError:
          "Claiming that Adolf Hitler invented antisemitism in 1933 or forgetting to explain why conversion could no longer protect Jewish citizens under Nazi racial theory.",
      },
      {
        id: "the-holocaust-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "roots-nazi-ideology",
        marks: 2,
        question:
          "Explain two ways Nazi propaganda exploited post-1918 crises in Germany to scapegoat Jewish citizens.",
        hints: [
          "Recall the false myth blaming Jews and socialists for Germany's defeat in the First World War.",
          "Think about the major economic disasters of 1923 and 1929 that made ordinary voters desperate.",
        ],
        modelAnswer:
          "First, Nazi propaganda pushed the false 'stab-in-the-back' myth (*Dolchstoßlegende*), blaming Jewish citizens and socialists for betraying Germany in 1918 and accepting the harsh Treaty of Versailles. Second, during 1923 hyperinflation and the 1929 Great Depression, Nazi messaging falsely blamed Jews for mass unemployment and economic ruin to win angry voters.",
        markScheme: [
          {
            point: "False 'stab-in-the-back' myth blaming Jews and socialists for WWI defeat / Treaty of Versailles",
            keywords: ["stab-in-the-back", "stab in the back", "dolchstoß", "dolchstoss", "versailles", "1918", "betray"],
          },
          {
            point: "Exploiting economic disasters (1923 hyperinflation and/or 1929 Great Depression) to blame Jews for hardship",
            keywords: ["depression", "hyperinflation", "1929", "1923", "unemployment", "economic ruin"],
          },
        ],
        commonError:
          "Repeating Nazi propaganda accusations without explicitly stating that they were false fabrications designed to manipulate public anger.",
      },
      {
        id: "the-holocaust-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "escalation-1933-1939",
        marks: 3,
        question:
          "Explain why the Nuremberg Race Laws of September 1935 were a decisive legal turning point for German Jews.",
        hints: [
          "Name what happened to Jewish citizenship under the Reich Citizenship Law.",
          "State the personal restriction introduced by the second decree regarding marriage.",
          "Explain how officials determined whether someone counted as Jewish.",
        ],
        modelAnswer:
          "The Nuremberg Laws turned prejudice into formal state status by stripping German Jews of citizenship and reducing them to 'subjects of the state' with no constitutional protection. They also banned marriage and relationships between Jews and non-Jewish Germans to enforce racial segregation. Crucially, they defined Jewishness by the ancestry of a person's grandparents rather than religious faith, trapping even converted citizens.",
        markScheme: [
          {
            point: "Revoked German citizenship (redefining Jews as 'subjects of the state' without constitutional rights)",
            keywords: ["citizenship", "subjects", "constitutional", "stripped", "revoked"],
          },
          {
            point: "Prohibited marriage and relations between Jews and non-Jewish Germans",
            keywords: ["marriage", "marry", "relations", "segregation"],
          },
          {
            point: "Defined Jewishness by grandparents' biological ancestry rather than religious belief",
            keywords: ["grandparent", "ancestry", "converted", "blood"],
          },
        ],
        commonError:
          "Mixing up the 1935 Nuremberg Laws with the November 1938 *Kristallnacht* pogrom or with the post-war 1945–1946 Nuremberg Trials.",
      },
      {
        id: "the-holocaust-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "escalation-1933-1939",
        marks: 3,
        question:
          "Analyse the significance of the July 1938 Évian Conference for both Jewish refugees and the Nazi leadership.",
        hints: [
          "Recall how many nations attended at Évian and how they responded to requests for refugee visas.",
          "Explain the practical consequence for Jewish families trying to leave Germany and Austria.",
          "Consider what signal international inaction sent to Adolf Hitler four months before *Kristallnacht*.",
        ],
        modelAnswer:
          "At Évian in July 1938, representatives from 32 nations discussed Jewish refugees fleeing Nazi rule, yet nearly all refused to increase Depression-era immigration quotas. This refusal—combined with Nazi confiscation taxes—left hundreds of thousands of Jewish families trapped with few safe exits. Equally damaging, international unwillingness to open borders signalled to Nazi leaders that foreign states would not intervene forcefully, emboldening open violence during *Kristallnacht* four months later.",
        markScheme: [
          {
            point: "32 nations attended yet almost all refused to expand strict Depression-era immigration quotas",
            keywords: ["32", "quota", "refused", "immigration", "visa"],
          },
          {
            point: "Trapped hundreds of thousands of Jewish families with few legal routes to escape",
            keywords: ["trapped", "hundreds of thousands", "exits", "escape", "confiscation"],
          },
          {
            point: "Signalled to Nazi leaders that foreign nations would not intervene forcefully, emboldening further escalation",
            keywords: ["signal", "intervene", "embolden", "kristallnacht", "unwilling"],
          },
        ],
        commonError:
          "Assuming that Western democracies agreed at Évian to shelter refugees, or blaming victims for staying instead of citing foreign visa quotas.",
      },
      {
        id: "the-holocaust-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "escalation-1933-1939",
        marks: 4,
        question:
          "Explain why historians consider *Kristallnacht* (9–10 November 1938) a major escalation from earlier pre-war Nazi persecution, supporting your answer with specific evidence.",
        hints: [
          "Contrast earlier 1933–1937 legal exclusion with state-directed physical terror, noting police and fire brigade orders.",
          "Include exact statistics on burned synagogues, smashed shops, murders, and mass arrests.",
          "Mention the financial punishment imposed on the Jewish community afterwards.",
        ],
        modelAnswer:
          "Unlike earlier discriminatory decrees from 1933–1937, *Kristallnacht* crossed into open, nationwide state-directed violence—with police and fire brigades explicitly ordered not to protect Jewish homes or synagogues. Across Germany and annexed Austria, perpetrators burned over 1,400 synagogues, destroyed roughly 7,500 shops, and murdered at least 91 people. Furthermore, around 30,000 Jewish men were arrested and sent to concentration camps solely for being Jewish, marking the first mass internment on racial grounds. Afterwards, the regime fined German Jews 1 billion Reichsmarks and accelerated 'Aryanisation', seizing remaining Jewish businesses.",
        markScheme: [
          {
            point: "Shifted from legal decrees to nationwide state-directed violence (police/firefighters ordered not to protect Jewish property)",
            keywords: ["state-directed", "violence", "police", "fire brigade", "firefighter", "nationwide"],
          },
          {
            point: "Specific destruction and death toll (over 1,400 synagogues, ~7,500 shops, at least 91 murdered)",
            keywords: ["1,400", "1400", "synagogue", "7,500", "7500", "91"],
          },
          {
            point: "First mass arrest of ~30,000 Jewish men sent to concentration camps purely for being Jewish",
            keywords: ["30,000", "30000", "concentration camp", "internment", "arrested"],
          },
          {
            point: "Financial aftermath: 1 billion Reichsmarks collective fine and accelerated 'Aryanisation' of businesses",
            keywords: ["billion", "reichsmark", "fine", "aryanisation", "aryanization", "seiz"],
          },
        ],
        commonError:
          "Writing vague statements such as 'Jewish buildings were damaged' without giving precise statistics or explaining *how* November 1938 broke from earlier legal discrimination.",
      },
      {
        id: "the-holocaust-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "ghettos-final-solution",
        marks: 3,
        question:
          "Describe living conditions inside the sealed Warsaw Ghetto from November 1940 and explain their lethal human cost.",
        hints: [
          "Give specific numbers for the population forced into the Warsaw Ghetto and the cramped space they occupied.",
          "Mention deliberate Nazi rationing, forced labour, and lack of medical care.",
          "State what deadly disease swept through the overcrowded district before mass deportations even started.",
        ],
        modelAnswer:
          "Once sealed behind walls in November 1940, the Warsaw Ghetto crammed over 400,000 people into roughly 1.3 square miles of extreme overcrowding. Nazi authorities imposed deliberate starvation rations, gruelling forced labour, and severe shortages of medicine and sanitation. As a direct consequence, hunger and rampant typhus epidemics killed tens of thousands of residents inside the ghetto even before mass deportations to extermination camps began.",
        markScheme: [
          {
            point: "Extreme walled overcrowding (over 400,000 people confined in roughly 1.3 square miles)",
            keywords: ["400,000", "400000", "1.3", "overcrowd", "walled", "crammed"],
          },
          {
            point: "Deliberate starvation rations, forced labour, and lack of medicine or sanitation",
            keywords: ["starvation", "ration", "forced labour", "forced labor", "medicine", "sanitation"],
          },
          {
            point: "Typhus epidemics and hunger killed tens of thousands prior to mass deportations",
            keywords: ["typhus", "epidemic", "tens of thousands", "disease", "deportation"],
          },
        ],
        commonError:
          "Treating Polish ghettos as ordinary segregated suburbs or confusing them with gas-chamber extermination camps rather than lethal sites of starvation and disease.",
      },
      {
        id: "the-holocaust-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "ghettos-final-solution",
        marks: 4,
        question:
          "Explain how *Aktion T4* (from 1939) and the *Einsatzgruppen* (from June 1941) accelerated Nazi Germany's path to industrial genocide.",
        hints: [
          "Identify who *Aktion T4* murdered and what killing technology it tested.",
          "Link the June 1941 *Einsatzgruppen* deployment to Operation Barbarossa and cite a specific massacre such as Babi Yar.",
          "Explain why mass shootings led Nazi leaders to build stationary extermination camps.",
        ],
        modelAnswer:
          "Beginning in 1939, *Aktion T4* and the related 'euthanasia' killings secretly murdered over 250,000 people with physical and mental disabilities, with T4 testing fixed carbon-monoxide gas chambers and crematoria whose methods and experienced staff were later transferred to extermination camps. Following Operation Barbarossa on 22 June 1941, four SS *Einsatzgruppen* mobile killing units—aided by German army units and local collaborators—carried out mass shootings of Jewish civilians, Roma, and Soviet POWs, including shooting 33,771 Jews in two days at Babi Yar. Together, mass shootings killed roughly 1.5 to 2 million Jews and led SS leaders to adopt stationary gas-chamber camps for faster, more concealed continental murder.",
        markScheme: [
          {
            point: "Aktion T4 and related 'euthanasia' killings secretly murdered over 250,000 people with physical and mental disabilities",
            keywords: ["250,000", "250000", "disabilit", "disabled"],
          },
          {
            point: "Aktion T4 pioneered carbon-monoxide gas chambers and crematoria later adapted in extermination camps",
            keywords: ["carbon-monoxide", "carbon monoxide", "gas chamber", "crematoria", "pioneer", "test"],
          },
          {
            point: "After Operation Barbarossa (June 1941), Einsatzgruppen, army units, and collaborators carried out mass shootings (e.g. 33,771 at Babi Yar)",
            keywords: ["barbarossa", "babi yar", "33,771", "33771", "collaborat", "army"],
          },
          {
            point: "Scale of shootings (~1.5–2 million Jews) drove transition to faster, more secret stationary extermination camps",
            keywords: ["1.5", "2 million", "stationary", "concealed", "faster", "extermination camp"],
          },
        ],
        commonError:
          "Forgetting that people with disabilities were murdered under *Aktion T4* or mistakenly stating that Nazi mass murder only began after the 1942 Wannsee Conference.",
      },
      {
        id: "the-holocaust-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "ghettos-final-solution",
        marks: 4,
        question:
          "Compare early Nazi concentration camps such as Dachau (1933) with extermination camps built in occupied Poland (1941–1945) such as Treblinka and Auschwitz-Birkenau.",
        hints: [
          "Compare *when* and *where* each type of camp was established.",
          "Compare their primary purpose (detention/terror/forced labour versus immediate industrial mass murder).",
          "Highlight how pure killing centres like Treblinka differed slightly from the combined complex at Auschwitz-Birkenau.",
        ],
        modelAnswer:
          "Early concentration camps like Dachau were opened inside Germany from 1933 primarily to imprison political opponents and targeted minorities under brutal terror and forced labour rather than immediate mass gassing. By contrast, all six primary extermination camps were built inside occupied Poland from late 1941–1942 specifically to execute industrial genocide close to Europe's largest Jewish population. Pure killing centres such as Treblinka, Bełżec, Sobibór, and Chełmno murdered almost every arrival immediately in gas chambers (or, at Chełmno, gas vans). Auschwitz-Birkenau was uniquely vast because it combined massive forced-labour subcamps with the largest Zyklon B extermination centre, where roughly 1.1 million people—about 960,000 of them Jews—were killed.",
        markScheme: [
          {
            point: "Early concentration camps (e.g. Dachau, from 1933 inside Germany) held political opponents and others for terror and forced labour",
            keywords: ["1933", "political", "forced labour", "forced labor", "detention", "germany"],
          },
          {
            point: "Extermination camps built in occupied Poland (from late 1941–42) specifically for industrial mass murder",
            keywords: ["poland", "industrial", "1941", "1942", "mass murder"],
          },
          {
            point: "Pure killing centres (Treblinka, Bełżec, Sobibór, Chełmno) murdered almost all deportees immediately on arrival",
            keywords: ["pure killing", "immediate", "belzec", "bełżec", "sobibor", "sobibór", "chelmno", "chełmno"],
          },
          {
            point: "Auschwitz-Birkenau combined forced labour with Zyklon B gas chambers (~1.1 million murdered, ~960,000 Jews)",
            keywords: ["zyklon", "1.1 million", "960,000", "960000", "combined"],
          },
        ],
        commonError:
          "Assuming concentration camps and extermination camps were identical from 1933 onwards, which blurs the critical timeline of wartime radicalisation.",
      },
      {
        id: "the-holocaust-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "ghettos-final-solution",
        marks: 5,
        question:
          "Explain why non-Jewish victim groups were also persecuted and murdered by the Nazi regime between 1933 and 1945, naming at least four specific groups and the reasons each was targeted.",
        hints: [
          "Connect persecution to Nazi racial hygiene (*Rassenhygiene*), *Volksgemeinschaft* purity, and eastern expansion (*Lebensraum*).",
          "Name specific groups from the guide: Roma and Sinti, disabled people, Soviet POWs, Polish civilians, political opponents, Jehovah's Witnesses, and gay men.",
          "Include concrete facts or numbers where known (e.g. over 250,000 disabled people in *Aktion T4*, hundreds of thousands of Roma and Sinti).",
        ],
        modelAnswer:
          "Nazi ideology sought to build a supposedly 'pure' national community (*Volksgemeinschaft*) guided by false racial hygiene (*Rassenhygiene*) and violent eastern conquest (*Lebensraum*), turning anyone deemed biologically 'inferior' or non-conforming into a target. Hundreds of thousands of Roma and Sinti people were racially targeted and murdered alongside Jews. Over 250,000 people with physical and mental disabilities were secretly killed under *Aktion T4* and related 'euthanasia' killings as alleged burdens on 'racial purity'. During wartime expansion in the East, millions of Soviet prisoners of war and Polish civilians were starved, shot, or worked to death. Finally, political opponents, Jehovah's Witnesses (who refused Nazi loyalty oaths), and gay men were imprisoned and killed in camps for political or social non-conformity.",
        markScheme: [
          {
            point: "Links persecution to Nazi racial hygiene (Rassenhygiene), Volksgemeinschaft purity, and/or Lebensraum",
            keywords: ["rassenhygiene", "racial hygiene", "volksgemeinschaft", "purity", "lebensraum"],
          },
          {
            point: "Roma and Sinti people (hundreds of thousands murdered as racially targeted communities)",
            keywords: ["roma", "sinti"],
          },
          {
            point: "People with physical or mental disabilities (over 250,000 murdered under Aktion T4)",
            keywords: ["disabled", "disabilit", "t4", "250,000", "250000"],
          },
          {
            point: "Soviet prisoners of war and/or non-Jewish Polish civilians killed in wartime occupation",
            keywords: ["soviet", "pow", "prisoners of war", "polish civilian"],
          },
          {
            point: "Political opponents, Jehovah's Witnesses, and/or gay men persecuted for ideological or social non-conformity",
            keywords: ["political", "jehovah", "gay", "non-conform"],
          },
        ],
        commonError:
          "Remembering only the six million Jewish victims and forgetting to name and explain why Roma and Sinti, disabled people, Soviet POWs, Poles, political opponents, Jehovah's Witnesses, and gay men were also targeted.",
      },
      {
        id: "the-holocaust-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "escalation-1933-1939",
        marks: 6,
        question:
          "'Between 1933 and 1939, the Nazi regime's step-by-step legal strategy was more effective at preparing Germany for mass persecution than sudden terror alone would have been.' Evaluate this judgement using historical evidence.",
        hints: [
          "State a clear judgement at the outset and maintain a balanced argument.",
          "Use the one-day 1 April 1933 shop boycott as evidence of why sudden visible action met mixed public reaction early on.",
          "Explain how over 400 incremental decrees (Civil Service Law 1933, Nuremberg Laws 1935) plus Goebbels's propaganda desensitised bystanders.",
          "Weigh the counter-argument: sudden state violence (*Kristallnacht* in Nov 1938) and police terror were still crucial once exclusion was established.",
        ],
        modelAnswer:
          "I largely agree that incremental legal exclusion laid a crucial foundation between 1933 and 1939, though open violence became equally indispensable by late 1938. Early on, sudden street action revealed clear limits: the 1 April 1933 shop boycott lasted only one day because public response was mixed and foreign criticism threatened Germany's fragile economy. In response, the regime passed over 400 gradual decrees—beginning with the 7 April 1933 Civil Service Law and climaxing in the 1935 Nuremberg Laws stripping citizenship and banning mixed marriage. Combined with Joseph Goebbels's radio and press propaganda, school indoctrination, and newspapers like *Der Stürmer*, gradual legal separation stripped Jewish citizens of wealth and social ties so non-Jewish neighbours grew desensitised and rarely protested. However, law alone did not drive rapid terror: open state-orchestrated violence during *Kristallnacht* (November 1938)—burning over 1,400 synagogues, sending ~30,000 men to camps, and imposing a 1 billion Reichsmark fine—was essential to shatter safety and speed up 'Aryanisation'. Overall, step-by-step legislation and indoctrination proved decisive first because they isolated victims and numbed bystanders, enabling later mass violence to proceed with minimal opposition.",
        markScheme: [
          {
            point: "Clear evaluative judgement directly addressing the statement",
            keywords: ["agree", "largely", "foundation", "however", "overall"],
          },
          {
            point: "Evidence of early limits to sudden action (1 April 1933 boycott lasted one day due to mixed public reaction)",
            keywords: ["boycott", "one day", "mixed", "april 1933"],
          },
          {
            point: "Incremental legal staircase (over 400 decrees, Civil Service Law 1933, Nuremberg Laws 1935)",
            keywords: ["400", "civil service", "nuremberg", "citizenship", "incremental", "gradual"],
          },
          {
            point: "Role of Goebbels's propaganda and social isolation in desensitising bystanders and reducing protest",
            keywords: ["goebbels", "propaganda", "desensitis", "desensitiz", "bystander", "stürmer", "sturmer"],
          },
          {
            point: "Counter-argument weighing essential role of open state violence (Kristallnacht 1938: synagogues, ~30,000 arrested, 1bn fine/Aryanisation)",
            keywords: ["kristallnacht", "1,400", "1400", "30,000", "30000", "aryanisation", "aryanization", "billion"],
          },
          {
            point: "Sustained conclusion synthesising how incremental law enabled later mass terror to meet minimal resistance",
            keywords: ["enabl", "minimal", "isolated", "numbed", "synthes", "decisive"],
          },
        ],
        commonError:
          "Listing 1933–1939 events chronologically without directly evaluating *why* incremental legality was effective or weighing it against sudden violence such as *Kristallnacht*.",
      },
    ],
  },
  {
    id: "the-holocaust-p4",
    title: "Written Paper 4: Resistance, Rescue, Source Skills & Historical Legacy",
    questions: [
      {
        id: "the-holocaust-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "resistance-justice-remembrance",
        marks: 2,
        question:
          "Explain why historians reject viewing the Holocaust as a sudden, inexplicable event, and identify the human roles that shaped its course.",
        hints: [
          "Trace how centuries of antisemitism combined with ideology, laws, propaganda, and WWII step by step.",
          "Name the overlapping moral roles (perpetrators, collaborators, bystanders, rescuers/resisters) showing ordinary people made choices.",
        ],
        modelAnswer:
          "Historians reject calling the Holocaust sudden or inexplicable because it escalated step by step as long-term European antisemitism combined with Nazi racial ideology, legal decrees, state propaganda, and wartime violence between 1933 and 1945. Tracing this process reveals that human agency mattered across overlapping roles—perpetrators who planned crimes, collaborators who assisted them, bystanders who stayed silent, and rescuers and resisters who defied terror.",
        markScheme: [
          {
            point: "Escalated gradually from long-term antisemitism, Nazi ideology, legal decrees, propaganda, and WWII violence",
            keywords: ["step by step", "gradual", "escalat", "propaganda", "decrees", "ideology"],
          },
          {
            point: "Highlights human choices across key roles (perpetrators, collaborators, bystanders, rescuers/resisters)",
            keywords: ["perpetrator", "collaborator", "bystander", "rescuer", "resister", "agency", "choices"],
          },
        ],
        commonError:
          "Describing the Holocaust as an overnight catastrophe caused solely by Hitler, ignoring gradual escalation and the moral choices made by ordinary people.",
      },
      {
        id: "the-holocaust-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "resistance-justice-remembrance",
        marks: 2,
        question:
          "State what happened on 27 January 1945 and explain how this date is commemorated internationally today.",
        hints: [
          "Identify which Allied army entered the largest Nazi extermination complex on that day.",
          "Name the annual global day of remembrance marked on 27 January.",
        ],
        modelAnswer:
          "On 27 January 1945, advancing Soviet Red Army forces liberated the Auschwitz-Birkenau concentration and extermination camp complex in occupied Poland. Today, 27 January is observed annually worldwide as International Holocaust Remembrance Day to honour six million Jewish victims and millions of others while educating citizens against antisemitism and genocide.",
        markScheme: [
          {
            point: "Soviet Red Army troops liberated Auschwitz-Birkenau on 27 January 1945",
            keywords: ["soviet", "red army", "auschwitz", "birkenau", "liberated"],
          },
          {
            point: "Marked annually as International Holocaust Remembrance Day to honour victims and educate against genocide/antisemitism",
            keywords: ["remembrance day", "international", "honour", "honor", "genocide", "antisemitism"],
          },
        ],
        commonError:
          "Confusing 27 January 1945 (liberation of Auschwitz) with Germany's final surrender in May 1945 or with the opening of the Nuremberg Trials.",
      },
      {
        id: "the-holocaust-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "resistance-justice-remembrance",
        marks: 3,
        question:
          "Describe armed Jewish resistance that occurred outside the Warsaw Ghetto—both inside extermination camps and in occupied forests—and explain why fighting back carried extreme danger.",
        hints: [
          "Name the three extermination camps where prisoners staged armed revolts in 1943–1944.",
          "Mention where thousands of Jewish partisan fighters operated in Eastern Europe.",
          "Explain the severe barriers and punishments fighters faced (starvation, scarce weapons, collective reprisals).",
        ],
        modelAnswer:
          "Even inside extermination camps, prisoners launched courageous armed uprisings at Treblinka (August 1943), Sobibór (October 1943), and Auschwitz-Birkenau (October 1944). Beyond the camps and ghettos, thousands of Jewish partisans fought Nazi occupation from forest bases across Belarus, Poland, and Lithuania. Every act of armed defiance carried extreme danger because victims suffered severe starvation, possessed almost no weapons against heavily armed SS forces, and faced ruthless collective reprisals in which dozens or hundreds of innocent civilians were executed in retaliation.",
        markScheme: [
          {
            point: "Identifies armed prisoner uprisings inside extermination camps (Treblinka Aug 1943, Sobibór Oct 1943, Auschwitz-Birkenau Oct 1944)",
            keywords: ["treblinka", "sobibor", "sobibór", "auschwitz", "birkenau", "uprising", "revolt"],
          },
          {
            point: "Identifies thousands of Jewish partisans fighting from forests of Belarus, Poland, and Lithuania",
            keywords: ["partisan", "belarus", "lithuania", "poland", "forest"],
          },
          {
            point: "Explains extreme hazards: starvation, scarce weapons, and brutal collective reprisals against innocent civilians",
            keywords: ["starvation", "weapon", "reprisal", "innocent", "retaliation", "collective"],
          },
        ],
        commonError:
          "Assuming the Warsaw Ghetto Uprising was the only instance of armed Jewish resistance, or ignoring how starvation, weapon shortages, and mass reprisals constrained fighters.",
      },
      {
        id: "the-holocaust-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "resistance-justice-remembrance",
        marks: 3,
        question:
          "Describe the Warsaw Ghetto Uprising of April–May 1943 and explain its significance within the wider history of Jewish resistance.",
        hints: [
          "Give the exact dates, named leaders/organisations (Mordechai Anielewicz, ŻOB, ŻZW), and approximate number of fighters.",
          "State how long the lightly armed fighters held off heavily armed German SS troops.",
          "Connect Warsaw to subsequent armed prisoner revolts inside extermination camps later in 1943 and 1944.",
        ],
        modelAnswer:
          "Lasting from 19 April to 16 May 1943, the Warsaw Ghetto Uprising was led by young fighters such as Mordechai Anielewicz of the ŻOB alongside the ŻZW. Roughly 750 lightly armed Jewish fighters held off heavily armed German SS units for nearly a month, making it the largest single Jewish armed revolt of the Second World War. Despite overwhelming odds, their defiance disproved claims of passive submission and inspired later armed prisoner uprisings inside extermination camps at Treblinka (August 1943), Sobibór (October 1943), and Auschwitz-Birkenau (October 1944).",
        markScheme: [
          {
            point: "Identifies dates (19 April – 16 May 1943) and leadership/groups (Mordechai Anielewicz, ŻOB, ŻZW)",
            keywords: ["anielewicz", "żob", "zob", "żzw", "zzw", "19 april", "16 may"],
          },
          {
            point: "Scale and duration (~750 lightly armed fighters held off SS forces for nearly a month; largest Jewish armed revolt)",
            keywords: ["750", "nearly a month", "four weeks", "largest", "lightly armed"],
          },
          {
            point: "Wider significance: proved courageous agency and inspired camp revolts (Treblinka, Sobibór, Auschwitz-Birkenau)",
            keywords: ["treblinka", "sobibor", "sobibór", "birkenau", "inspir", "revolt"],
          },
        ],
        commonError:
          "Confusing the April–May 1943 Jewish Warsaw Ghetto Uprising with the separate city-wide Polish Warsaw Uprising of 1944.",
      },
      {
        id: "the-holocaust-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "resistance-justice-remembrance",
        marks: 3,
        question:
          "Explain how Emanuel Ringelblum's *Oyneg Shabes* archive functioned as an act of defiance inside the Warsaw Ghetto.",
        hints: [
          "Describe what Ringelblum and his secret team gathered under mortal danger.",
          "Explain *how* they hid the collection so it would outlive the ghetto's destruction.",
          "Link their documentary work directly to defeating the Nazi goal of erasing victims' voices and hiding crimes.",
        ],
        modelAnswer:
          "Working secretly inside the starving Warsaw Ghetto, historian Emanuel Ringelblum and dozens of volunteers gathered diaries, eyewitness testimonies, underground papers, and reports documenting daily suffering and Nazi atrocities. To stop occupiers from destroying the evidence, they sealed these records inside milk cans and metal boxes buried beneath the ghetto streets. Even without weapons, this documentary effort was vital spiritual resistance because it thwarted the regime's attempt to erase Jewish humanity and ensured the world uncovered the truth.",
        markScheme: [
          {
            point: "Secretly gathered diaries, testimonies, and reports documenting ghetto life and Nazi crimes",
            keywords: ["diar", "testimon", "report", "document", "secret"],
          },
          {
            point: "Buried the evidence underground inside sealed milk cans and metal boxes to survive destruction",
            keywords: ["milk can", "metal box", "buried", "bury", "underground"],
          },
          {
            point: "Constituted spiritual/documentary resistance by defeating Nazi erasure and preserving historical truth",
            keywords: ["spiritual", "erase", "erasure", "truth", "humanity", "voices"],
          },
        ],
        commonError:
          "Assuming resistance only took place when fighters used guns, overlooking how documenting Nazi crimes directly challenged totalitarian erasure.",
      },
      {
        id: "the-holocaust-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "resistance-justice-remembrance",
        marks: 4,
        question:
          "Compare two individual rescuers honoured as *Righteous Among the Nations*—selecting from Oskar Schindler, Irena Sendler, Raoul Wallenberg, or Chiune Sugihara—explaining the methods each used and the risks they confronted.",
        hints: [
          "Choose two named rescuers and state clearly *how* each saved lives (with approximate figures where known).",
          "Highlight a concrete contrast between their methods (for example, factory lists vs smuggling children vs diplomatic visas/passes).",
          "Explain the grave personal risks involved, such as arrest, financial ruin, or execution of entire families in occupied Poland.",
        ],
        modelAnswer:
          "German industrialist Oskar Schindler protected approximately 1,100–1,200 Jewish prisoners by bribing SS officials and classifying workers as indispensable on his factory lists, shielding them from extermination camps. By contrast, Polish social worker Irena Sendler operated clandestinely from outside Nazi business structures, working with the underground Żegota network to smuggle around 2,500 Jewish children out of the Warsaw Ghetto to hidden shelters. (Alternatively, diplomats Raoul Wallenberg and Chiune Sugihara used official authority to issue life-saving Swedish protective passes and Japanese transit visas.) Both Schindler and Sendler faced severe danger—Schindler risked arrest and spent his wealth, while in occupied Poland Sendler risked torture and immediate execution of her entire family—demonstrating how rescuers adapted very different methods to their local circumstances.",
        markScheme: [
          {
            point: "Accurately explains first named rescuer's method and impact (e.g. Schindler's ~1,100–1,200 factory list OR Sendler's ~2,500 smuggled children)",
            keywords: ["1,100", "1100", "1,200", "1200", "factory", "list", "bribe", "bribing"],
          },
          {
            point: "Accurately explains second named rescuer's method and impact (e.g. Sendler smuggling ~2,500 children OR Wallenberg/Sugihara passes and visas)",
            keywords: ["2,500", "2500", "smuggl", "żegota", "zegota", "pass", "visa", "transit"],
          },
          {
            point: "Identifies severe personal risks (arrest, torture, loss of wealth/career, or family execution in Poland)",
            keywords: ["execution", "entire family", "torture", "arrest", "wealth", "death penalty"],
          },
          {
            point: "Draws an explicit comparison contrasting their rescue approaches or positions",
            keywords: ["by contrast", "whereas", "different", "clandestine", "insider", "diplomatic", "adapted"],
          },
        ],
        commonError:
          "Simply listing rescuers' names without specifying *how* each method worked, omitting supporting numbers, or forgetting to contrast their circumstances and risks.",
      },
      {
        id: "the-holocaust-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "roots-nazi-ideology",
        marks: 4,
        question:
          "Source Evaluation: A 1936 Nazi school biology textbook instructs German children to measure skull shapes to rank 'superior' and 'inferior' peoples. Assess how useful this source is to a historian studying Nazi Germany, referring to its Nature, Origin, and Purpose (NOP).",
        hints: [
          "State immediately that the textbook's 'racial science' is completely false pseudo-science, so it is unreliable as biological fact.",
          "Analyse its Nature and Origin (state-approved school textbook produced in 1936 under Nazi censorship).",
          "Analyse its Purpose (indoctrinating children early so racial discrimination appeared scientific and normal).",
          "Conclude with a balanced judgement on what it *is* highly useful for—and one limitation.",
        ],
        modelAnswer:
          "First, a historian must make clear that the textbook's claims about skull measurement are completely false pseudo-science, making it unreliable as factual evidence about human biology or minority groups. Looking at its Nature and Origin, however, it is a state-approved 1936 German schoolbook published under the strict control of Bernhard Rust's Reich Education Ministry and Nazi censorship. Its Purpose was to indoctrinate young pupils early so that false 'Aryan' racial hierarchy and future anti-Jewish persecution seemed scientific and normal. Overall, the textbook is highly useful primary evidence of how the totalitarian state weaponised schooling to spread racism, though it is limited because it cannot show whether individual German pupils secretly doubted these lessons.",
        markScheme: [
          {
            point: "Rejects racial claims as false pseudo-science / unreliable as factual information about minorities or biology",
            keywords: ["false", "pseudo-science", "pseudoscience", "unreliable", "fabricat"],
          },
          {
            point: "Identifies Nature and Origin (state-approved 1936 Nazi schoolbook under Goebbels/Ministry censorship)",
            keywords: ["state-approved", "state-controlled", "goebbels", "censorship", "ministry", "schoolbook"],
          },
          {
            point: "Analyses Purpose (indoctrinating children early to normalise 'Aryan' hierarchy and racial exclusion)",
            keywords: ["indoctrinat", "normalis", "normaliz", "normal", "aryan", "hierarchy"],
          },
          {
            point: "Balanced judgement stating why it is highly useful (evidence of Nazi educational propaganda) alongside a scope limitation",
            keywords: ["highly useful", "primary evidence", "weaponis", "limited", "cannot show", "doubted"],
          },
        ],
        commonError:
          "Dismissing Nazi propaganda textbooks as 'completely useless because they are biased', instead of asking 'useful FOR WHAT?' (evidence of state indoctrination methods).",
      },
      {
        id: "the-holocaust-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "resistance-justice-remembrance",
        marks: 4,
        question:
          "Explain how the Nuremberg Trials (1945–1946) and the 1948 United Nations Genocide Convention permanently reshaped international law.",
        hints: [
          "State who was tried at Nuremberg and the landmark new offence prosecuted alongside War Crimes.",
          "Explain the permanent rule Nuremberg established regarding the excuse of 'following orders'.",
          "Connect Raphael Lemkin's 1944 coinage to the 9 December 1948 UN Genocide Convention and its legal definition.",
          "Mention how these precedents still guide modern international courts.",
        ],
        modelAnswer:
          "At the Nuremberg International Military Tribunal (1945–1946), 22 major Nazi leaders were prosecuted for War Crimes, Crimes against Peace, and Crimes against Humanity. Crucially, Nuremberg established individual accountability under international law by ruling that 'just following orders' is never a valid legal defence for atrocities. Building on Polish-Jewish jurist Raphael Lemkin, who coined the term 'genocide' in 1944, the United Nations adopted the Genocide Convention on 9 December 1948 (one day before the Universal Declaration of Human Rights). This treaty legally defined genocide as the intentional destruction, in whole or in part, of a national, ethnic, racial, or religious group, directly shaping modern tribunals for Rwanda, the former Yugoslavia, and the International Criminal Court.",
        markScheme: [
          {
            point: "Nuremberg Tribunal tried 22 major Nazi leaders for War Crimes, Crimes against Peace, and Crimes against Humanity",
            keywords: ["22", "crimes against humanity", "war crimes", "tribunal"],
          },
          {
            point: "Established personal legal accountability and rejected 'following orders' as a defence",
            keywords: ["orders", "defence", "defense", "accountabilit", "excuse"],
          },
          {
            point: "Raphael Lemkin (1944 term) and adoption of the 9 December 1948 UN Genocide Convention (plus Universal Declaration of Human Rights)",
            keywords: ["lemkin", "1944", "9 december", "universal declaration", "human rights"],
          },
          {
            point: "Legally defined genocide (intentional destruction of a group) and shaped modern courts (Rwanda, Yugoslavia, ICC)",
            keywords: ["intentional destruction", "ethnic", "rwanda", "yugoslavia", "icc", "international criminal court"],
          },
        ],
        commonError:
          "Mentioning only that Nazi leaders were punished at Nuremberg without stating the lasting international legal principles and the 1948 UN treaties that followed.",
      },
      {
        id: "the-holocaust-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "ghettos-final-solution",
        marks: 5,
        question:
          "Source Evaluation: Compare the strengths and limitations of using (a) the official Wannsee Protocol (20 January 1942) and (b) a secret diary written inside a Polish ghetto in 1942 when studying the Holocaust.",
        hints: [
          "For the Wannsee Protocol, explain what top-level bureaucratic planning it reveals, AND how coded euphemisms disguise mass murder.",
          "For a contemporary ghetto diary, explain what immediate human experience it captures, AND what wider picture one isolated writer could not see.",
          "Finish with a clear judgement explaining why historians cross-reference both types of source together.",
        ],
        modelAnswer:
          "The official Wannsee Protocol is an invaluable source for revealing top-level state coordination, showing how Reinhard Heydrich, Adolf Eichmann, and 15 SS and civilian bureaucrats planned Europe-wide deportations across ministries. However, its major limitation is deliberate bureaucratic secrecy: perpetrators hid mass murder behind coded euphemisms such as 'resettlement to the East' and 'special treatment', while completely erasing victims' humanity. By contrast, a secret 1942 Polish ghetto diary provides immediate, uncensored eyewitness insight into daily starvation, typhus, terror, and resilience without post-war hindsight. Yet a single diary is limited in scope because an isolated prisoner confined inside one sealed ghetto could not observe wider continental decisions made in Berlin or conditions across other camps. Consequently, cross-referencing perpetrator records with victims' eyewitness diaries gives historians a far more complete and accurate account than either source could provide alone.",
        markScheme: [
          {
            point: "Strength of Wannsee Protocol: reveals top-level Nazi bureaucratic coordination across 15 SS and civilian officials",
            keywords: ["heydrich", "eichmann", "15", "bureaucrat", "coordinat", "ministr"],
          },
          {
            point: "Limitation of Wannsee Protocol: uses coded euphemisms ('resettlement', 'special treatment') to disguise murder and omits victims' voices",
            keywords: ["euphemism", "resettlement", "special treatment", "disguis", "coded", "secrecy"],
          },
          {
            point: "Strength of 1942 ghetto diary: captures immediate, uncensored eyewitness lived reality of hunger, fear, and resilience without hindsight",
            keywords: ["eyewitness", "immediate", "uncensored", "starvation", "hindsight", "resilience"],
          },
          {
            point: "Limitation of 1942 ghetto diary: narrow single-person perspective unable to see continental Nazi planning or other camps",
            keywords: ["isolated", "single", "narrow", "scope", "could not observe", "berlin"],
          },
          {
            point: "Judgement explaining why cross-referencing both perpetrator and victim perspectives produces stronger history",
            keywords: ["cross-referenc", "combin", "complete", "accurate", "together", "both"],
          },
        ],
        commonError:
          "Treating Nazi official documents as neutral objective records because they look bureaucratic, or dismissing ghetto diaries as unreliable simply because they convey personal suffering.",
      },
      {
        id: "the-holocaust-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "resistance-justice-remembrance",
        marks: 6,
        question:
          "'Ordinary people under Nazi rule had no meaningful choices; only senior Nazi leaders shaped the course of the Holocaust.' How far do you agree with this view? Support your answer with balanced evidence.",
        hints: [
          "Open with a clear judgement acknowledging Nazi dictatorship while rejecting the claim that ordinary people had zero choices.",
          "Explain the very real power and terror wielded by senior Nazi leaders (Hitler, Goebbels, Heydrich, SS, brutal reprisals, family execution in Poland).",
          "Weigh how ordinary bureaucrats, railway workers, soldiers, local collaborators, and silent bystanders enabled persecution.",
          "Balance this with concrete examples of moral courage by resisters and rescuers (Danish citizens, Oskar Schindler, Irena Sendler, Warsaw fighters, *Oyneg Shabes*).",
        ],
        modelAnswer:
          "I strongly disagree with the claim that ordinary people had no meaningful choices, even though senior Nazi leaders certainly initiated the genocide and restricted freedom through extreme terror. On one hand, Adolf Hitler, Joseph Goebbels, Reinhard Heydrich, and the SS controlled the dictatorship's propaganda, police, and extermination machinery—and imposed brutal reprisals, including executing rescuers' entire families in occupied Poland, which made defiance terrifyingly dangerous. On the other hand, senior leaders could never have murdered six million Jews and millions of others alone: civil servants, railway officials, German army units, police, industrialists, and local collaborators actively cooperated to enforce decrees, run deportation trains, and assist *Einsatzgruppen* shootings. Equally, widespread bystander silence and conformity allowed incremental exclusion from 1933 to 1939 to advance with minimal protest. Most powerfully, thousands proved that real moral choices still existed: Danish fishermen, police, and citizens ferried ~7,200 Jews to neutral Sweden, Irena Sendler smuggled ~2,500 Warsaw children, Oskar Schindler shielded ~1,100–1,200 workers, and Warsaw fighters and *Oyneg Shabes* archivists resisted dehumanisation. Overall, while Nazi leadership drove continental genocide and set harsh limits on safety, the choices made by collaborators, bystanders, rescuers, and resisters profoundly shaped who survived and how the truth endured.",
        markScheme: [
          {
            point: "Clear evaluative judgement disagreeing with the extreme claim while recognising totalitarian constraints",
            keywords: ["disagree", "strongly", "on one hand", "on the other hand", "overall"],
          },
          {
            point: "Acknowledges decisive power and terror of Nazi leadership (Hitler/Goebbels/Heydrich/SS, reprisals, family execution in Poland)",
            keywords: ["hitler", "goebbels", "heydrich", "reprisal", "entire famil", "terror"],
          },
          {
            point: "Explains active participation by ordinary bureaucrats, railway staff, soldiers, police, industrialists, and local collaborators",
            keywords: ["railway", "civil servant", "collaborat", "industrialist", "einsatzgruppen", "cooperat"],
          },
          {
            point: "Analyses role of silent bystanders and conformity in allowing step-by-step persecution to proceed",
            keywords: ["bystander", "silence", "conformity", "minimal protest", "incremental"],
          },
          {
            point: "Provides specific historical examples of courageous agency by rescuers and resisters (Danish rescue, Sendler, Schindler, Warsaw/Oyneg Shabes)",
            keywords: ["7,200", "7200", "sendler", "schindler", "oyneg", "warsaw", "sweden"],
          },
          {
            point: "Sustained conclusion weighing leadership intent against ordinary people's choices in shaping survival and memory",
            keywords: ["survived", "profoundly", "memory", "endured", "truth", "limits"],
          },
        ],
        commonError:
          "Either claiming simplistically that anyone could easily have defied the Nazis without acknowledging deadly reprisals, or excusing collaborators and bystanders by claiming nobody had any choice at all.",
      },
    ],
  },
];
