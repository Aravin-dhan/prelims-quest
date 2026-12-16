// Seeded exclusively from InsightsIAS Prelims 2027 Test 01 Polity & Constitution
export interface SeedQuestion {
  id: string
  number: number
  stem: string
  options: Array<{ id: string; text: string }>
  correctOption: "A" | "B" | "C" | "D"
  explanation: string
  eliminationTips: string[]
  subject: string
  topic: string
  difficulty: "easy" | "medium" | "hard"
  source: string
}

export const SEED_QUESTIONS: SeedQuestion[] = [
  {
    "id": "test01-q001",
    "number": 1,
    "stem": "A fundamental principle of modern\ndemocratic governance ensures that the\nauthority of the state is not absolute. It\nprotects individual liberties against\narbitrary state action through institutional\nchecks and balances.\nThis principle is best described as:",
    "options": [
      {
        "id": "A",
        "text": "Parliamentary Supremacy"
      },
      {
        "id": "B",
        "text": "Constitutionalism"
      },
      {
        "id": "C",
        "text": "Executive Majoritarianism"
      },
      {
        "id": "D",
        "text": "Popular Sovereignty"
      }
    ],
    "correctOption": "B",
    "explanation": "The core essence of the principle described is the limitation of state power to safeguard individual \nrights, which is the definition of Constitutionalism. \n• \nConstitutionalism: This political philosophy dictates that the authority of government is derived \nfrom, and limited by, a body of fundamental law. It implies \"limited government\"—meaning that \nthe state's powers are not absolute, regardless of how large its legislative majority is. It relies on \ninstitutional checks and balances, separation of powers, and judicial review to protect individual \nliberties from arbitrary state action. Hence, statement (b) is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q002",
    "number": 2,
    "stem": "Consider the following statements\nregarding the Viksit Bharat—G RAM G Act,\n2025:\n1. It replaces the Mahatma Gandhi National\nRural Employment Guarantee Act\n(MGNREGA), 2005.\n2. Wages under this mission must be paid\ndirectly via DBT within a maximum of 14\ndays.\n3. An unemployment allowance is provided if\nwork is not given within 15 days of demand.\nHow many of the above statements are correct?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "All three"
      },
      {
        "id": "D",
        "text": "None"
      }
    ],
    "correctOption": "C",
    "explanation": "• The Viksit Bharat – Guarantee for Rozgar and Ajeevika Mission (Gramin) [VB–G RAM G] Act, 2025 \nwas enacted as a successor to the Mahatma Gandhi National Rural Employment Guarantee Act \n(MGNREGA), 2005, with the objective of expanding rural livelihood opportunities while retaining \nthe rights-based approach to employment. Hence, Statement 1 is correct. \n• The Act emphasizes timely wage payments through the Direct Benefit Transfer (DBT) mechanism to \nensure transparency, reduce leakages, and provide financial security to workers. Under the \nframework of the mission, wages are required to be credited directly into beneficiaries’ bank \naccounts within the prescribed period, with a maximum limit of 14 days for transfer. This provision \nseeks to address one of the major criticisms of earlier rural employment programmes—delayed \nwage payments. Therefore, Statement 2 is correct. \n• The legislation also retains the principle of employment guarantee. If an eligible applicant demands \nwork and employment is not provided within 15 days, the individual becomes entitled to receive an \nunemployment allowance as specified under the Act and its rules. This provision reinforces \naccountability of implementing authorities and preserves the rights-based character of the \nprogramme. Therefore, Statement 3 is also correct.",
    "eliminationTips": [
      "The Viksit Bharat – Guarantee for Rozgar and Ajeevika Mission (Gramin) [VB–G RAM G] Act, 2025",
      "The Act emphasizes timely wage payments through the Direct Benefit Transfer (DBT) mechanism to",
      "The legislation also retains the principle of employment guarantee. If an eligible applicant demands"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q003",
    "number": 3,
    "stem": "Consider the following statements\nregarding the structural changes\nintroduced by Pitt's India Act of 1784:\n1. It established a system of dual control by\ndistinguishing between the commercial and\npolitical functions of the East India Company.\n2. The newly constituted Board of Control was\nempowered to supervise the civil and military\nadministration of British possessions in India,\nwhile the Court of Directors continued to\nmanage the Company's commercial affairs.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "C",
    "explanation": "• \nStatement 1 is correct: Pitt’s India Act of 1784 established a system of dual control by clearly \nseparating the commercial and political activities of the East India Company for the first time. Prior \nto this, the Court of Directors managed all affairs of the Company under the Regulating Act of 1773. \nHence, statement is correct. \n• \nStatement 2 is correct: The Act created a new body called the Board of Control, consisting of six \nprivy councillors, to supervise and direct all operations of the civil and military government and \nrevenues of the British possessions in India. Concurrently, the Court of Directors was allowed to \nretain control over the commercial affairs of the Company, completing the mechanism of dual \ncontrol. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q004",
    "number": 4,
    "stem": "Consider the following institutional\nfeatures:\n1. An independent and impartial judiciary\n2. Constitutionally guaranteed fundamental\nrights that limit arbitrary executive action\n3. Periodic, free and fair elections based on\nuniversal adult franchise\n4. A bicameral legislature providing equal\nrepresentation to all constituent units\nHow many of the above are essential\ninstitutional\nconditions\nfor\nthe effective\nfunctioning of constitutionalism in a modern\ndemocracy?",
    "options": [
      {
        "id": "A",
        "text": "Only two"
      },
      {
        "id": "B",
        "text": "Only three"
      },
      {
        "id": "C",
        "text": "All four"
      },
      {
        "id": "D",
        "text": "None"
      }
    ],
    "correctOption": "B",
    "explanation": "power. It requires institutional mechanisms that restrict the authority of the state to protect individual \nliberties. \n• \nFeature 1 is an essential condition: An independent and impartial judiciary is indispensable for \nconstitutionalism. It acts as the guardian of the constitution, enforces institutional checks and \nbalances, and uses the power of judicial review to strike down arbitrary laws or executive actions. \nHence, statement is correct. \n• \nFeature 2 is an essential condition: Constitutionally guaranteed fundamental rights are a core pillar \nof constitutionalism. They draw a legal boundary around individual liberty that the state cannot \n\n \ncross arbitrarily, ensuring that even a legislative majority is bound by fundamental law. Hence, \nstatement is correct. \n• \nFeature 3 is an essential condition: Periodic, free, and fair elections based on universal adult \nfranchise ensure that political power is held accountable to the people. Without regular \nopportunities to change government, constitutional limits become ineffective. Hence, statement is \ncorrect. \n• \nFeature 4 is NOT an essential condition: While a bicameral legislature can provide checks and \nbalances, it is not a mandatory requirement for constitutionalism. Many modern democracies \noperate effectively with a unicameral legislature (e.g., New Zealand, Sweden) while maintaining \nrobust constitutionalism. Furthermore, providing equal representation to all constituent units is a \nspecific feature of certain federal systems (like the US Senate), not a universal requirement for \nconstitutionalism. Hence, statement is incorrect. \nEssential Elements of Constitutionalism: The concept relies on specific institutional pillars: \n• \nWritten or unwritten fundamental laws that bind the state. \n• \nSeparation of powers among the legislature, executive, and judiciary. \n• \nAn independent judiciary with the power of judicial review. \n• \nThe Rule of Law, ensuring no individual or state organ is above the law. \n• \nFundamental rights and civil liberties.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q005",
    "number": 5,
    "stem": "In a comparative politics seminar focusing\non 'Political Systems', Student 'A' stated\nthat the presence of an independent\njudiciary exercising judicial review is a\nfeature exclusive to federal systems, like\nthe United States or India. Student 'B'\ncountered this by pointing out that while\nan independent arbiter is a structural\nnecessity to resolve center-state\njurisdictional disputes in a federation, a\nunitary state can also choose to establish\nindependent judicial review to protect\nfundamental human rights, even though it\nlacks a dual polity.\nBased on the classification of Unitary and\nFederal systems, select the correct conclusion\nfrom the options given below:",
    "options": [
      {
        "id": "A",
        "text": "Only Student IAI is correct because a unitary system operates under absolute legislative supremacy, which bars any judicial oversight."
      },
      {
        "id": "B",
        "text": "The view of Student 1B' alone is correct because federalism strictly mandates judicial arbitration for division of powers, but unitary structures are not theoretically barred from establishing judicial review."
      },
      {
        "id": "C",
        "text": "The views of both 'A' and 'B' are incorrect because classical federal models like the United States completely exclude judicial review."
      },
      {
        "id": "D",
        "text": "Student 'A' is correct because representation of constituent units in an upper house is the only feature that defines a judicial tribunal but views of student B is incorrect."
      }
    ],
    "correctOption": "B",
    "explanation": "• \nAnalysis of Student 'A's statement: Student 'A' is incorrect. The presence of an independent \njudiciary with the power of judicial review is not exclusive to federal systems. A unitary state can \nchoose to incorporate judicial review into its constitutional framework. \n• \nAnalysis of Student 'B's statement: Student 'B' is correct. In a federal system (like the US or India), \nan independent judiciary is a structural and existential necessity to act as an impartial arbiter and \nresolve jurisdictional disputes between the center and the constituent states over the division of \npowers. However, a unitary system (where supreme power is concentrated in the central \ngovernment) is not theoretically or practically barred from establishing judicial review. A unitary \nstate can empower its courts to review executive and legislative acts to safeguard fundamental \nhuman rights or ensure compliance with a codified constitution. \n(a) is incorrect: Unitary systems do not inherently operate under absolute legislative \nsupremacy. For example, France and Japan are unitary states, yet they possess constitutional \ncourts or supreme courts that exercise judicial review over legislation. \no (b) is correct: It accurately identifies that while judicial arbitration is a mandatory feature for \nresolving division-of-power conflicts in federalism, unitary structures are fully capable of \nimplementing judicial review. \no (c) is incorrect: The United States is the classical model of federalism, and it famously \nestablished the doctrine of judicial review through the landmark Supreme Court judgment \nMarbury v. Madison (1803). \no (d) is incorrect: The representation of constituent units in an upper house (like the Senate or \nRajya Sabha) is a political feature of federalism; it does not define or constitute a judicial \ntribunal.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q006",
    "number": 6,
    "stem": "With reference to the Government of India\nAct of 1919, consider the following\nstatements:\n1. It introduced dyarchy at the central level by\ndividing administrative subjects into\nReserved and Transferred categories.\n2. It introduced a bicameral legislature at the\ncentral level, consisting of the Council of\nState and the Legislative Assembly.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "B",
    "explanation": "• \nStatement 1 is incorrect: The Government of India Act of 1919 (Montagu-Chelmsford Reforms) \nintroduced dyarchy at the provincial level, not at the central level. It divided the provincial \nadministrative subjects into two categories: 'Reserved' (administered by the Governor with his \n\n \nexecutive council without accountability to the legislature) and 'Transferred' (administered by the \nGovernor with the advice of ministers responsible to the Legislative Council). Dyarchy at the central \nlevel was later introduced by the Government of India Act of 1935. Hence, statement is incorrect. \n• \nStatement 2 is correct: The Act of 1919 introduced a bicameral legislature at the central level for \nthe first time, replacing the Indian Legislative Council. The central legislature was split into two \nhouses: an Upper House called the Council of State and a Lower House called the Legislative \nAssembly. Both houses featured a majority of members chosen through direct elections. Hence, \nstatement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q007",
    "number": 7,
    "stem": "Which one of the following enactments\nmarked the beginning of administrative\ncentralisation in British India by\nsubordinating the Presidencies of Bombay\nand Madras to the Governor-General of\nBengal?",
    "options": [
      {
        "id": "A",
        "text": "Pitt's India Act of 1784"
      },
      {
        "id": "B",
        "text": "Regulating Act of 1773"
      },
      {
        "id": "C",
        "text": "Charter Act of 1813"
      },
      {
        "id": "D",
        "text": "Charter Act of 1833"
      }
    ],
    "correctOption": "B",
    "explanation": "• \nRegulating Act of 1773: This enactment marked the first step toward administrative centralization in \nBritish India. It subordinated the independent Presidencies of Bombay and Madras to the Governor-\nGeneral of Bengal in certain political and diplomatic matters, specifically regarding war and peace. \nPrior to this Act, the three Presidencies functioned completely independent of one another. The Act \nalso designated the Governor of Bengal as the Governor-General of Bengal and created an \nExecutive Council of four members to assist him (Warren Hastings being the first Governor-General). \nHence, statement is correct. \n• \nWhy other options are incorrect: \no (a) Pitt’s India Act of 1784: This Act established the system of dual control by creating the \nBoard of Control to supervise political/military affairs, further refining the existing \ncentralized control rather than initiating it. \no (c) Charter Act of 1813: This Act primarily ended the commercial monopoly of the East India \nCompany in India (except for trade in tea and trade with China) and asserted the sovereignty \nof the British Crown over Company territories. \no (d) Charter Act of 1833: This Act marked the climax/culmination of administrative \ncentralization (not the beginning). It made the Governor-General of Bengal the Governor-\nGeneral of India and vested in him all civil and military powers, completely depriving the \ngovernors of Bombay and Madras of their legislative powers.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q008",
    "number": 8,
    "stem": "With reference to the evolution of civil\nservices recruitment during Company rule,\nconsider the following statements:\n1. The Charter Act of 1833 sought to remove\nrestrictions on the appointment of Indians to\npublic offices under the East India Company.\n2. The Charter Act of 1853 introduced the\nsystem of open competition for recruitment\nto the civil services, paving the way for the\nappointment of the Macaulay Committee on\nCivil Service.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "C",
    "explanation": "• \nStatement 1 is correct: Section 87 of the Charter Act of 1833 explicitly sought to remove racial and \nreligious barriers to employment under the East India Company. It stated that no native of India, nor \nany natural-born subject of His Majesty, should be disabled from holding any place, office, or \nemployment under the Company by reason only of his religion, place of birth, descent, or color. \nAlthough this provision for an open selection process was negated at the time due to stiff \nopposition from the Court of Directors, the statutory attempt itself was introduced by this Act. \nHence, statement is correct. \n• \nStatement 2 is correct: The Charter Act of 1853 successfully stripped the Court of Directors of their \npatronage power and introduced a system of open competitive examinations for the selection and \nrecruitment of covenanted civil servants. This legal mandate paved the way for the appointment of \nthe Committee on the Indian Civil Service (popularly known as the Macaulay Committee) in 1854, \nwhich formulated the regulations for implementing the open competition system that commenced \nin 1855. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q009",
    "number": 9,
    "stem": "Consider the following institutional\narrangements under the Government of\nIndia Act of 1935:\n1. A dispute between a province and the central\ngovernment concerning the distribution of\nlegislative powers is adjudicated by the\nFederal Court.\n2. A provincial governor exercises discretionary\npowers in certain circumstances despite the\nintroduction of provincial autonomy.\n3. The Viceroy administers central subjects\nthrough a functioning system of dyarchy\nestablished under the Act.\nWhich of the above arrangements were provided\nfor under the Government of India Act of 1935?",
    "options": [
      {
        "id": "A",
        "text": "2 only"
      },
      {
        "id": "B",
        "text": "1 and 2 only"
      },
      {
        "id": "C",
        "text": "2 and 3 only"
      },
      {
        "id": "D",
        "text": "1, 2 and 3"
      }
    ],
    "correctOption": "B",
    "explanation": "• \nArrangement 1 is correct: The Government of India Act of 1935 provided for the establishment of a \nFederal Court (which was inaugurated in Delhi in 1937). Under Section 204 of the Act, this court \nwas vested with an exclusive original jurisdiction to decide constitutional disputes between the \nCentral Government (the Federation) and a Province, or between two Provinces, concerning legal \nrights or the distribution of legislative powers. Hence, statement is correct.  \n• \nArrangement 2 is correct: Although the Act of 1935 introduced Provincial Autonomy by abolishing \nprovincial dyarchy and establishing responsible governments run by elected Indian ministers, it did \nnot grant absolute power to the ministries. The provincial governors retained extensive \ndiscretionary powers and could exercise their \"individual judgment\" under specific safeguards—\nsuch as maintaining public tranquility, protecting minorities, and safeguarding the rights of civil \nservants. Hence, statement is correct.  \n• \nArrangement 3 is incorrect: While the Act of 1935 provided for the introduction of dyarchy at the \ncentral level (dividing federal subjects into 'Reserved' like defense and external affairs, and \n'Transferred' categories), this central structure was tied to the proposed \"All-India Federation.\" \nBecause the princely states refused to join, the federal part of the Act never came into operation. \nConsequently, dyarchy was never actually established or implemented at the center, and the central \nexecutive continued to function under the provisions of the older Government of India Act of 1919 \nuntil 1946. Hence, statement is incorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q010",
    "number": 10,
    "stem": "The demand for a Constituent Assembly\nto frame an independent Constitution for\nIndia was officially asserted by the Indian\nNational Congress for the first time in\n1935,\nfollowing\nits\ninitial\nconceptualization by whom among the\nfollowing in 1934?",
    "options": [
      {
        "id": "A",
        "text": "Mahatma Gandhi"
      },
      {
        "id": "B",
        "text": "M.N. Roy"
      },
      {
        "id": "C",
        "text": "Jawaharlal Nehru"
      },
      {
        "id": "D",
        "text": "Subhas Chandra Bose"
      }
    ],
    "correctOption": "B",
    "explanation": "• \nThe idea of a Constituent Assembly for India was first put forward by Manabendra Nath Roy (M.N. \nRoy), a pioneer of the communist movement in India and an advocate of radical democratism, in \nthe year 1934. Following his proposal, the Indian National Congress (INC) officially demanded a \nConstituent Assembly to frame an independent Constitution for India for the first time in 1935. \nHence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Making of the Constitution",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q011",
    "number": 11,
    "stem": "Consider the following statements\nregarding the adoption and\ncommencement of the Constitution of\nIndia:\n1. The Constitution was adopted on November\n26, 1949. Consequentially, certain provisions\nrelating to citizenship, elections and the\nprovisional Parliament came into force\nimmediately.\n2. The remaining provisions of the Constitution\ncame into force on January 26, 1950, to\ncommemorate the declaration of Purna\nSwaraj and the observance of Independence\nDay on January 26, 1930.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "C",
    "explanation": "• \nStatement 1 is correct: The Constitution of India was adopted, enacted, and given to the citizens on \nNovember 26, 1949. While the bulk of the constitutional provisions were held back for full \ncommencement later, certain critical provisions came into force immediately on November 26, \n1949. According to Article 394, these immediate provisions included citizenship (Articles 5, 6, 7, 8, \n9), elections (Article 324), provisional Parliament (Article 379), temporary and transitional \nprovisions, and short title. Hence, statement is correct. \n• \nStatement 2 is correct: The remaining provisions of the Constitution came into effect on January \n26, 1950, which is celebrated as Republic Day. This specific date was chosen by the framers due to \nits historical significance: it commemorated the declaration of Purna Swaraj (Complete \nIndependence) following the Lahore Session of the Indian National Congress (December 1929) and \nthe subsequent nationwide observance of India's first \"Independence Day\" on January 26, 1930. \nHence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q012",
    "number": 12,
    "stem": "Which of the following procedural\nsystems was adopted by the Constituent\nAssembly to elect representatives from\nthe British Indian provinces to ensure\nproportional representation for different\ncommunities?",
    "options": [
      {
        "id": "A",
        "text": "First-Past-The-Post System via adult franchise"
      },
      {
        "id": "B",
        "text": "Single transferable vote system via indirect election by provincial assemblies"
      },
      {
        "id": "C",
        "text": "Universal adult suffrage via secret ballot"
      },
      {
        "id": "D",
        "text": "Direct nomination by the Governor-General in Council"
      }
    ],
    "correctOption": "B",
    "explanation": "• \nThe members of the Constituent Assembly from the British Indian provinces were not elected \ndirectly by the people. Instead, they were elected indirectly by the members of the newly formed \nProvincial Legislative Assemblies. The method of voting adopted was the system of proportional \n\n \nrepresentation by means of the single transferable vote. Seats were allocated to each province in \nproportion to their population (roughly one seat per million) and were distributed among three \nmain communities: Muslims, Sikhs, and General (all others), in proportion to their respective \npopulations. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Making of the Constitution",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q013",
    "number": 13,
    "stem": "Consider the following information:\nPersonality\nRole associated with the\nmaking\nof\nthe\nConstitution\n1. Prem Behari Calligrapher of the original\nNarain Raizada\nhandwritten Constitution\n2. Nandalal Bose Led the team of artists that\ndecorated the original\nmanuscript\n3. S. N. Mukerjee Chief Draftsman of the\nConstitution\nthe\n4. H. V. R. Iyengar Secretary\nto\nConstituent Assembly\nHow many of the above pairs are correctly\nmatched?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "Only three"
      },
      {
        "id": "D",
        "text": "All four"
      }
    ],
    "correctOption": "D",
    "explanation": "• \nPair 1 is correctly matched: Prem Behari Narain Raizada was the calligrapher of the original Indian \nConstitution. He handwrote the entire text in a flowing italic style in English, completely free of \ncharge, asking only that his name be signed on every page. Hence, the pair is correct. \n• \nPair 2 is correctly matched: Nandalal Bose, along with his students from Visva-Bharati \n(Shantiniketan) like Beohar Rammanohar Sinha, led the team of artists that illuminated, beautified, \nand decorated the pages of the original handwritten manuscript. Hence, the pair is correct. \n• \nPair 3 is correctly matched: S. N. Mukerjee served as the Chief DraŌsman of the Constitution in the \nConstituent Assembly. Dr. B.R. Ambedkar explicitly praised his ability to put complex proposals into \nclear legal language. Hence, the pair is correct. \n• \nPair 4 is correctly matched: H. V. R. Iyengar (an Indian Civil Service officer) was appointed as the \nSecretary to the Constituent Assembly, overseeing its administrative machinery. Hence, the pair is \ncorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q014",
    "number": 14,
    "stem": "Ms. R, an administrative head of a\nmedical procurement cell, received a\ncomplaint alleging that a newly procured\nbatch of life-saving equipment had minor\ncalibration errors. The chief medical\nofficer advised against suspending the\ndeployment of the machines, stating that\nan immediate inventory freeze would\nleave several emergency wards\ncompletely without equipment, creating\nan immediate threat to patient survival.\nWhich amongst the following actions\nshould Ms. R take now?\n1.\n2.\n3.\nOrder an immediate total recall of all\ndeployed machines from all hospitals, leaving\nemergency wards to manage with zero\ninventory.\nIgnore the complaint completely on the\nassumption that the chief medical officer's\nclinical assessment overrides all procurement\nspecifications.\nDirect the manufacturing company's\ntechnical teams to execute immediate, real-\ntime on-site calibration fixes while utilizing\nalternative, certified backup units where\navailable.\nSelect the answer using the code given below:",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "3 only"
      },
      {
        "id": "C",
        "text": "2 and 3 only"
      },
      {
        "id": "D",
        "text": "1, 2 and 3"
      }
    ],
    "correctOption": "B",
    "explanation": "The above case presents an administrative dilemma requiring a balance between public safety \n(preventing equipment errors) and institutional continuity (preventing an immediate shortage of \nlife-saving equipment). \n• \nAction 1 is incorrect: Ordering an immediate total recall without a backup plan creates a critical \nservice vacuum. Leaving emergency wards with zero inventory poses an immediate, fatal threat to \npatients dependent on life-support systems, making this an extreme and disproportionate \nadministrative action. Hence, statement is incorrect. \n• \nAction 2 is incorrect: Completely ignoring a complaint about calibration errors on life-saving \nmachinery is an abdication of administrative responsibility. It compromises patient safety and \nviolates procurement accountability standards. Hence, statement is incorrect. \n• \nAction 3 is correct: This is a balanced administrative approach. It ensures public safety by \nimmediately correcting the reported calibration errors via real-time, on-site technical interventions. \nSimultaneously, it maintains continuity of medical care by using alternative, certified backup units \nwhere available, preventing a shutdown of emergency services. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q015",
    "number": 15,
    "stem": "Consider the following committees of the\nConstituent Assembly:\n1. Union Powers Committee\n2. Provincial Constitution Committee\n3. Advisory Committee on Fundamental Rights,\nMinorities and Tribal and Excluded Areas\n4. Rules of Procedure Committee\nWhich of the above committees were chaired by\nSardar Vallabhbhai Patel?",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "2 and 3 only"
      },
      {
        "id": "C",
        "text": "1, 3 and 4 only"
      },
      {
        "id": "D",
        "text": "1, 2, 3 and 4"
      }
    ],
    "correctOption": "B",
    "explanation": "The Constituent Assembly appointed several committees to deal with different tasks of constitution-\nmaking. These were divided into major committees and minor committees. \n• \nCommittee 1 was chaired by Jawaharlal Nehru: The Union Powers Committee was one of the \nmajor committees chaired by Pandit Jawaharlal Nehru. He also chaired the Union Constitution \nCommittee and the States Committee. Hence, statement is incorrect. \n• \nCommittee 2 was chaired by Sardar Vallabhbhai Patel: The Provincial Constitution Committee was \na major committee headed directly by Sardar Vallabhbhai Patel. Hence, statement is correct. \n• \nCommittee 3 was chaired by Sardar Vallabhbhai Patel: The Advisory Committee on Fundamental \nRights, Minorities and Tribal and Excluded Areas was a massive, overarching major committee \nchaired by Sardar Vallabhbhai Patel. This committee had five sub-committees, including the \n\n \nFundamental Rights Sub-Committee (chaired by J.B. Kripalani) and the Minorities Sub-Committee \n(chaired by H.C. Mookerjee). Hence, statement is correct. \n• \nCommittee 4 was chaired by Dr. Rajendra Prasad: The Rules of Procedure Committee was chaired \nby the President of the Constituent Assembly, Dr. Rajendra Prasad. He also chaired the Steering \nCommittee and the Finance and Staff Committee. Hence, statement is incorrect. \nHence, out of the listed committees, only 2 and 3 were chaired by Sardar Vallabhbhai Patel. Hence, option \n(b) is the correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q016",
    "number": 16,
    "stem": "Consider the following statements\nregarding the evolution of budgetary\npowers of legislative councils under the\nIndian Councils Act of 1892:\n1. The Act allowed members of the legislative\ncouncils to discuss the annual financial\nstatement, subject to certain restrictions.\n2. The Act empowered members to move\nsubstantive resolutions and vote on\nindividual items of the budget.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "A",
    "explanation": "• \nStatement 1 is correct: The Indian Councils Act of 1892 expanded the functions of the legislative \ncouncils and gave the members the power to discuss the annual financial statement (budget). \nHowever, this power was highly restricted as the discussion was general in nature, and members \nwere not allowed to change or alter the financial provisions proposed by the government. Hence, \nstatement is correct. \n• \nStatement 2 is incorrect: The Indian Councils Act of 1892 did not empower members to vote on \nindividual items of the budget. The Indian Councils Act of 1909 enlarged their deliberative role by \npermiƫng supplementary questions and resolutions on the budget and matters of public interest. \nHowever, meaningful voting powers over demands for grants developed under subsequent \nconstitutional reforms. Hence, statement is incorrect. \nProvisions of the Indian Councils Act of 1892 \n• \nIncrease in Non-Official Members: It increased the number of additional (non-official) members in \nthe Central and Provincial Legislative Councils, though it still maintained an official majority. \n• \nIntroduction of the Nomination Element: While the word \"election\" was not explicitly used in the \ntext of the Act, it introduced an indirect elective element. The Central Legislative Council could \nnominate non-official members based on recommendations from the provincial councils and the \nBengal Chamber of Commerce. \n• \nProvincial Nominations: The Governors of provinces were authorized to nominate non-official \nmembers to provincial councils based on recommendations from bodies like universities, district \nboards, municipalities, and zamindars. \n• \nRight to Ask Questions: Members were given the right to address questions to the executive on \nmatters of public interest, subject to a six-day notice and specific restrictions, though they were \nbarred from asking supplementary questions.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q017",
    "number": 17,
    "stem": "Which of the following constitutional\nfeatures is an absolute structural\nprerequisite for the survival of a Federal\nSystem to ensure that neither the center\nnor the states can unilaterally alter the\ndivision of power?",
    "options": [
      {
        "id": "A",
        "text": "A flexible constitution that can be amended by a simple majority"
      },
      {
        "id": "B",
        "text": "A rigid, written constitution and an independent judiciary"
      },
      {
        "id": "C",
        "text": "The presence of a unicameral national parliament"
      },
      {
        "id": "D",
        "text": "The absolute subordination of regional courts to the executive branch"
      }
    ],
    "correctOption": "B",
    "explanation": "A federal system relies fundamentally on a contractually locked and legally protected division of \npowers between the national government and the regional states. \n• \nWhy option (b) is correct: For a federation to survive and maintain this division of power, two \nabsolute structural prerequisites are necessary: \n1. A rigid, written constitution: A written text is essential to clearly demarcate the boundaries \nof jurisdiction for both levels of government. It must be rigid so that the central government \ncannot unilaterally change, amend, or dissolve the powers of the states through an ordinary \nlegislative process. \n2. An independent judiciary: Because conflicts over jurisdiction and power sharing are \ninevitable, there must be an independent and impartial umpire. The judiciary uses its power \nof judicial review to declare any unilateral encroachment by either the center or the states \nas unconstitutional. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q018",
    "number": 18,
    "stem": "With reference to the sources and nature\nof the Indian Constitution, consider the\nfollowing statements:\n1. The principle of Cabinet Government and the\nrelationship between the executive and the\nlegislature have been derived from the\nGovernment of India Act, 1935.\n2. The philosophical part of the Constitution,\nincluding the Fundamental Rights and the\nDirective Principles of State Policy, has been\nderived from the Constitution of the United\nStates of America.\n3. The Indian Constitution is described as a\nsystem of bargaining federalism because it is\nfederal in form but unitary in spirit.\nWhich one of the following conclusions based on\nthe above statements is correct?",
    "options": [
      {
        "id": "A",
        "text": "There is only one correct statement."
      },
      {
        "id": "B",
        "text": "There are two correct statements, including statement 3."
      },
      {
        "id": "C",
        "text": "All three statements are correct."
      },
      {
        "id": "D",
        "text": "There is no correct statement."
      }
    ],
    "correctOption": "D",
    "explanation": "• \nStatement 1 is incorrect: The principle of Cabinet Government, collective responsibility, and the \nclose cooperative relationship between the executive and the legislature are derived from the \nBritish (Westminster) Constitution, not the Government of India Act of 1935. The 1935 Act \nprovided the structural blueprint for federal schemes, administrative details, the judiciary, and \nemergency powers, but it did not establish a sovereign parliamentary cabinet system. Hence, \nstatement is incorrect. \n• \nStatement 2 is incorrect: While the Fundamental Rights are derived from the American Constitution \n(Bill of Rights), the Directive Principles of State Policy (DPSP) are derived from the Irish Constitution \n(which in turn had copied them from the Spanish Constitution). Therefore, the entire philosophical \npart cannot be attributed to the United States alone. Hence, statement is incorrect. \n• \nStatement 3 is incorrect: The description of the Indian Constitution as \"federal in form but unitary \nin spirit\" was given by K.C. Wheare, who termed it \"quasi-federal.\" The term \"bargaining \nfederalism\" was coined by Morris Jones to describe the negotiation and resource-sharing processes \nbetween the Center and the States in India's political arena. Hence, statement is incorrect. \nMajor Sources of the Indian Constitution \nThe Indian Constitution borrowed structurally and philosophically from multiple global legal frameworks, \nadapting them to local realities: \n• \nGovernment of India Act of 1935: Federal scheme, Office of Governor, Judiciary, Public Service \nCommissions, Emergency provisions, and administrative details. \n• \nBritish Constitution: Parliamentary government, Rule of Law, Legislative procedure, Single \ncitizenship, Cabinet system, Prerogative writs, Parliamentary privileges, and Bicameralism.  \n• \nUS Constitution: Fundamental Rights, Independence of judiciary, Judicial review, Impeachment of \nthe president, Removal of Supreme Court and High Court judges, and Post of vice-president.  \n• \nIrish Constitution: Directive Principles of State Policy, Nomination of members to Rajya Sabha, and \nMethod of election of the president.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q019",
    "number": 19,
    "stem": "Consider the following statements\nregarding Fundamental Rights:\nStatement-I: The Fundamental Rights\nguaranteed by the Constitution of India are\nmore elaborate than those provided in the\nConstitution of the United States of America.\nStatement-II:\nFundamental Rights are\nregarded as fundamental because they are\nguaranteed by the Constitution and are\nenforceable through courts in case of their\nviolation.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement-I and Statement-II are correct, and Statement-II is the correct explanation for Statement-I."
      },
      {
        "id": "B",
        "text": "Both Statement-I and Statement-II are correct, but Statement-II is not the correct explanation for Statement-I."
      },
      {
        "id": "C",
        "text": "Statement-I is correct, but Statement-II is incorrect."
      },
      {
        "id": "D",
        "text": "Statement-I is incorrect, but Statement-II is correct."
      }
    ],
    "correctOption": "B",
    "explanation": "• \nStatement-I is correct. The Fundamental Rights guaranteed under Part III of the Indian Constitution \nare far more elaborate than those found in the Constitution of any other country, including the USA. \nThe American Bill of Rights contains brief, general declarations of rights, leaving the limitations to be \ncarved out by judicial interpretations over time. In contrast, the Indian Constitution explicitly \nincorporates extensive details, definitions, and specific reasonable restrictions within the text of \neach article itself (e.g., Article 19(2) through 19(6)). Hence, statement is correct. \n• \nStatement-II is correct. Fundamental Rights are called \"fundamental\" because they are enshrined \nand guaranteed by the fundamental law of the land (the Constitution) and are legally enforceable. \nUnder Article 32, individuals can directly approach the Supreme Court for the enforcement of these \nrights, making them justiciable against state action. Hence, statement is correct. \nThe elaborateness is due to the conscious choice of the Indian framers to write down precise limitations \nand restrictions inline, preventing absolute judicial subjectivity, not merely because the rights are \nconstitutionally guaranteed and enforceable (which is true for the US Bill of Rights as well).  \nTherefore, Statement-II is a true standalone fact but does not provide the logical cause or explanation \nfor Statement-I.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q020",
    "number": 20,
    "stem": "Consider the following statements\nregarding procedural and substantive\ndemocracy:\n1. Procedural democracy primarily focuses on\ninstitutional mechanisms such as periodic\nelections, representative institutions and\nestablished rules for the exercise of political\npower.\n2. Substantive democracy goes beyond formal\nprocedures and seeks to ensure the social,\neconomic and institutional conditions\nnecessary for citizens to exercise political\nchoices in a meaningful and equitable\nmanner.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "C",
    "explanation": "• \nStatement 1 is correct: Procedural democracy (also known as formal democracy) is defined by its \nfocus on the regular methods, rules, and structures of governance. It emphasizes the presence of \ninstitutional frameworks such as periodic elections, competitive political parties, representative \nbodies, and adherence to legal procedures. It treats democracy primarily as a form of government \nor a decision-making mechanism. Hence, statement is correct. \n• \nStatement 2 is correct: Substantive democracy goes beyond mere institutional arrangements to \nlook at the actual outcomes of democratic processes. It assesses whether the social, economic, and \ninstitutional conditions are present to allow citizens to exercise their political rights effectively. It \nfocuses on reducing systemic inequalities, ensuring social justice, and guaranteeing that democratic \nchoices are meaningful rather than just a formal ritual. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q021",
    "number": 21,
    "stem": "Which of the following are inconsistent\nwith the principles of a democratic polity?\n1. The military may take control of civilian\ninstitutions when the elected government\nfails to fulfil public expectations.\n2. The press may be subjected to censorship by\nthe government.\n3. The government should be run by elected\nrepresentatives who are accountable to the\npeople.\nSelect the correct answer using the code given\nbelow:",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "2 and 3 only"
      },
      {
        "id": "C",
        "text": "1 and 3 only"
      },
      {
        "id": "D",
        "text": "1, 2 and 3"
      }
    ],
    "correctOption": "A",
    "explanation": "• \nPoint 1 is inconsistent: In a democratic polity, supreme power rests with the people and is exercised \nthrough their elected representatives. Civilian control over the military is an absolute requirement. \nAllowing the military to take control of civilian institutions whenever it deems an elected \ngovernment has failed destroys the constitutional order and replaces democracy with a military \ndictatorship. Hence, statement/point is inconsistent. \n• \nPoint 2 is inconsistent: Freedom of speech and expression, along with a free and independent \npress, is the bedrock of democratic accountability. Subjecting the press to government censorship \nsuppresses dissent, halts public debate, and prevents citizens from forming informed opinions, \nwhich directly violates democratic principles. Hence, statement/point is inconsistent. \n• \nPoint 3 is CONSISTENT: A system where the government is run by elected representatives who are \naccountable to the people through regular elections is the defining characteristic of a representative \ndemocracy. Because this point is consistent, it must not be included in the final selection. Hence, \nstatement/point is consistent.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q022",
    "number": 22,
    "stem": "Which of the following are necessary\nconditions for the successful functioning\nof democracy?\n1. Equality before the law and impartiality in\nadministration\n2. Prevention of the tyranny of the majority over\nminorities\n3. Presence of an effective opposition\n4. A moral order guiding social and political\nconduct\n5. Development of public conscience\nSelect the correct answer using the code given\nbelow:",
    "options": [
      {
        "id": "A",
        "text": "1, 2, 3 and 4 only"
      },
      {
        "id": "B",
        "text": "1, 2, 4 and 5 only"
      },
      {
        "id": "C",
        "text": "1, 3 and 4 only"
      },
      {
        "id": "D",
        "text": "1, 2, 3, 4 and 5"
      }
    ],
    "correctOption": "D",
    "explanation": "• \nCondition 1 is a necessary condition: Equality before the law (Article 14 context) and an impartial \nadministration ensure that the rule of law prevails over arbitrary decree. Without administrative \nimpartiality, democratic processes become a tool for discrimination, destroying public trust in the \nstate. Hence, statement is correct. \n• \nCondition 2 is a necessary condition: True democracy is not merely a majoritarian headcount; it is a \nsystem of limited government that must prevent the \"tyranny of the majority.\" Safeguarding the \nrights of minorities ensures that minority groups are not politically or socially crushed by a \nmajoritarian faction. Hence, statement is correct. \n• \nCondition 3 is a necessary condition: An effective opposition is the lifeblood of a parliamentary \ndemocracy. It acts as a check against executive overreach, demands accountability, offers alternative \npolicies, and ensures that differing viewpoints are voiced in the legislature. Hence, statement is \ncorrect. \n• \nCondition 4 is a necessary condition: A democratic system cannot survive on cold statutory laws \nalone; it requires a foundational moral order and political morality among its participants. If \npoliticians and citizens completely disregard constitutional conventions and ethical conduct, \ninstitutional structures quickly collapse into corruption or authoritarianism. Hence, statement is \ncorrect. \n• \nCondition 5 is a necessary condition: Public conscience refers to a collective sense of social justice \nand shared responsibility. It means citizens do not tolerate injustice, even if that injustice does not \n\n \naffect them personally. This active civic consciousness is critical for keeping governments \naccountable. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q023",
    "number": 23,
    "stem": "Which of the following provisions of the\nConstitution of India are particularly\nrelevant to the promotion of social justice\nand empowerment?\n1.\n2.\n3.\n4.\n5.\nPreamble\nFirst Schedule\nThird Schedule\nFundamental Rights\nDirective Principles of State Policy\nSelect the correct answer using the code given\nbelow:",
    "options": [
      {
        "id": "A",
        "text": "1 and 5 only"
      },
      {
        "id": "B",
        "text": "2, 3 and 4 only"
      },
      {
        "id": "C",
        "text": "1, 4 and 5 only"
      },
      {
        "id": "D",
        "text": "1, 2 and 5 only"
      }
    ],
    "correctOption": "C",
    "explanation": "• \nProvision 1 is relevant: The Preamble explicitly secures to all citizens of India \"Justice, social, \neconomic and political\" and promotes \"Equality of status and of opportunity.\" It serves as the moral \nand philosophical foundation for all social justice and empowerment initiatives in the country. \nHence, statement is correct. \n• \nProvision 2 is incorrect/not relevant: The First Schedule simply lists the States and Union Territories \nof India along with their respective territorial boundaries. It has no direct connection to social \njustice or the empowerment of marginalized communities. Hence, statement is incorrect. \n• \nProvision 3 is incorrect/not relevant: The Third Schedule contains the forms of Oaths or \nAffirmations for constitutional functionaries such as Union Ministers, Members of Parliament, and \nSupreme Court Judges. It does not deal with socio-economic empowerment. Hence, statement is \nincorrect. \n• \nProvision 4 is relevant: The Fundamental Rights (Part III) contain strong, legally enforceable \nmandates for social justice and empowerment. For instance: \no Article 15: Prohibits discrimination on grounds of religion, race, caste, sex, or place of birth, \nand allows special provisions for women, children, and socially and educationally backward \nclasses. \no Article 16: Guarantees equality of opportunity in public employment and enables \nreservations for backward classes. \no Article 17: Abolishes \"Untouchability,\" which is a monumental step toward social justice. \no Articles 23 and 24: Prohibit human trafficking, forced labor, and child labor. Hence, \nstatement is correct. \n• \nProvision 5 is relevant: The Directive Principles of State Policy (Part IV) outline the framework for \nestablishing a welfare state. For instance: \no Article 38: Directs the State to promote the welfare of the people by securing a social order \ninfused with justice—social, economic, and political. \no Article 39: Mandates securing adequate means of livelihood, equitable distribution of \nresources, and equal pay for equal work. \no Article 46: Explicitly directs the State to promote with special care the educational and \neconomic interests of the weaker sections of the people, particularly the Scheduled Castes \n(SCs) and Scheduled Tribes (STs), and to protect them from social injustice. Hence, statement \nis correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q024",
    "number": 24,
    "stem": "Which one of the following Acts provided\nfor the establishment of new legislative\ncouncils for Bengal, the North-Western\nProvinces and Punjab?",
    "options": [
      {
        "id": "A",
        "text": "Indian Councils Act of 1861"
      },
      {
        "id": "B",
        "text": "Indian Councils Act of 1892"
      },
      {
        "id": "C",
        "text": "Indian Councils Act of 1909"
      },
      {
        "id": "D",
        "text": "Government of India Act of 1919"
      }
    ],
    "correctOption": "A",
    "explanation": "• \nIndian Councils Act of 1861: This Act initiated the process of decentralization by restoring the \nlegislative powers to the Bombay and Madras Presidencies (which had been stripped away by the \nCharter Act of 1833).  \no To further expand this legislative devolution, the Act also provided for the establishment of \nnew local legislative councils for other provinces.  \no Under these provisions, legislative councils were subsequently established for Bengal (in \n1862), the North-Western Provinces (in 1886), and Punjab (in 1897). Hence, statement is \ncorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q025",
    "number": 25,
    "stem": "Which of the following correctly explains\nthe meaning of sovereignty in the context\nof India?\n1. No external authority can dictate the policies\nor decisions of the Government of India.\n2. Citizens enjoy freedom of speech and\nexpression.\n3. Citizens are protected against discrimination\non specified grounds.\nSelect the correct answer using the code given\nbelow:",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "1 only"
      },
      {
        "id": "C",
        "text": "1 and 3 only"
      },
      {
        "id": "D",
        "text": "2 and 3 only"
      }
    ],
    "correctOption": "B",
    "explanation": "• \nPoint 1 correctly explains sovereignty: Sovereignty means that a state possesses supreme, \nabsolute, and independent authority over its own territory. It implies that India is neither a \ndependency nor a dominion of any other nation, but an independent state. There is no external \npower or authority above it, and the Government of India is entirely free to conduct its own internal \nand external affairs and dictate its own policies. Hence, statement is correct. \n• \nPoint 2 does not explain sovereignty: The freedom of speech and expression is a fundamental civil \nliberty (guaranteed under Article 19(1)(a) of the Indian Constitution) that relates to the Democratic \nand Republican nature of the polity, ensuring individual freedom. It does not define the sovereign \nexternal independence of the state itself. Hence, statement is incorrect. \n• \nPoint 3 does not explain sovereignty: Protection against discrimination on specified grounds (such \nas religion, race, caste, sex, or place of birth under Article 15) is a measure to ensure social equality \nand justice. While it is a foundational value of the Indian Republic, it is not an element that \nconstitutes or defines state sovereignty. Hence, statement is incorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q026",
    "number": 26,
    "stem": "Consider the following statements\nregarding the Objectives Resolution:\n1. Jawaharlal Nehru moved the Objectives\nResolution in the Constituent Assembly, and\nit was adopted by the Assembly in January\n1947.\n2. Its modified form is reflected in the Preamble\nto the Constitution of India.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "C",
    "explanation": "• \nStatement 1 is correct: The historic Objectives Resolution was moved in the Constituent Assembly \nby Pandit Jawaharlal Nehru on December 13, 1946. AŌer detailed deliberations and debates, it was \nunanimously adopted by the Assembly on January 22, 1947. Hence, statement is correct. \n• \nStatement 2 is correct: The Objectives Resolution laid down the fundamental principles, philosophy, \nand institutional structure that guided the framing of the Constitution. Its modified and condensed \nversion forms the Preamble to the contemporary Constitution of India. Hence, statement is correct. \nThe Objectives Resolution contained several foundational commitments that were subsequently \nintegrated into various parts of the Constitution: \n• \nIndependent Sovereign Republic: India was declared an Independent Sovereign Republic (the \nwords \"Democratic\" and \"Republic\" were firmly embedded into its core text). \n• \nSource of Power: It explicitly stated that all power and authority of the independent Sovereign \nIndia, its constituent parts, and organs of government, are derived directly from the people. \n• \nGuaranteed Freedoms: It promised to secure to all the people of India justice (social, economic, and \npolitical), equality of status and opportunity, and fundamental freedoms of speech, expression, \nbelief, faith, worship, vocation, association, and action, subject to law and public morality. \n• \nSafeguards for Minorities: It mandated that adequate safeguards must be provided for minorities, \nbackward and tribal areas, and depressed and other backward classes. \n• \nIntegrity of the Republic: It pledged to maintain the integrity of the territory of the Republic and its \nsovereign rights on land, sea, and air according to justice and the law of civilized nations.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "The Preamble",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q027",
    "number": 27,
    "stem": "Consider the following information\nregarding the committees of the\nConstituent Assembly and their\nchairpersons:\nCommittee\nUnion\n1.\nCommittee\nChairperson\nPowers awaharlal Nehru\n2. Provincial Constitution Dr. B. R. Ambedkar\nCommittee\n3. Union Constitution Dr. Rajendra Prasad\nCommittee\n4. Minorities Sub-\nCommittee\nB. Kripalani\nHow many of the above pairs are correctly\nmatched?",
    "options": [
      {
        "id": "A",
        "text": "Only one pair"
      },
      {
        "id": "B",
        "text": "Only two pairs"
      },
      {
        "id": "C",
        "text": "Only three pairs"
      },
      {
        "id": "D",
        "text": "All four pairs"
      }
    ],
    "correctOption": "A",
    "explanation": "• \nPair 1 is correctly matched: The Union Powers Committee was chaired by Pandit Jawaharlal Nehru. \nHe also headed the Union Constitution Committee and the States Committee. Hence, this pair is \ncorrect. \n• \nPair 2 is incorrectly matched: The Provincial Constitution Committee was chaired by Sardar \nVallabhbhai Patel, not Dr. B. R. Ambedkar. Dr. Ambedkar was the chairman of the crucial DraŌing \nCommittee. Hence, this pair is incorrect. \n\n \n• \nPair 3 is incorrectly matched: \nThe Union Constitution \nCommittee was chaired by \nJawaharlal Nehru, not Dr. \nRajendra Prasad. Dr. Rajendra \nPrasad chaired the Rules of \nProcedure Committee and the \nSteering Committee. Hence, \nthis pair is incorrect. \n• \nPair 4 is incorrectly matched: \nThe Minorities Sub-Committee \nwas chaired by H. C. \nMookerjee, not J. B. Kripalani. \nJ. B. Kripalani was the \nchairman of the Fundamental Rights Sub-Committee. (Both of these were sub-committees under \nthe overarching Advisory Committee headed by Sardar Patel). Hence, this pair is incorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q028",
    "number": 28,
    "stem": "Which one of the following institutional\narrangements constitutes the defining\nfeature of a parliamentary form of\ngovernment and distinguishes it from a\npresidential system?",
    "options": [
      {
        "id": "A",
        "text": "Complete independence of the judiciary from the legislature"
      },
      {
        "id": "B",
        "text": "Strict separation of powers between the legislature and the executive"
      },
      {
        "id": "C",
        "text": "Fusion of powers, wherein the executive is drawn from and remains accountable to the legislature"
      },
      {
        "id": "D",
        "text": "Presence of a written Constitution that cannot be amended through ordinary legislation"
      }
    ],
    "correctOption": "C",
    "explanation": "The Westminster model or Cabinet Government: In this system, there is no strict separation between the \nlawmakers (legislature) and the policymakers/implementers (executive). The Prime Minister and the \nCabinet must be members of Parliament, and they hold office only as long as they enjoy the confidence of \nthe popular house. Under Article 75(3) of the Indian Constitution, this is operationalized through the \nprinciple of collective responsibility. Hence, statement is correct. \nWhy other options are incorrect: \n• \n(a) is incorrect: The independence of the judiciary is a hallmark of all constitutional democracies, \nincluding both presidential systems (like the USA) and parliamentary systems (like India). It is not a \ndistinguishing factor between the two. \n• \n(b) is incorrect: A strict separation of powers between the legislature and the executive is the \ndefining feature of a Presidential system (like the USA), where the President is elected \nindependently of the legislature and cannot be removed by a simple vote of no confidence. \n• \n(d) is incorrect: A rigid, written constitution is an essential trait of a federal framework, but it does \nnot dictate whether the government is parliamentary or presidential. For instance, the US \n(presidential) and India (parliamentary) both have written constitutions, while the UK \n(parliamentary) relies on an unwritten constitution.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q029",
    "number": 29,
    "stem": "Consider the following statements\nregarding the Preamble to the\nConstitution of India:\n1. It cannot be amended because it is protected\nunder the basic structure doctrine.\n2. It is an independent source of restrictions on\nthe powers of the government.\n3. The Preambles to the Constitutions of both\nIndia and the United States of America begin\nwith the words \"We, the People.\"\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "1 and 3 only"
      },
      {
        "id": "D",
        "text": "3 only"
      }
    ],
    "correctOption": "D",
    "explanation": "• \nStatement 1 is incorrect: The Preamble can be amended, provided that the amendment does not \nalter or destroy its fundamental elements that constitute part of the \"basic structure\" of the \nConstitution. The Supreme Court settled this matter in the landmark Kesavananda Bharati case \n(1973). In fact, the Preamble has been amended once via the 42nd Constitutional Amendment Act \nof 1976, which added three new words: Socialist, Secular, and Integrity. Hence, statement is \nincorrect. \n• \nStatement 2 is incorrect: The Preamble is neither a direct source of power to the legislature nor an \nindependent source of prohibitions or restrictions upon the powers of the government. It is non-\njusticiable, meaning its provisions are not directly enforceable in a court of law. Its primary utility is \nas an interpretive key to clarify ambiguous articles throughout the main text of the Constitution. \nHence, statement is incorrect. \n\n \n• \nStatement 3 is correct: The Preamble to the Indian Constitution opens with the historic phrase, \n\"We, the People of India...\", which mirrors the opening phrase of the United States Constitution's \nPreamble, \"We the People of the United States...\" This language emphasizes the principle of \npopular sovereignty—that ultimate political authority rests with the citizens. Hence, statement is \ncorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "The Preamble",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q030",
    "number": 30,
    "stem": "Consider the following pairs regarding\ncertain features of the Constitution of\nIndia and the countries from which they\nwere borrowed:\nFeature\n1. Cabinet system\nSource\nConstitution of the\nUnited States of\nAmerica\n2. Vesting of residuary Canadian\npowers with the Centre Constitution\n3. Advisory jurisdiction French Constitution\nof the Supreme Court\n4. Freedom of trade, Japanese\ncommerce\nintercourse\nand Constitution\nHow many of the above pairs are correctly\nmatched?",
    "options": [
      {
        "id": "A",
        "text": "Only one pair"
      },
      {
        "id": "B",
        "text": "Only two pairs"
      },
      {
        "id": "C",
        "text": "Only three pairs"
      },
      {
        "id": "D",
        "text": "All four pairs"
      }
    ],
    "correctOption": "A",
    "explanation": "• \nPair 1 is incorrectly matched: The Cabinet system, collective responsibility of the executive to the \nlegislature, and parliamentary privileges are borrowed from the British (Westminster) Constitution, \nnot from the USA. The United States operates under a presidential system with a strict separation of \npowers. Hence, this pair is incorrect. \n• \nPair 2 is correctly matched: The structural concept of a strong federation, which explicitly includes \nthe vesting of residuary powers in the Centre (Article 248) and the appointment of state governors \nby the Centre, is borrowed from the Canadian Constitution. Hence, this pair is correct. \n• \nPair 3 is incorrectly matched: The Advisory jurisdiction of the Supreme Court (Article 143) is also \nborrowed from the Canadian Constitution, not the French Constitution. The French Constitution \nprimarily contributed the ideals of liberty, equality, fraternity, and the concept of a \"Republic\" in the \nPreamble. Hence, this pair is incorrect. \n• \nPair 4 is incorrectly matched: The provisions relating to the freedom of trade, commerce, and \nintercourse (Article 301) along with the concept of a Concurrent List and the joint siƫng of the two \nHouses of Parliament are borrowed from the Australian Constitution. The Japanese Constitution \ncontributed the specific phrase \"Procedure established by law\" (Article 21). Hence, this pair is \nincorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q031",
    "number": 31,
    "stem": "In the context of the Preamble to the\nConstitution of India, what does the term\n\"Democratic\" signify?",
    "options": [
      {
        "id": "A",
        "text": "A form of government in which each organ respects the powers and jurisdiction of the other organs"
      },
      {
        "id": "B",
        "text": "A system in which the ultimate authority of governance rests with the people"
      },
      {
        "id": "C",
        "text": "A political arrangement in which regional units derive their authority from the national government"
      },
      {
        "id": "D",
        "text": "A system in which individuals are free from legal restrictions and special privileges"
      }
    ],
    "correctOption": "B",
    "explanation": "The term \"Democratic\" in the Preamble signifies a system of governance based on the doctrine of \npopular sovereignty—the idea that the ultimate authority and supreme power of governance rest \nwith the people. It means that the rulers derive their legitimacy directly through the consent of the \ngoverned, which is exercised through regular, free, and fair elections. Hence, option (b) is correct. \n• India practices an indirect democracy, specifically a Parliamentary Democracy, where the people do \nnot vote directly on laws (unlike direct democracy tools like referendum, initiative, recall, or \nplebiscite). Instead, citizens elect representatives who form the legislature and executive, running \nthe administration on their behalf and remaining accountable to them.",
    "eliminationTips": [
      "India practices an indirect democracy, specifically a Parliamentary Democracy, where the people do"
    ],
    "subject": "polity",
    "topic": "The Preamble",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q032",
    "number": 32,
    "stem": "Under the parliamentary system in India,\nwhat is the maximum period for which a\nperson may continue as a Union Minister\nwithout being a member of either House\nof Parliament?",
    "options": [
      {
        "id": "A",
        "text": "Six weeks"
      },
      {
        "id": "B",
        "text": "Three months"
      },
      {
        "id": "C",
        "text": "Six months"
      },
      {
        "id": "D",
        "text": "One year"
      }
    ],
    "correctOption": "C",
    "explanation": "Under the parliamentary system in India, a person who is not a member of either the Lok Sabha or \nthe Rajya Sabha can be appointed as a Union Minister (or even the Prime Minister). However, they \ncannot hold this position indefinitely. \n• \nAccording to Article 75(5) of the Constitution of India, a minister who for any period of six \nconsecutive months is not a member of either House of Parliament shall at the expiration of that \nperiod cease to be a minister. \n• \nThis means the individual must secure a seat in either the Lok Sabha (via a general election or a bye-\nelection) or the Rajya Sabha (via election or nomination) within a maximum period of six months \nfrom the date of their appointment. If they fail to do so, they automatically lose their ministerial \nporƞolio. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q033",
    "number": 33,
    "stem": "Which of the following best illustrates the\nprinciple of separation of powers in the\nIndian Constitution?",
    "options": [
      {
        "id": "A",
        "text": "Lok Sabha and Rajya Sabha having equal legislative powers."
      },
      {
        "id": "B",
        "text": "President and Prime Minister sharing executive powers."
      },
      {
        "id": "C",
        "text": "Judiciary, Executive, and Legislature functioning independently."
      },
      {
        "id": "D",
        "text": "States and Union having concurrent legislative powers."
      }
    ],
    "correctOption": "C",
    "explanation": "The principle of separation of powers is a doctrine of constitutional law under which the three \nbranches of government (executive, legislative, and judicial) are kept separate. This system is \ndesigned to prevent any one branch from exercising the core functions of another. The intent is to \nprovide a system of checks and balances where each branch has distinct powers and \nresponsibilities. \nRole of Separation of Powers in the Indian Constitution \n• \nChecks and Balances: Each branch of government has the authority to limit the powers of the other \nbranches, ensuring a balance of power. \n• \nIndependent Judiciary: The judiciary operates independently of the executive and legislative \nbranches, allowing for impartial interpretation and application of laws. \n• \nDistinct Responsibilities: Each branch has its own specific functions and duties, reducing the risk of \npower concentration and abuse. \nHence, option (c) is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q034",
    "number": 34,
    "stem": "Consider the following statements:\n1.\n2.\nParliamentary democracy, based on the\ncabinet form of government, forms part of\nthe basic structure of the Constitution of\nIndia.\nA balanced federal structure requires that the\nUnion refrain from unwarranted interference\nin matters falling exclusively within the\ndomain of the States.\nWhich of the statements given above is/are\nincorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "D",
    "explanation": "• \nStatement 1 is correct: The Supreme Court of India has held in multiple landmark judgments—\nincluding the seminal Kesavananda Bharati v. State of Kerala (1973) and Indira Nehru Gandhi v. Raj \nNarain (1975)—that democracy, a representative parliamentary structure, and the cabinet system \nform an immutable foundation of our constitutional setup. These elements are protected under the \nBasic Structure Doctrine, meaning they cannot be destroyed or abrogation by Parliament using its \namending powers under Article 368. Because this statement is correct, it cannot be selected as \nincorrect. Hence, statement is correct. \n• \nStatement 2 is correct: A balanced federal polity relies entirely on co-equal, constitutionally \nprotected spheres of competence for both the Union and the States. The division of legislative \npowers under the Seventh Schedule ensures that both levels of government derive their authority \ndirectly from the Constitution. In the historic S.R. Bommai v. Union of India (1994) judgment, the \nSupreme Court firmly declared that the States have an independent constitutional existence and are \nnot mere administrative extensions or subordinates of the Union. Therefore, maintaining a healthy, \nbalanced federation requires the Union to strictly respect this distribution and avoid unwarranted \ninterference in exclusive state matters. Because this statement is also correct, it cannot be selected \nas incorrect.  \nHence, option (d) is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Union and its Territory",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q035",
    "number": 35,
    "stem": "With reference to the Government of\nIndia Act of 1919 and the Government of\nIndia Act of 1935, consider the following\nstatements:\n1. Both Acts provided for dyarchy, although at\ndifferent levels of government.\n2. The Government of India Act of 1919\nprovided for indirect elections to the Central\nLegislature, whereas the Government of India\nAct of 1935 introduced direct elections.\n3. While the Government of India Act of 1919\nintroduced bicameralism at the Centre, the\nGovernment of India Act of 1935 extended it\nto certain provinces as well.\nWhich of the statements given above are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "2 and 3 only"
      },
      {
        "id": "C",
        "text": "1 and 3 only"
      },
      {
        "id": "D",
        "text": "1, 2 and 3"
      }
    ],
    "correctOption": "C",
    "explanation": "• \nStatement 1 is correct: Both Acts incorporated the concept of dyarchy (dual governance), but \napplied it at different levels. The Government of India Act of 1919 introduced dyarchy at the \nprovincial level by dividing provincial subjects into \"Transferred\" and \"Reserved\" categories. The \nGovernment of India Act of 1935 abolished dyarchy in the provinces (introducing provincial \nautonomy instead) and provided for the adoption of dyarchy at the Central level, dividing federal \nsubjects into Reserved and Transferred categories. Hence, statement is correct. \n• \nStatement 2 is incorrect: The Government of India Act of 1919 introduced direct elections in the \ncountry for the first time for a majority of seats in both houses of the Central Legislature, though \nthe franchise was highly restricted based on property, tax, and education. On the other hand, the \nGovernment of India Act of 1935 proposed a complicated mix; for the proposed Federal Assembly \n(Lower House) at the Centre, it surprisingly recommended a system of indirect elections from the \nprovincial assemblies, departing from the 1919 direct system. Hence, statement is incorrect. \n\n \n• \nStatement 3 is correct: The Government of India Act of 1919 introduced a bicameral legislature at \nthe Centre for the first time, consisting of a Council of State (Upper House) and a Legislative \nAssembly (Lower House). The Government of India Act of 1935 extended this bicameral design to 6 \nout of the 11 provinces (Bengal, Bombay, Madras, Bihar, Assam, and the United Provinces), making \ntheir provincial legislatures consist of a Legislative Council (Upper House) and a Legislative Assembly \n(Lower House). Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q036",
    "number": 36,
    "stem": "Consider the following statements:\n1. A Constitution provides publicly known rules\nthat facilitate coordination among members\nof a society.\n2. The legal enforceability of such rules assures\ncitizens that others are also expected to\nfollow them.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "C",
    "explanation": "• \nStatement 1 is correct: The first and most basic function of a Constitution is to provide a set of \nbasic, publicly known rules that allow for minimal coordination among members of a society. In a \nlarge, diverse society, people have varying interests, beliefs, and backgrounds. For them to live \ntogether peacefully, they require a framework of predictable, universally applicable rules that \noutline their rights, duties, and social boundaries. Hence, statement is correct. \n• \nStatement 2 is correct: A mere declaration of rules is not enough; they must be legally enforceable. \nThis legal enforceability provides reassurance to every citizen. If there were no guarantee that \nothers would follow these rules, it would be irrational for any individual to follow them. The \nknowledge that the state has the authority to enforce these laws assures citizens that others are \nalso bound by and expected to follow the same standards. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q037",
    "number": 37,
    "stem": "Consider the following:\n1. Providing basic rules for coordination among\nmembers of society\n2. Specifying the institutions authorised to\nexercise decision-making powers\n3. Placing limitations on the authority of the\ngovernment\nWhich of the above are recognised as functions\nof a Constitution?",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "2 and 3 only"
      },
      {
        "id": "C",
        "text": "1 and 3 only"
      },
      {
        "id": "D",
        "text": "1, 2 and 3"
      }
    ],
    "correctOption": "D",
    "explanation": "All three points outline the foundational functions of a constitution as recognized in political theory \nand constitutional philosophy: \n• \nFunction 1 is a recognized function: A core, primary function of a constitution is to provide a set of \nbasic, publicly known rules that allow for minimal coordination and predictability among members \nof a diverse society. Without these basic, legally enforceable rules, individuals cannot live together \nsecurely or harmoniously. Hence, statement is correct. \n• \nFunction 2 is a recognized function: A constitution specifies the institutional architecture of the \nstate. It defines who will hold decision-making power, how those authorities will be constituted \n(e.g., through elections), and who is legally authorized to make laws for the polity. For example, the \nIndian Constitution allocates legislative powers between Parliament and State Legislatures under \nthe Seventh Schedule. Hence, statement is correct. \n• \nFunction 3 is a recognized function: A constitution is not just an instrument of state power; it is an \ninstrument to limit state power. It places fundamental limits on what a government can impose on \nits citizens, ensuring that governance does not degenerate into tyranny. These limits are typically \noperationalized through a bill of rights, such as the Fundamental Rights (Part III) of the Indian \nConstitution, which the government cannot ordinarily transgress. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q038",
    "number": 38,
    "stem": "The Constitution of India acquired\nsubstantial public authority despite not\nbeing subjected to a nationwide\nreferendum primarily because:",
    "options": [
      {
        "id": "A",
        "text": "It was approved by the British Parliament before its commencement."
      },
      {
        "id": "B",
        "text": "It was drafted by leaders who enjoyed public credibility and reflected a broad national consensus."
      },
      {
        "id": "C",
        "text": "It was framed through direct voting by citizens on every constitutional provision."
      },
      {
        "id": "D",
        "text": "It retained the administrative structure established under colonial rule without major modifications."
      }
    ],
    "correctOption": "B",
    "explanation": "The Constituent Assembly of India was not elected through universal adult franchise, nor was the \nfinal Constitution submitted to a nationwide referendum. Despite this, it acquired immense, \nunquestioned public authority. This legitimacy flowed directly from the exceptional public \ncredibility of the leaders who draŌed it.  \n• Figures like Dr. B.R. Ambedkar, Jawaharlal Nehru, Sardar Vallabhbhai Patel, and Rajendra Prasad had \nspent decades leading the freedom struggle, earning the trust of the masses.  \n• Furthermore, the draŌing process was not a majoritarian imposition; it involved exhaustive debates, \npetitions from the public, and consensus-building that reflected a broad cross-section of national \naspirations. Hence, option (b) is correct.",
    "eliminationTips": [
      "Figures like Dr. B.R. Ambedkar, Jawaharlal Nehru, Sardar Vallabhbhai Patel, and Rajendra Prasad had",
      "Furthermore, the draŌing process was not a majoritarian imposition; it involved exhaustive debates,"
    ],
    "subject": "polity",
    "topic": "Making of the Constitution",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q039",
    "number": 39,
    "stem": "Consider the following statements\nregarding the composition of the\nConstituent Assembly under the Cabinet\nMission Plan:\n1. Seats were allotted to provinces and princely\nstates broadly in proportion to their\nrespective populations.\n2. Seats in the provinces were distributed\namong the Muslim, Sikh and General\ncategories in proportion to their populations.\n3. Representatives of the princely states were\nelected by universal adult franchise.\nWhich of the statements given above are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "2 and 3 only"
      },
      {
        "id": "C",
        "text": "1 and 3 only"
      },
      {
        "id": "D",
        "text": "1, 2 and 3"
      }
    ],
    "correctOption": "A",
    "explanation": "• \nStatement 1 is correct: Under the formulation laid down by the Cabinet Mission Plan of 1946, each \nprovince and princely state (or group of small states) was allotted seats in the Constituent Assembly \nbroadly in proportion to their respective populations. The ratio was fixed roughly at one seat for \nevery one million (10 lakh) people. Hence, statement is correct. \n• \nStatement 2 is correct: The seats allocated to each British province were divided among three main \ncommunities in proportion to their population shares. These three recognized categories were \nMuslims, Sikhs, and General (which included all non-Muslim and non-Sikh populations, such as \nHindus, Scheduled Castes, Anglo-Indians, and Indian Christians). Hence, statement is correct. \n• \nStatement 3 is incorrect: The representatives of the princely states were not elected by universal \nadult franchise. Instead, the Cabinet Mission Plan stipulated that the methods of selecting these \nrepresentatives were to be determined through consultation. Ultimately, they were chosen via \nnomination by the rulers/princes of those states. Because of this dual setup, the Constituent \nAssembly was a partly elected and partly nominated body. Hence, statement is incorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Making of the Constitution",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q040",
    "number": 40,
    "stem": "Consider the following statements\nregarding the Constituent Assembly after\nthe Partition of India:\n1.\n2.\n3.\nMembers elected from territories that\nbecame part of Pakistan ceased to be\nmembers of the Constituent Assembly of\nIndia.\nThe strength of the Constituent Assembly\nwas reduced to 299 members.\nThe Constitution was signed by 299 members\non January 26, 1950.\nWhich of the statements given above are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "2 and 3 only"
      },
      {
        "id": "C",
        "text": "1 and 3 only"
      },
      {
        "id": "D",
        "text": "1, 2 and 3"
      }
    ],
    "correctOption": "A",
    "explanation": "• \nStatement 1 is correct: Following the implementation of the Mountbatten Plan of June 3, 1947, and \nthe subsequent partition of the country, a separate Constituent Assembly was set up for Pakistan. \nConsequently, the members who had been elected from the territories that went over to Pakistan \n(such as West Punjab, East Bengal, Sind, Baluchistan, and the North-West Frontier Province) ceased \nto be members of the Constituent Assembly of India. Hence, statement is correct. \n• \nStatement 2 is correct: Due to the exit of the members from the Pakistani territories, the total \nstrength of the Indian Constituent Assembly dropped from its original layout of 389 members down \nto 299 members. Out of these, the strength of the British provinces was reduced from 296 to 229, \nand the princely states' quota dropped from 93 to 70. Hence, statement is correct. \n• \nStatement 3 is incorrect: The draŌ of the Constitution was finalized and adopted on November 26, \n1949. Out of the total 299 members, only 284 members were actually present in the Assembly \nchamber on January 24, 1950 (not January 26, 1950) to append their signatures to the historic \nmaster copies of the Constitution. Hence, statement is incorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Making of the Constitution",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q041",
    "number": 41,
    "stem": "Which one of the following provisions was\naccepted by the Constituent Assembly\nwith virtually no debate?",
    "options": [
      {
        "id": "A",
        "text": "Parliamentary form of government"
      },
      {
        "id": "B",
        "text": "Federal distribution of powers"
      },
      {
        "id": "C",
        "text": "Universal adult suffrage"
      },
      {
        "id": "D",
        "text": "Protection of the right to property"
      }
    ],
    "correctOption": "C",
    "explanation": "The provision for Universal Adult Suffrage—granting the right to vote to every citizen who reached \na certain age, regardless of gender, caste, literacy, wealth, or religion—was accepted by the \nConstituent Assembly with virtually no debate or dissent. This consensus was unique and historic.  \n• \nThe framers, having witnessed the masses participate passionately in the freedom struggle, held an \nabsolute, deep-rooted conviction that a democratic India could only exist if every single adult citizen \nwas treated as an equal political stakeholder from day one.  \n• \nAll other major provisions underwent intense, prolonged scrutiny and disagreement before text was \nfinalized.  \n• \nUniversal adult suffrage is operationalized under Article 326 of the Indian Constitution, which \nmandates that elections to the Lok Sabha and the State Legislative Assemblies shall be based on \nadult suffrage. \nHence, option (c) is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Union and its Territory",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q042",
    "number": 42,
    "stem": "Consider the following statements\nregarding the Objectives Resolution:\n1. It declared India to be an independent,\nsovereign republic.\n2. It affirmed that the authority of the\nConstitution would flow from the people.\n3. It envisaged safeguards for minorities,\nbackward classes and tribal areas.\nWhich of the statements given above are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "2 and 3 only"
      },
      {
        "id": "C",
        "text": "1 and 3 only"
      },
      {
        "id": "D",
        "text": "1, 2 and 3"
      }
    ],
    "correctOption": "D",
    "explanation": "• \nStatement 1 is correct: The historic Objectives Resolution, moved by Pandit Jawaharlal Nehru on \nDecember 13, 1946, explicitly declared its solemn resolve to proclaim India as an Independent \nSovereign Republic. (The word \"Independent\" was later condensed as India transitioned to a \nRepublic, but it was central to the original text). Hence, statement is correct. \n• \nStatement 2 is correct: The resolution firmly established the principle of popular sovereignty. It \nstated that all power and authority of the sovereign independent India, its constituent parts, and \norgans of government, are derived directly from the people. Hence, statement is correct. \n• \nStatement 3 is correct: The resolution included an explicit social charter which mandated that \nadequate safeguards shall be provided for minorities, backward and tribal areas, and depressed \nand other backward classes to ensure their protection and equitable advancement. Hence, \nstatement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q043",
    "number": 43,
    "stem": "India adopted a parliamentary system\nbroadly influenced by the British model.\nHowever, the Indian system differs from\nthe British system in certain respects.\nConsider the following statements:\nThe British Parliament is sovereign in matters\n1.\nof legislation, whereas the legislative powers\nof the Parliament of India are limited by the\nConstitution.\n2. In India, cases involving a substantial\nquestion of law relating to the interpretation\nof the Constitution are decided by a\nConstitution Bench of the Supreme Court.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "C",
    "explanation": "• \nStatement 1 is correct: In the United Kingdom, the constitutional system is built around the \nprinciple of the Sovereignty of Parliament (or legislative supremacy). Because the UK lacks a \ncodified written constitution, its Parliament can pass, amend, or repeal any law by a simple majority, \nand no court can declare its acts void. In contrast, the Parliament of India is not sovereign; its power \nis created, bounded, and regulated by a written Constitution. If India's Parliament passes a law that \nbreaches constitutional boundaries or violates the Basic Structure Doctrine, the judiciary has the \npower to strike it down via judicial review. Hence, statement is correct. \n• \nStatement 2 is correct: Under the mandate of Article 145(3) of the Indian Constitution, any case \nthat involves a \"substantial question of law as to the interpretation of this Constitution,\" or any \npresidential reference made under Article 143 (advisory jurisdiction), must be heard and decided by \na Constitution Bench consisting of a minimum of five judges of the Supreme Court. The UK does \nnot have a comparable written template requiring a mandatory constitutional bench structure for \nlegislative interpretation. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q044",
    "number": 44,
    "stem": "The Charter Act of 1853 introduced which\none of the following changes for the first\ntime?",
    "options": [
      {
        "id": "A",
        "text": "It separated the legislative and executive functions of the Governor-General's Council."
      },
      {
        "id": "B",
        "text": "It ended the commercial activities of the East India Company."
      },
      {
        "id": "C",
        "text": "It created the office of the Governor-General of India with authority over British territories in India."
      },
      {
        "id": "D",
        "text": "It introduced provincial autonomy in British India."
      }
    ],
    "correctOption": "A",
    "explanation": "The Charter Act of 1853 was a significant constitutional milestone because, for the very first time, it \nseparated the legislative and executive functions of the Governor-General’s Council. It added six \nnew members to the council specifically tasked with lawmaking, called Legislative Councillors. This \ncreated a separate, 12-member Central Legislative Council (oŌen referred to as the Indian \nLegislative Council), which functioned as a mini-parliament, adopting the same legislative \nprocedures as the British Parliament. Hence, option (a) is correct. \nCharter Act of 1853  \n• Open Competition for Civil Services: The Act introduced an open competitive examination system \nfor the recruitment and selection of civil servants. This threw the coveted Covenanted Civil Service \nopen to Indians as well, leading to the appointment of the Macaulay Committee (Committee on \nthe Indian Civil Service) in 1854. \n• Introduction of Local Representation: For the very first time, the Act introduced local \nrepresentation into the Indian Central Legislative Council. Out of the six new legislative members, \nfour were appointed by the local (provincial) governments of Madras, Bombay, Bengal, and Agra. \n• Indefinite Extension of the Company: Unlike the earlier Charter Acts of 1793, 1813, and 1833, \nwhich renewed the East India Company's charter for fixed periods of 20 years, the 1853 Act \npermitted the Company to retain possession of Indian territories \"during the pleasure of the \nCrown.\" This clear lack of a timeline indicated that the British Home Government could take over \n\n \ndirect governance at any moment—a transition that was ultimately triggered by the Revolt of 1857 \nand codified via the Government of India Act of 1858.",
    "eliminationTips": [
      "Open Competition for Civil Services: The Act introduced an open competitive examination system",
      "Introduction of Local Representation: For the very first time, the Act introduced local",
      "Indefinite Extension of the Company: Unlike the earlier Charter Acts of 1793, 1813, and 1833,"
    ],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q045",
    "number": 45,
    "stem": "The Preamble to the Constitution declares\nIndia to be a Republic. In this context,\nconsider the following statements:\n1. The head of the State holds office for a fixed\ntenure and does not derive authority through\nhereditary succession.\n2. The head of the State must necessarily be\nelected directly by the citizens.\n3. Public offices are not reserved for members\nof a hereditary or privileged class.\n4. Political sovereignty ultimately rests with the\npeople rather than with the nominal head of\nthe State.\nWhich of the statements given above are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1, 2 and 3 only"
      },
      {
        "id": "B",
        "text": "1, 3 and 4 only"
      },
      {
        "id": "C",
        "text": "2 and 4 only"
      },
      {
        "id": "D",
        "text": "1, 2, 3 and 4"
      }
    ],
    "correctOption": "B",
    "explanation": "The concept of a \"Republic\" in democratic theory and constitutional jurisprudence carries specific \nstructural and philosophical meanings: \n• \nStatement 1 is correct: The fundamental defining feature of a republic is that the head of the State \nis an elected individual who holds office for a fixed tenure, explicitly rejecting any form of dynastic \nor hereditary succession (such as a monarchy like the United Kingdom). In India, the President is the \nhead of the State, elected for a fixed term of five years. Hence, statement is correct. \n• \nStatement 2 is incorrect: A republic does not require the head of State to be elected directly by the \ncitizens. It simply requires that the position be elected rather than hereditary. The election can be \ndirect (as in the United States or France) or indirect (as in India, where the President is elected \nindirectly by an electoral college consisting of elected members of Parliament and State Legislative \nAssemblies). Hence, statement is incorrect. \n• \nStatement 3 is correct: A republic signifies the complete absence of any privileged class. \nConsequently, all public offices—from the highest constitutional posts to local administrative \npositions—are opened up to every citizen without any discrimination or hereditary reservations. \nHence, statement is correct. \n• \nStatement 4 is correct: In a republic, political sovereignty vests entirely in the collective hands of \nthe people, rather than being concentrated in a single individual like a king or a nominal head of \nState. The people are the ultimate source of all political authority. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "The Preamble",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q046",
    "number": 46,
    "stem": "Consider the following statements\nregarding voting rights in India:\n1. The right to vote is not a Fundamental Right\nor a common-law right.\n2. A person confined in prison, whether as a\nconvict or an undertrial prisoner, can cast a\nvote through a postal ballot.\nWhich of the statements given above is/are\nincorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "B",
    "explanation": "• \nStatement 1 is correct: In Indian constitutional jurisprudence, the right to vote is classified as a \nConstitutional/Statutory Right under Article 326, rather than a Fundamental Right (Part III) or a \ncommon-law right. The Supreme Court established this explicitly in landmark rulings like Kuldip \nNayar v. Union of India (2006) and Anukul Chandra Pradhan v. Union of India (1997), affirming that \nthe right to vote is an endowment created by the Constitution and regulated by statutes, which can \nbe restricted by laws passed by Parliament on valid constitutional grounds. Hence, statement 1 is \ncorrect.  \n• \nStatement 2 is incorrect: According to Section 62(5) of the Representation of the People Act, 1951, \nthere is a blanket ban on voting by individuals confined in a prison, whether they are serving a \nsentence as a convict or are detained as an undertrial prisoner awaiting judgment. They cannot \ncast a vote through a postal ballot or any other regular polling method. The only exception explicitly \nallowed to vote via postal ballots under this section consists of individuals placed under preventive \ndetention. Hence, statement 2 is incorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q047",
    "number": 47,
    "stem": "Consider the following statements\nStatement-I: Parliamentary system is based\non the doctrine of separation of powers\nbetween the two organs.\nStatement-II: Indian Parliament is not a\nsovereign body like the British Parliament.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I"
      },
      {
        "id": "B",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I"
      },
      {
        "id": "C",
        "text": "Statement-I is correct but Statement-II is incorrect"
      },
      {
        "id": "D",
        "text": "Statement-I is incorrect but Statement-II is correct"
      }
    ],
    "correctOption": "D",
    "explanation": "The parliamentary system is based on the principle of cooperation and co-ordination between the \nlegislative and executive organs while the presidential system is based on the doctrine of \nseparation of powers between the two organs. \n \nEven though the Indian Parliamentary System is largely based on the British pattern, there are some \nfundamental differences between the two. For example, the Indian Parliament is not a sovereign \n\n \nbody like the British Parliament. Further, the Indian State has an elected head (republic) while the \nBritish State has hereditary head (monarchy).",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q048",
    "number": 48,
    "stem": "Consider the following features:\n1. Dual executive\n2. Collective responsibility of the executive to\nthe legislature\n3. Dissolution of the Lower House before the\ncompletion of its normal tenure\n4. Strict separation of powers between the\nlegislature and the executive\nHow many of the above are characteristic\nfeatures of a presidential system of\ngovernment?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "Only three"
      },
      {
        "id": "D",
        "text": "All four"
      }
    ],
    "correctOption": "A",
    "explanation": "Explanation: Only statement 4 is correct. A presidential system is generally based on a single \nexecutive and a strict separation of powers between the executive and the legislature. The \nexecutive does not remain collectively responsible to the legislature. Since both the executive and \nthe legislature ordinarily enjoy fixed tenures, the President does not dissolve the Lower House \nbefore the completion of its term. \nMajor Features of a Presidential System \n1. Single executive \n2. Separate election of the President and legislators \n3. Fixed tenure of the executive \n4. Absence of collective responsibility to the legislature \n5. Separation of executive and legislative membership \n6. Possibility of different political parties controlling the executive and legislature \n7. Absence of dissolution of the Lower House by the President \n8. Strict separation of powers",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q049",
    "number": 49,
    "stem": "Consider the following statements\nregarding the Constitution of India:\n1. The Constitution of India is the lengthiest\nwritten Constitution in the world.\n2. The Government of India Act, 1919\ncontributed significantly to the lengthy\nnature of the Constitution, as several of its\nadministrative provisions were incorporated\ninto it.\n3. The inclusion of detailed administrative\nprovisions and the need to accommodate the\ndiversity of the country contributed to the\nlengthy nature of the Constitution.\nWhich one of the following conclusions based on\nthe above statements is correct?",
    "options": [
      {
        "id": "A",
        "text": "All three statements are correct."
      },
      {
        "id": "B",
        "text": "There are two correct statements, and statement 3 is one of them."
      },
      {
        "id": "C",
        "text": "There is only one correct statement."
      },
      {
        "id": "D",
        "text": "There is no correct statement."
      }
    ],
    "correctOption": "B",
    "explanation": "• \nStatement 1 is correct: The Constitution of India holds the distinction of being the lengthiest \nwritten constitution in the world. Originally compiled with 395 Articles (divided into 22 Parts) and 8 \nSchedules, subsequent amendments have expanded its layout significantly over the years. Hence, \nstatement is correct.  \n• \nStatement 2 is incorrect: It was the Government of India Act of 1935 (not the Act of 1919) that \ncontributed most significantly to the bulky and detailed nature of the Indian Constitution. The Act of \n1935 was itself an exceptionally long and complex legal document passed by the British Parliament. \nThe framers of the Indian Constitution borrowed its structural skeleton and adapted a massive \nchunk of its operational and administrative machinery directly into the text. Hence, statement is \nincorrect.  \n• \nStatement 3 is correct: The vast length of the Indian Constitution is attributed to several historical \nand geographical factors. Unlike other federal models (such as the United States) where states have \ntheir own distinct constitutions, the Indian Constitution serves as a single, unified document for \nboth the Union and the States. To manage a country of immense geographical size and deep \ncultural, linguistic, and socio-economic diversity, detailed administrative rules, emergency \nprovisions, and distinct safeguards for minorities and scheduled areas had to be meticulously \nspelled out to prevent future institutional friction. Hence, statement is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q050",
    "number": 50,
    "stem": "Consider the following statements with\nreference to the Constitution of India:\n1. There is no Article in the Constitution of India\nthat specifies that the Constitution of India\nwill be officially called the 'Constitution of\nIndia'.\n2. There is no Article in the Constitution of India\nthat specifies that the Indian Independence\nAct, 1947 and Government of India Act, 1935\nstand repealed.\n3. There is no Article in the Constitution of India\nthat mentions 26th January, 1950 as the date\nof the commencement of the Constitution of\nIndia.\nWhich one of the following conclusions based on\nthe above statements is correct?",
    "options": [
      {
        "id": "A",
        "text": "All three statements are correct."
      },
      {
        "id": "B",
        "text": "There is no correct statement."
      },
      {
        "id": "C",
        "text": "There are two correct statements that include statement 3."
      },
      {
        "id": "D",
        "text": "There is only one correct statement."
      }
    ],
    "correctOption": "B",
    "explanation": "All three statements are incorrect because the Constitution of India contains explicit, dedicated \nArticles in its final part (Part XXII) that specifically address the short title, commencement, and \nrepeals: \n• \nStatement 1 is incorrect: Article 393 of the Constitution explicitly outlines its short title. It states \nverbatim: \"This Constitution may be called the Constitution of India.\" Hence, statement is incorrect. \n• \nStatement 2 is incorrect: Article 395 of the Constitution explicitly deals with repeals. It mandates \nthat the Indian Independence Act, 1947, and the Government of India Act, 1935, together with all \n\n \nenactments amending or supplementing the latter Act, are hereby repealed. Hence, statement is \nincorrect. \n• \nStatement 3 is incorrect: Article 394 explicitly mentions the date of commencement. It states that \nwhile certain provisions (like citizenship, elections, and provisional parliament) came into force \nimmediately on November 26, 1949, the remaining provisions of this Constitution shall come into \nforce on January 26, 1950, which is referred to in this Constitution as the commencement of this \nConstitution. Hence, statement is incorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q051",
    "number": 51,
    "stem": "In a seminar, speaker 'P' explained that\nunder the Montagu-Chelmsford Reforms\nof 1919, a dual system of governance\ncalled 'Dyarchy' was successfully\nintroduced at the Central level to divide\nexecutive responsibilities. A researcher\n'QI corrected the speaker, stating that the\n1919 Act introduced Dyarchy strictly at\nthe Provincial level, whereas it was the\nGovernment of India Act of 1935 that\nproposed Dyarchy at the Center.\nBased on the statutory provisions of pre-\nconstitution acts, select the correct conclusion\nfrom the options given below:",
    "options": [
      {
        "id": "A",
        "text": "Speaker IPI is entirely correct in his administrative classification of the 1919 Act."
      },
      {
        "id": "B",
        "text": "Researcher 'Q' is correct regarding the territorial and structural placement of Dyarchy under both Acts."
      },
      {
        "id": "C",
        "text": "Both IPI and 'QI are incorrect because Dyarchy was a feature introduced solely by the Morley-Minto Reforms of 1909."
      },
      {
        "id": "D",
        "text": "Speaker IP' is correct because provincial matters were kept completely unitary and centralized until the 1935 Act."
      }
    ],
    "correctOption": "B",
    "explanation": "• \nResearcher 'Q' is entirely accurate regarding the historical and structural placement of Dyarchy (dual \ngovernance). The Government of India Act of 1919 introduced Dyarchy strictly at the provincial \nlevel, spliƫng provincial subjects into \"Transferred\" and \"Reserved\" categories. The Act of 1919 \nmaintained a bicameral but unitary/centralized setup at the Centre without any division of \nexecutive responsibility. It was the Government of India Act of 1935 that abolished provincial \nDyarchy (replacing it with provincial autonomy) and proposed the introduction of Dyarchy at the \nCenter, dividing federal subjects into Reserved and Transferred categories. Hence, option (b) is \ncorrect. \n• \nWhy other options are incorrect: \no (a) is incorrect: Speaker 'P' is wrong because Dyarchy was not introduced at the Central level \nby the 1919 Act. \no (c) is incorrect: The Morley-Minto Reforms of 1909 introduced separate electorates for \nMuslims, not Dyarchy. \no (d) is incorrect: Under the 1919 Act, provincial matters were explicitly demarcated and \nseparated from central matters via the devolution rules, meaning they were not kept \ncompletely unitary or centralized.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q052",
    "number": 52,
    "stem": "Consider the following statements\nregarding the Mountbatten Plan of 1947:\n1. The successor dominions were free to decide\nwhether they wished to remain within the\nBritish Commonwealth.\n2. The Legislative Assemblies of Punjab and\nBengal were required to decide the question\nof partition through an absolute majority of\ntheir total membership.\n3. British paramountcy over the princely states\nwas not to be transferred to either successor\ngovernment.\n4. The future of both Sindh and Sylhet was to be\ndetermined after consultation with tribal\nrepresentatives.\nWhich of the statements given above are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "2 and 4 only"
      },
      {
        "id": "B",
        "text": "1, 2 and 3 only"
      },
      {
        "id": "C",
        "text": "1, 2 and 4 only"
      },
      {
        "id": "D",
        "text": "1 and 3 only"
      }
    ],
    "correctOption": "D",
    "explanation": "The Mountbatten Plan, also known as the 3 June Plan, provided for the transfer of power on the \nbasis of dominion status. The successor authorities could subsequently decide whether they wished \nto remain within the British Commonwealth. Therefore, statement 1 is correct. \nThe Legislative Assemblies of Punjab and Bengal were to meet in two sections: one representing \nMuslim-majority districts and the other representing the remaining districts. If a simple majority of \neither section favoured partition, the province would be divided. Therefore, statement 2 is \nincorrect. \nBritish paramountcy over the princely states was to lapse rather than be transferred to either of the \nsuccessor governments. Therefore, statement 3 is correct. \nThe Sindh Legislative Assembly was empowered to take its own decision. A referendum was to be \nheld in Sylhet to determine whether it would remain within Assam or join Eastern Bengal. The \nprovision relating to consultation with tribal representatives was relevant to British Baluchistan and \nthe frontier tribal areas, not to Sindh and Sylhet. Therefore, statement 4 is incorrect.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q053",
    "number": 53,
    "stem": "In a truly egalitarian society, the\npresence of which of the following is\nminimized?",
    "options": [
      {
        "id": "A",
        "text": "Competition"
      },
      {
        "id": "B",
        "text": "Merit"
      },
      {
        "id": "C",
        "text": "Discrimination"
      },
      {
        "id": "D",
        "text": "Ambition"
      }
    ],
    "correctOption": "C",
    "explanation": "Egalitarianism is a philosophical perspective that emphasizes equality and equal treatment across \nvarious dimensions such as social, economic, political, and cultural contexts. An egalitarian society \nseeks to reduce or eliminate inequalities and ensure that all individuals have equal opportunities \nand rights. \n\n \nDiscrimination is directly opposed to the principles of egalitarianism. A truly egalitarian society \nstrives to minimize and eliminate discrimination in all its forms, whether based on race, gender, \nreligion, socioeconomic status, or other factors. Reducing discrimination ensures that all individuals \nhave equal access to opportunities and are treated fairly. \nHence, option (c) is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q054",
    "number": 54,
    "stem": "With reference to the Pradhan Mantri\nGram Sadak Yojana (PMGSY), consider the\nfollowing statements:\n1. It was launched in the year 2000 as a\ncentrally sponsored scheme.\n2. It is implemented under the Ministry of Rural\nDevelopment.\n3. Its core objective is to provide all-weather\nroad connectivity to eligible rural habitations.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "2 and 3 only"
      },
      {
        "id": "C",
        "text": "1 and 3 only"
      },
      {
        "id": "D",
        "text": "1, 2 and 3"
      }
    ],
    "correctOption": "D",
    "explanation": "The Pradhan Mantri Gram Sadak Yojana (PMGSY) is a massive nation-wide program launched to \nprovide all-weather road connectivity to unconnected habitations in rural areas. It is a key \ncomponent of India’s rural development and poverty reduction strategy. \n• \nStatement 1 is correct: PMGSY was launched on December 25, 2000. While it was originally \nlaunched as a 100% Centrally Sponsored Scheme, the funding pattern was later changed to a 60:40 \nratio between the Centre and the States (and 90:10 for North Eastern and Himalayan States) \nfollowing the recommendations of the 14th Finance Commission. \n• \nStatement 2 is correct: The Ministry of Rural Development (MoRD) is the nodal ministry for the \nimplementation of the scheme. The National Rural Infrastructure Development Agency (NRIDA) \nprovides operational and technical support to the ministry. \n• \nStatement 3 is correct: The primary objective is to provide all-weather road connectivity (roads \nthat can be used during all seasons, including the rainy season) to eligible unconnected habitations. \nThe population threshold for eligibility is generally: \no Plain areas: 500 persons and above. \no Hill States, Desert Areas, and Tribal Areas: 250 persons and above. \nHence, all three statements are correct. \nhttps://www.pmindia.gov.in/en/news_updates/cabinet-approves-continuation-of-pradhan-mantri-gram-\nsadak-yojana-iii-pmgsy-iii-beyond-march-2025-upto-march-2028/",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q055",
    "number": 55,
    "stem": "PRARAMBH 2026, recently launched by\nthe Government of India, is best\ndescribed as:",
    "options": [
      {
        "id": "A",
        "text": "A scheme to provide tax exemptions to MSMEs under the new Income Tax Act, 2025"
      },
      {
        "id": "B",
        "text": "A nationwide awareness campaign to facilitate smooth implementation of the Income Tax Act, 2025"
      },
      {
        "id": "C",
        "text": "A digital platform for filing income tax returns using blockchain technology"
      },
      {
        "id": "D",
        "text": "A financial assistance programme for states to improve tax collection efficiency"
      }
    ],
    "correctOption": "B",
    "explanation": "Context: The Government of India has launched PRARAMBH 2026, a nationwide awareness \ncampaign to facilitate smooth implementation of the Income Tax Act, 2025 effective from 1 April \n2026. \n• \nIt reflects a shiŌ towards simplified, technology-driven and citizen-centric tax administration with \ndigital tools like Website 2.0 and AI chatbot Kar Saathi. \nAbout PRARAMBH 2026: \nWhat it is? \n• \nPRARAMBH 2026 (Policy Reform and Responsible Action for Mission Viksit Bharat) is a nationwide \nawareness and outreach campaign aimed at educating taxpayers about the provisions, rules, and \ncompliance requirements of the new Income Tax Act, 2025. \nOrganisation Involved: \n• \nMinistry of Finance (Department of Revenue): Nodal authority framing policy and overseeing \nimplementation of the new Income Tax Act, 2025. \n• \nCentral Board of Direct Taxes (CBDT): Apex body administering direct taxes and executing \nPRARAMBH outreach and reforms. \nAim: \n• \nEnsures taxpayers and officials adapt seamlessly to updated provisions and compliance systems. \n• \nBuilds trust-based taxation where awareness reduces evasion and encourages honest reporting. \n• \nFocuses on clarity, reduced disputes, and citizen-friendly processes in tax administration. \nKey Features: \n\n \n• \nMultimedia Outreach Campaign: Uses diverse media plaƞorms to ensure wide and \neffective dissemination of tax-related information. \n• \nTaxpayer Guidance Material: Provides simplified FAQs and tutorials to make complex provisions \neasily understandable. \n• \nAI Chatbot ‘Kar Saathi’: Offers real-time, accessible assistance for taxpayer queries, reducing \ndependency on officials. \n• \nIncome Tax Website 2.0: Enhances user experience through better navigation, faster services, and \nimproved interface. \n• \nMultilingual Communication: Ensures inclusivity by delivering tax information in multiple regional \nlanguages. \n• \nCapacity Building Workshops: Trains officials nationwide to ensure efficient and uniform \nimplementation of the new Act. \n• \nMyGov Engagement Initiatives: Encourages citizen participation through quizzes and digital \nawareness campaigns. \n• \nAaykar Seva Kendras Support: Provides physical help centres to assist taxpayers lacking digital \naccess.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q056",
    "number": 56,
    "stem": "Consider the following statements with\nreference to coffee Plantation in India:\nStatement l: Indian coffee plantations are bio-\ndiverse, cultivating spices like pepper and\ncardamom alongside coffee.\nStatement II: India is the only coffee producer\ngrowing 100% sun-grown coffee, making it\nglobally unique.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement I and Statement II are correct and Statement II explains Statement I"
      },
      {
        "id": "B",
        "text": "Both Statement I and Statement II are correct but Statement II does not explain Statement I"
      },
      {
        "id": "C",
        "text": "Statement I is correct but Statement II is incorrect"
      },
      {
        "id": "D",
        "text": "Statement I is not correct but Statement II is correct"
      }
    ],
    "correctOption": "C",
    "explanation": "Explanation: \nStatement I is correct: Indian coffee plantations are known for their biodiversity, as coffee is \ncultivated under two-tier shade canopies that include over 50 tree species. Alongside coffee, spices \nlike pepper, cardamom, and vanilla are commonly grown, contributing to the ecological richness \nand unique flavor profiles of Indian coffee. \nStatement II is incorrect: India is globally unique because it grows 100% shade-grown coffee, not \nsun-grown coffee. Shade-grown coffee refers to cultivation under natural canopy trees, which helps \nmaintain biodiversity, improves coffee quality, and supports sustainable agriculture. \nCoffee Production in India \n• \nWhat it is? \no India is the 7th largest coffee producer globally, contributing 3.5% to world production, and \n5th largest exporter globally (5% of world exports). \n• \nVarieties grown: \no Arabica: Kents, S.795, Cauvery (Catimor), Selection 9 (Sln.9). \no Robusta: Various high-yielding selections. \n• \nProduction data: \no India produces around 3.5–4 lakh tonnes annually, with Karnataka contributing ~70%, \nfollowed by Kerala and Tamil Nadu. \n• \nClimatic conditions: \no Cultivated under two-tier shade canopies with 50+ tree species. \no Arabica grown at 1000-1500m and Robusta at 500-1000m. \no Requires 1600-2500 mm rainfall and cool-humid climate (15°C–25°C for Arabica). \n• \nUniqueness of Indian Coffee: \no India is the only country that grows 100% shade-grown coffee, known for mild acidity, full-\nbodied flavour, and fine aroma. \no Indian plantations are bio-diverse—spices like pepper, cardamom, and vanilla are grown \nalongside coffee. \no Geographical Indication (GI) tagged coffees: five regional & two specialty varieties. \no Historic origins trace back 400 years to Baba Budan’s planting in Karnataka.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q057",
    "number": 57,
    "stem": "Who had proposed the resolution for\nadopting \"Jana Gana Mana\" as the\nNational Anthem in the Constituent\nAssembly?",
    "options": [
      {
        "id": "A",
        "text": "Dr. B.R. Ambedkar"
      },
      {
        "id": "B",
        "text": "Jawaharlal Nehru"
      },
      {
        "id": "C",
        "text": "Dr. Rajendra Prasad"
      },
      {
        "id": "D",
        "text": "Sardar Vallabhbhai Patel"
      }
    ],
    "correctOption": "C",
    "explanation": "The National Anthem of India, \"Jana Gana Mana,\" was written by the Nobel laureate \nRabindranath Tagore. The Constituent Assembly of India had to decide on the national symbols, \nincluding the National Anthem, during its session. \nDr. Rajendra Prasad was the President of the Constituent Assembly and later became the first \nPresident of India. He proposed the resolution for adopting \"Jana Gana Mana\" as the National \nAnthem of India. On 24th January 1950, just two days before the Constitution came into effect, Dr. \nRajendra Prasad proposed this resolution, which was accepted by the Constituent Assembly. \nhttps://eparlib.nic.in/bitstream/123456789/763227/1/cad_24-01-1950.pdf",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Making of the Constitution",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q058",
    "number": 58,
    "stem": "How many of the following personalities\nserved as members of the Drafting\nCommittee at some point during its\nfunctioning?\n1. B. L. Mitter\n2. D. P. Khaitan\n3. T. T. Krishnamachari\n4. N. Madhava Rau\nSelect the correct answer using the code given\nbelow:",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "Only three"
      },
      {
        "id": "D",
        "text": "All four"
      }
    ],
    "correctOption": "D",
    "explanation": "DraŌing Committee was set up on August 29, 1947. It was this committee that was entrusted with \nthe task of preparing a draŌ of the new Constitution. It consisted of seven members. They were: \n1. Dr. B.R. Ambedkar (Chairman) \n2. N. Gopalaswamy Ayyangar \n3. Alladi Krishnaswamy Ayyar \n4. Dr. K.M. Munshi \n5. Syed Mohammad Saadullah \n6. N. Madhava Rau (He replaced B.L. Mitter who resigned due to ill-health) \n7. T.T. Krishnamachari (He replaced D.P. Khaitan who died in 1948) \nHence, option (d) is correct.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Historical Underpinnings",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q059",
    "number": 59,
    "stem": "Which of the following scenarios best\nillustrates a violation of the Principle of\nNatural Justice?",
    "options": [
      {
        "id": "A",
        "text": "A judge recuses themselves from a case involving a family member."
      },
      {
        "id": "B",
        "text": "An impartial committee is appointed to review a disciplinary case."
      },
      {
        "id": "C",
        "text": "A manager conducts a disciplinary hearing against an employee where the manager is the complainant."
      },
      {
        "id": "D",
        "text": "An independent arbitrator is chosen to resolve a business dispute."
      }
    ],
    "correctOption": "C",
    "explanation": "The principle of natural justice is a fundamental concept in administrative law and jurisprudence \nthat ensures fairness in legal and administrative proceedings. Natural justice embodies two \nprimary rules aimed at preventing injustice and ensuring fair decision-making processes. \nKey Principles of Natural Justice \n1. Audi Alteram Partem (Hear the Other Side): This principle mandates that no one should be \ncondemned unheard. It ensures that all parties affected by a decision have the opportunity to \npresent their case, respond to evidence, and provide their perspective. \n2. Nemo Judex in Causa Sua (No One Should Be a Judge in Their Own Cause): This principle asserts \nthat decision-makers must be impartial and unbiased. It prevents conflicts of interest by ensuring \nthat those who have a personal interest in the outcome of a decision do not participate in making \nthat decision. \nExample: Judges, officials, or any decision-making authority must recuse themselves from cases \nwhere they have a personal interest, a pre-existing bias, or any potential conflict of interest. \nIn the above situations given in the question, the manager, being the complainant, has a personal \ninterest in the case and cannot be considered impartial. By acting as both the complainant and the \nadjudicator, the manager compromises the fairness and objectivity of the disciplinary process.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q060",
    "number": 60,
    "stem": "The Pan-Asia Power Grid Initiative,\nrecently seen in news, is associated with\nwhich of the following institutions?",
    "options": [
      {
        "id": "A",
        "text": "World Bank"
      },
      {
        "id": "B",
        "text": "Asian Development Bank"
      },
      {
        "id": "C",
        "text": "International Monetary Fund"
      },
      {
        "id": "D",
        "text": "New Development Bank"
      }
    ],
    "correctOption": "B",
    "explanation": "The Pan-Asia Power Grid (PAPG) initiative is a flagship project championed by the Asian \nDevelopment Bank (ADB). It aims to create an integrated regional power market across Asia by \nlinking the national grids of various countries. \n• \nObjective: The primary goal is to enhance energy security and facilitate the transition to clean \nenergy. By interconnecting grids, countries with surplus renewable energy (like hydropower in \n\n \nBhutan or solar/wind in Central Asia) can export power to countries with high demand but limited \nrenewable potential. \n• \nIt fosters cross-border power trade, reduces the overall cost of electricity, and improves grid \nstability. It is particularly focused on sub-regions like the Greater Mekong Subregion (GMS) and the \nSouth Asia Subregional Economic Cooperation (SASEC). \n• \nThe ADB's Role: The ADB provides not only the necessary financing for the massive infrastructure \n(transmission lines and converter stations) but also technical assistance to harmonize regulatory \nand legal frameworks between participating nations. \nThe Asian Development Bank (ADB) will back $70 billion in new energy and digital infrastructure \ninitiatives by 2035, aiming to connect power grids, expand cross-border electricity trade, and \nimprove broadband access across Asia and the Pacific. \nhttps://www.adb.org/news/adb-launches-70-billion-push-connect-asia-power-grids-digital-networks\\",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q061",
    "number": 61,
    "stem": "Consider the following statements:\nStatement I: The Indian Constitution is\ncharacterized as quasi-federal, presenting a\nunique hybrid of federal and unitary features.\nStatement II: The Constitution establishes a\ndual polity with a clear division of powers\nbetween the Union and the States under the\nSeventh Schedule.\nStatement III: Unitary features such as single\ncitizenship, an integrated judiciary, and\nemergency provisions override state autonomy\nunder specific circumstances.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement II and Statement Ill are correct and both of them explain Statement I"
      },
      {
        "id": "B",
        "text": "Both Statement II and Statement Ill are correct but only one of them explains Statement"
      },
      {
        "id": "C",
        "text": "Only one of the Statements II and Ill is correct and that explains Statement I"
      },
      {
        "id": "D",
        "text": "Neither Statement II nor Statement Ill is correct"
      }
    ],
    "correctOption": "A",
    "explanation": "• Statement I is correct. The Indian Constitution is oŌen described as quasi-federal, federal with a \nunitary bias, or a federation sui generis. While it establishes a federal structure by dividing powers \nbetween different levels of government, it simultaneously incorporates several unitary features that \nstrengthen the Union. This unique combination distinguishes India from classical federations such as \nthe United States. \n• Statement II is correct and explains Statement I. A fundamental characteristic of federalism is the \nexistence of a dual polity, comprising the Union and the States. The Constitution provides a clear \ndistribution of legislative powers through the Union List, State List, and Concurrent List under the \nSeventh Schedule. The supremacy of the Constitution and the distribution of powers between \ndifferent levels of government are hallmarks of a federal system. Thus, Statement II explains the \nfederal aspect of the quasi-federal nature mentioned in Statement I. \n• Statement III is also correct and further explains Statement I. India possesses several unitary \nfeatures, including single citizenship, an integrated judicial system, the appointment of Governors \nby the Union, the power of Parliament to legislate on State subjects under certain conditions, and \nextensive emergency provisions. During a National Emergency, the federal structure can assume a \nlargely unitary character, significantly enhancing the powers of the Union government.",
    "eliminationTips": [
      "Statement I is correct. The Indian Constitution is oŌen described as quasi-federal, federal with a",
      "Statement II is correct and explains Statement I. A fundamental characteristic of federalism is the",
      "Statement III is also correct and further explains Statement I. India possesses several unitary"
    ],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q062",
    "number": 62,
    "stem": "Consider the following pairs regarding the\nprominent perspectives of constitutional\nscholars on the nature of Indian\nfederalism:\n1.\n2.\n3.\n4.\nK. C. Wheare — Quasi-Federal State\nGranville Austin — Cooperative Federalism\nMorris Jones — Bargaining Federalism\nSir Ivor Jennings — Federation with a strong\ncentralizing tendency\nWhich of the pairs given above are correctly\nmatched?",
    "options": [
      {
        "id": "A",
        "text": "1 and 2 only"
      },
      {
        "id": "B",
        "text": "2, 3 and 4 only"
      },
      {
        "id": "C",
        "text": "1, 3 and 4 only"
      },
      {
        "id": "D",
        "text": "1, 2, 3 and 4"
      }
    ],
    "correctOption": "D",
    "explanation": "• All four pairs are correctly matched and represent influential scholarly interpretations of the Indian \nfederal system. The Indian Constitution has attracted diverse characterizations because it combines \nboth federal and unitary features. \n• Pair 1: K. C. Wheare described India as a “quasi-federal” state. He observed that while India \npossesses federal characteristics such as a written Constitution, division of powers, and an \nindependent judiciary, the Centre enjoys overriding powers in several situations, making the \nfederation different from classical federations like the United States. \n• Pair 2: Granville Austin coined the idea of “cooperative federalism.” He argued that the \nConstitution seeks cooperation between the Union and States to achieve common national goals \nsuch as social transformation, economic development, and national integration. \n• Pair 3: W. H. Morris-Jones viewed India as an example of “bargaining federalism.” According to him, \nCentre-State relations oŌen involve negotiations, compromises, and political bargaining, especially \nin a multi-party democratic system. \n• Pair 4: Ivor Jennings described India as a “federation with a strong centralizing tendency.” He \nemphasized that the Constitution intentionally grants substantial authority to the Union to maintain \nnational unity and stability.",
    "eliminationTips": [
      "All four pairs are correctly matched and represent influential scholarly interpretations of the Indian",
      "Pair 1: K. C. Wheare described India as a “quasi-federal” state. He observed that while India",
      "Pair 2: Granville Austin coined the idea of “cooperative federalism.” He argued that the",
      "Pair 3: W. H. Morris-Jones viewed India as an example of “bargaining federalism.” According to him,"
    ],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q063",
    "number": 63,
    "stem": "Match the following:\nColumn Column\n(Direct\n(Functional\nDemocracy Mechanism)\nInstrument)\n1.\nReferendum\n2. Initiative\n3. Recall\nCitizen-\nformulated draft\nsubmitted to\npopular vote\nB. Direct vote of\nthe electorate on\nlegislative\na\nmeasure\nC. Removal of an\nelected\nrepresentative\nbefore\ncompletion\nColumn\n(Comparative\nLocal\nApplication)\nSwiss\nCantons and\nUS States\nII. Switzerland\n(Federal level)\nCertain\nIll.\nlocal\npanchayat\nlaws in Indian\nstates\nSelect the correct answer using the code given\nbelow:",
    "options": [
      {
        "id": "A",
        "text": "I-C-lll, 2-A-I, 3-8-11"
      },
      {
        "id": "B",
        "text": "I-A-II, 2-8-1, 3-C-III"
      },
      {
        "id": "C",
        "text": "1-8-1, 2-A-II, 3-C-III"
      },
      {
        "id": "D",
        "text": "1-8-11, 2-A-I, 3-C-III"
      }
    ],
    "correctOption": "D",
    "explanation": "• The question concerns three important instruments of direct democracy, a system in which citizens \nparticipate directly in governmental decision-making rather than exclusively through elected \nrepresentatives. Although India primarily follows representative democracy, these mechanisms are \nwidely used in several countries and, in limited forms, at certain local levels in India. \n• Referendum refers to a direct vote of the electorate on a legislative measure, constitutional \namendment, or public issue. Citizens vote either to approve or reject a proposal already framed by \nthe legislature or government. Switzerland is the most notable example, particularly at the federal \nlevel, where referendums are frequently used for constitutional and policy decisions. Hence, 1-B-II \nis correctly matched. \n• Initiative is a mechanism through which citizens themselves formulate and propose legislation or \nconstitutional amendments. If the proposal secures the required number of signatures, it is placed \nbefore voters for approval. This instrument is widely used in Swiss cantons and several states in the \nUnited States, making 2-A-I the correct match. \n• Recall allows voters to remove an elected representative before the completion of the term \nthrough a prescribed democratic procedure. While India does not provide recall for Members of \nParliament or State Legislatures, some states have introduced recall provisions for local \nrepresentatives under panchayat laws. Therefore, 3-C-III is correctly matched.",
    "eliminationTips": [
      "The question concerns three important instruments of direct democracy, a system in which citizens",
      "Referendum refers to a direct vote of the electorate on a legislative measure, constitutional",
      "Initiative is a mechanism through which citizens themselves formulate and propose legislation or",
      "Recall allows voters to remove an elected representative before the completion of the term"
    ],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q064",
    "number": 64,
    "stem": "Consider the following statements:\nStatement l: Cooperative federalism in India\nhas been structurally reinforced by the\nestablishment of the Goods and Services Tax\n(GST) Council.\nStatement II: The GST Council decision-\nmaking process requires a three-fourths\nmajority of the weighted votes of members\npresent and voting, meaning neither the\nCentre nor the States can unilaterally pass a\ndecision.\nStatement III: Under cooperative federalism,\nthe national and regional governments interact\ncollectively to solve common problems through\nnegotiations and consensus-building.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement II and Statement Ill are correct and both of them explain Statement ,"
      },
      {
        "id": "B",
        "text": "Both Statement II and Statement Ill are correct but only one of them explains Statement"
      },
      {
        "id": "C",
        "text": "Only one of the Statements II and Ill is correct and that explains Statement I"
      },
      {
        "id": "D",
        "text": "Neither Statement II nor Statement Ill is correct"
      }
    ],
    "correctOption": "B",
    "explanation": "• Statement I is correct. The establishment of the GST Council is widely regarded as a major \ninstitutional innovation that has strengthened cooperative federalism in India. It provides a formal \nplaƞorm where the Union and State governments jointly deliberate and decide on indirect tax \npolicies, thereby fostering coordination and consultation. \n• Statement II is correct and explains Statement I. Under Article 279A, decisions of the GST Council \nrequire a three-fourths majority of the weighted votes of members present and voting. The \nCentre's vote carries a weight of one-third, while the States collectively hold two-thirds of the voting \nweight. Since neither the Union nor the States can independently secure the required majority, \ndecisions necessarily involve negotiation, accommodation, and cooperation. This institutional \ndesign directly demonstrates how the GST Council reinforces cooperative federalism. \n• Statement III is also correct, as it accurately describes the concept of cooperative federalism. In \nsuch a system, different levels of government work together to address common issues through \nconsultation, consensus-building, and shared decision-making.  \n• However, Statement III merely provides a general definition of cooperative federalism. It does not \nspecifically explain how the GST Council's constitutional structure or decision-making mechanism \nstrengthens cooperative federalism.",
    "eliminationTips": [
      "Statement I is correct. The establishment of the GST Council is widely regarded as a major",
      "Statement II is correct and explains Statement I. Under Article 279A, decisions of the GST Council",
      "Statement III is also correct, as it accurately describes the concept of cooperative federalism. In",
      "However, Statement III merely provides a general definition of cooperative federalism. It does not"
    ],
    "subject": "polity",
    "topic": "Union and its Territory",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q065",
    "number": 65,
    "stem": "In the context of representative\ndemocracy, which of the following is a\nprimary point of distinction between the\nParliamentary and Presidential forms of\ngovernment?",
    "options": [
      {
        "id": "A",
        "text": "The Parliamentary form ensures a strict separation of powers, whereas the Presidential form relies on a fusion of executive and legislative organs."
      },
      {
        "id": "B",
        "text": "Under the Parliamentary form, the executive is collectively responsible to the legislature, whereas in the Presidential form, the executive is constitutionally independent of the legislature."
      },
      {
        "id": "C",
        "text": "In the Parliamentary form, the Head of State is directly elected by the people, while in the Presidential form, the Head of State is elected by the legislature."
      },
      {
        "id": "D",
        "text": "The Parliamentary form excludes the executive from the membership of the legislature, whereas the Presidential form requires executive members to be legislators."
      }
    ],
    "correctOption": "B",
    "explanation": "• The most fundamental distinction between the Parliamentary and Presidential systems of \ngovernment lies in the relationship between the executive and the legislature. \n• In a Parliamentary system, such as that of India and the United Kingdom, the real executive (Council \nof Ministers headed by the Prime Minister) is drawn from the legislature and remains collectively \nresponsible to the lower house of Parliament. The government continues in office only so long as it \nenjoys the confidence of the legislature. A vote of no-confidence can compel the ministry to resign. \nThus, there is a fusion of powers between the executive and legislative branches. \n• In contrast, in a Presidential system, exemplified by the United States, the President is both the \nHead of State and Head of Government and is elected independently of the legislature for a fixed \nterm. The executive is constitutionally independent of the legislature and is not collectively \nresponsible to it. This arrangement is based on the principle of separation of powers, with distinct \nexecutive, legislative, and judicial branches. \n\n \n• Option (a) reverses the actual characteristics of the two systems. Option (c) incorrectly describes the \nmethod of election of the Head of State. Option (d) is also reversed, since parliamentary executives \nare generally members of the legislature, whereas presidential executives are typically not.",
    "eliminationTips": [
      "The most fundamental distinction between the Parliamentary and Presidential systems of",
      "In a Parliamentary system, such as that of India and the United Kingdom, the real executive (Council",
      "In contrast, in a Presidential system, exemplified by the United States, the President is both the",
      "Option (a) reverses the actual characteristics of the two systems. Option (c) incorrectly describes the"
    ],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q066",
    "number": 66,
    "stem": "During a major urban flooding crisis, Mr.\nA, a District Magistrate, realizes that\nemergency food and medical supplies are\nurgently required in a cut-off informal\nsettlement. However, strict public\nprocurement rules require a minimum 3-\nday tendering process for acquiring\nlogistics and supplies, and bypassing this\nwithout prior departmental approval\ntechnically violates financial regulations.\nSeeking immediate approval will cause a\n24-hour delay, risking lives. He decides to\nbypass the formal tender, procures the\nsupplies immediately from a local vendor\nat market rates, and deploys them,\nintending to seek ex-post facto approval\nlater.\nWhich core principle of public administration is\nbest exemplified by Mr. A's choice to prioritize\nimmediate relief over rigid procedural\ncompliance?",
    "options": [
      {
        "id": "A",
        "text": "Bureaucratic Neutrality"
      },
      {
        "id": "B",
        "text": "Procedural Propriety"
      },
      {
        "id": "C",
        "text": "Structural Hierarchy"
      },
      {
        "id": "D",
        "text": "Administrative Responsiveness"
      }
    ],
    "correctOption": "D",
    "explanation": "Administrative responsiveness refers to the ability of public officials and institutions to respond \npromptly and effectively to citizens' needs, especially during emergencies, disasters, and crises. In \npublic administration, while rules and procedures are important for ensuring accountability and \ntransparency, exceptional situations may require administrators to act swiŌly to protect life and \npublic welfare. \nIn the given case, Mr. A faces a conflict between: \n• \nProcedural compliance (following the mandatory tendering process and obtaining prior approval), \nand  \n• \nImmediate public need (saving lives in a flood-affected, isolated settlement).  \nHis decision to procure supplies immediately at market rates and provide urgent relief demonstrates \na citizen-centric and outcome-oriented approach. The primary objective is to prevent loss of life and \nalleviate suffering. This reflects administrative responsiveness, which emphasizes timely action and \nsensitivity to public needs. \n \n• \nOption (a) Bureaucratic Neutrality: Refers to political impartiality and non-partisanship of civil \nservants, which is not the central issue here.  \n• \nOption (b) Procedural Propriety: Emphasizes strict adherence to established rules and procedures. \nMr. A departs from procedural requirements because of the emergency.  \n• \nOption (c) Structural Hierarchy: Involves adherence to the chain of command and organizational \nauthority. Mr. A is actually bypassing certain approval requirements due to urgency.  \nTherefore, the situation most clearly illustrates Administrative Responsiveness, where the \nadministrator prioritizes urgent public welfare while intending to regularize the decision through \nsubsequent approval.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q067",
    "number": 67,
    "stem": "In a coastal state, a conflict has erupted\nregarding a proposed Mega Ports and\nSpecial Economic Zone (SEZ) project. The\nlocal traditional fishing communities have\nlaunched intense protests and sea\nblockades, claiming the project will\ndestroy their marine ecology, displace\nlivelihoods, and violate their traditional\nrights under coastal zone regulations.\nConversely, industrial bodies and state\nplanners argue the port is vital for\nnational trade, economic growth, and\ngenerating thousands of jobs. The\nsituation is escalating with political\npolarization and media campaigns. As an\nadministrative mediator appointed by the\ngovernment, consider the following\nstrategy statements:\n1. Suspend active construction temporarily to\nestablish a joint committee comprising\nmarine biologists, representatives of the\nfishing union, and port authorities to co-\ndesign mitigation strategies.\n2. Evict the blockading protesters using law\nenforcement immediately to signal to global\ninvestors that the state ensures a stable\nbusiness environment.\n3. Design a comprehensive, legally-binding\nlivelihood rehabilitation and skill-mapping\npackage for the affected families before\nfinalizing the project layout.\n4. Conduct public hearings transparently to\naddress flaws in the initial Environmental\nImpact Assessment (EIA) report that fuelled\ncommunity distrust.\nWhich of the statements given above represent\nvalid and sustainable steps toward resolving the\nconflict?",
    "options": [
      {
        "id": "A",
        "text": "1, 2 and 3 only"
      },
      {
        "id": "B",
        "text": "1, 3 and 4 only"
      },
      {
        "id": "C",
        "text": "2 and 4 only"
      },
      {
        "id": "D",
        "text": "1, 2, 3 and 4"
      }
    ],
    "correctOption": "B",
    "explanation": "• Statement 1 is Correct. Temporarily suspending construction and creating a joint committee \ninvolving scientists, community representatives, and project authorities reflects collaborative \ngovernance and evidence-based decision-making. Such an approach helps build trust, identify \necological concerns, and develop mutually acceptable mitigation measures. It reduces confrontation \nand promotes long-term sustainability. \n• Statement 2 is Incorrect. While maintaining law and order is an important administrative \nresponsibility, immediately evicting protesters primarily to reassure investors ignores legitimate \nlivelihood and environmental concerns. Coercive action without adequate dialogue may deepen \nsocial conflict, increase distrust, and undermine the legitimacy of the project. Sustainable conflict \nresolution generally requires engagement rather than force as the first response. \n• Statement 3 is Correct. A legally binding rehabilitation and livelihood restoration package addresses \none of the core grievances of affected communities. Skill mapping, compensation, resettlement, and \nlivelihood security are essential components of inclusive development and help balance economic \ngrowth with social justice. \n• Statement 4 is Correct. Transparent public hearings and review of deficiencies in the Environmental \nImpact Assessment (EIA) enhance accountability and procedural fairness. Since distrust oŌen arises \nfrom perceptions of inadequate consultation or flawed assessments, addressing these concerns \nopenly can improve the credibility of both the project and the administration.",
    "eliminationTips": [
      "Statement 1 is Correct. Temporarily suspending construction and creating a joint committee",
      "Statement 2 is Incorrect. While maintaining law and order is an important administrative",
      "Statement 3 is Correct. A legally binding rehabilitation and livelihood restoration package addresses",
      "Statement 4 is Correct. Transparent public hearings and review of deficiencies in the Environmental"
    ],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q068",
    "number": 68,
    "stem": "With reference to the Model Code of\nConduct (MCC), consider the following\nstatements:\n1. It comes into force immediately after the\nElection Commission notifies the dates for an\nelection.\n2. During the MCC period, the government is\nprohibited from announcing any new\nschemes or financial grants that could\ninfluence voters.\n3. The MCC prohibits political parties from using\nreligious places as a forum for election\npropaganda.\n4. Ministers are allowed to use official\ngovernment vehicles for electioneering,\nprovided they pay for the fuel.\nHow many of the above statements are correct?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "Only three"
      },
      {
        "id": "D",
        "text": "All four"
      }
    ],
    "correctOption": "C",
    "explanation": "• The Model Code of Conduct (MCC) is a set of guidelines issued by the Election Commission of India \nto ensure free, fair, and transparent elections. Although it is not a statutory law, political parties and \ngovernments are expected to strictly adhere to its provisions. \n• Statement 1 is correct because the MCC comes into force immediately aŌer the Election \nCommission announces the election schedule. From that moment until the completion of the \nelectoral process, all political parties, candidates, and governments are bound by its provisions. \n• Statement 2 is correct because the MCC prohibits the ruling government from announcing new \nwelfare schemes, financial grants, subsidies, infrastructure projects, or policy decisions that could \ninfluence voters. This prevents the misuse of official position for electoral gain and ensures a level \nplaying field among contestants. \n• Statement 3 is correct because the MCC bars political parties and candidates from using places of \nworship such as temples, mosques, churches, or gurudwaras for election propaganda. The objective \nis to prevent the mixing of religion with electoral politics and to maintain communal harmony \nduring elections. \n• Statement 4 is incorrect because ministers and government officials cannot use official vehicles, \ngovernment machinery, staff, or public resources for campaigning. Even if fuel expenses are paid \npersonally, the use of official vehicles for electioneering is prohibited under the MCC.",
    "eliminationTips": [
      "The Model Code of Conduct (MCC) is a set of guidelines issued by the Election Commission of India",
      "Statement 1 is correct because the MCC comes into force immediately aŌer the Election",
      "Statement 2 is correct because the MCC prohibits the ruling government from announcing new",
      "Statement 3 is correct because the MCC bars political parties and candidates from using places of"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q069",
    "number": 69,
    "stem": "Match the following categories of parties\nin a Hung Assembly with the Governor's\nOrder of Precedence as recommended by\nthe Sarkaria Commission:\nColumn A (Party Column\nCategory)\n(Precedence)\nl. Single largest party\n1. First Priority\nwith support of others\nII. Pre-poll alliance of\n2. Second Priority\nparties\nIll. Post-poll coalition\n3. Third Priority\njoining the government\nSelect the correct answer using the code given\nbelow:",
    "options": [
      {
        "id": "A",
        "text": "1-2, 11-3, Ill-I"
      },
      {
        "id": "B",
        "text": "I-I, 11-2, 111-3"
      },
      {
        "id": "C",
        "text": "1-3, II-I, 111-2"
      },
      {
        "id": "D",
        "text": "1-2, II-I, Ill-3"
      }
    ],
    "correctOption": "D",
    "explanation": "The recommendations of the Sarkaria Commission provide guidance to Governors in situations where \nno party obtains a clear majority in a State Legislative Assembly (Hung Assembly). The objective is to \nensure stability and democratic legitimacy while inviting a party or coalition to form the government. \nThe Commission suggested the following order of preference: \n1. A pre-election alliance of parties commanding a majority in the Assembly – First Priority.  \n2. The single largest party with support of other parties or independents, enabling it to secure a \nmajority – Second Priority.  \n3. A post-election coalition of parties, with all partners joining the government – Third Priority.  \n4. A post-election alliance where some parties support the government from outside – lower \npreference. Therefore: \n• \nI. Single largest party with support of others → Second Priority (2)  \n• \nII. Pre-poll alliance of parties → First Priority (1)  \n• \nIII. Post-poll coalition joining the government → Third Priority (3)",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q070",
    "number": 70,
    "stem": "Consider the following statements\nregarding Gold Exchange-Traded Funds\n(ETFs) and their macroeconomic\nimplications for India's external finances:\n1. Under SEBI regulations, gold exchange-\ntraded funds (ETFs) are mandated to invest\nat least 95% of their net assets in physical\ngold or approved gold-related instruments.\n2. Large-scale domestic subscriptions to gold\nETFs necessarily help reduce India's current\naccount deficit by financializing gold and\nlocking capital in non-physical assets.\n3. The Reserve Bank of India has recently\nbanned retail redemptions of gold ETFs to\nprevent a sudden drain on domestic foreign\nexchange reserves.\nWhich of the statements given above is/are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1, 2 and 3"
      },
      {
        "id": "B",
        "text": "2 and 3 only"
      },
      {
        "id": "C",
        "text": "1 and 3 only"
      },
      {
        "id": "D",
        "text": "1 only"
      }
    ],
    "correctOption": "D",
    "explanation": "• Statement 1 is correct. Gold Exchange-Traded Funds (Gold ETFs) are mutual fund schemes that \nprimarily invest in gold and gold-related assets. Under the regulatory framework prescribed by \nSecurities and Exchange Board of India, Gold ETFs are required to invest at least 95% of their net \nassets in physical gold and/or gold-related instruments such as gold deposits, subject to specified \nconditions. This ensures that the ETF closely tracks the domestic price of gold and provides investors \nexposure to gold without the need to hold the metal physically. \n• Statement 2 is incorrect. Although Gold ETFs promote the financialization of gold by encouraging \ninvestors to hold gold in electronic form rather than as jewellery or bars, large-scale subscriptions to \nGold ETFs do not necessarily reduce the current account deficit (CAD). Most Gold ETFs ultimately \ninvest in gold that has to be sourced and held against investor demand. If additional demand for \nETFs results in additional gold imports, the pressure on the trade deficit may remain.  \n• Statement 3 is incorrect. The Reserve Bank of India has not banned retail redemptions of Gold \nETFs to protect foreign exchange reserves. Gold ETFs continue to operate under the regulatory \nframework of SEBI and mutual fund regulations. No such recent RBI prohibition exists.",
    "eliminationTips": [
      "Statement 1 is correct. Gold Exchange-Traded Funds (Gold ETFs) are mutual fund schemes that",
      "Statement 2 is incorrect. Although Gold ETFs promote the financialization of gold by encouraging",
      "Statement 3 is incorrect. The Reserve Bank of India has not banned retail redemptions of Gold"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q071",
    "number": 71,
    "stem": "With reference to overseas retail\ninvestments and regulatory frameworks,\nconsider the following statements:\n1. Under the Reserve Bank of India's Liberalised\nRemittance Scheme (LRS), Indian resident\nindividuals are permitted to remit up to\n$1,000,000 per financial year for overseas\ncapital market investments.\n2. Indian retail investors can directly apply for\nUS IPO allotments at the offer price through\nthe domestic Application Supported by\nBlocked Amount (ASBA) mechanism.\nWhich of the above statements are correct?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "D",
    "explanation": "• Statement 1 is incorrect. Under the Reserve Bank of India's Liberalised Remittance Scheme (LRS), \nresident individuals are currently permitted to remit up to USD 250,000 per financial year for \npermitted current and capital account transactions, including overseas investments. The limit is not \nUSD 1,000,000. The LRS enables investments in foreign stocks, bonds, mutual funds, and other \npermissible assets, subject to FEMA regulations and reporting requirements. \n• Statement 2 is incorrect. Indian retail investors cannot directly apply for allotment in a US IPO \nthrough India's Application Supported by Blocked Amount (ASBA) mechanism. ASBA is a facility \ndesigned for public issues in the Indian securities market and operates through the Indian banking \nand depository infrastructure. Participation in US IPOs generally requires access through an \noverseas brokerage plaƞorm or an intermediary offering international investing services. \nFurthermore, many US IPOs are allocated primarily to institutional investors and selected brokerage \nclients, and retail participation follows the rules of the US market rather than India's ASBA \nframework.",
    "eliminationTips": [
      "Statement 1 is incorrect. Under the Reserve Bank of India's Liberalised Remittance Scheme (LRS),",
      "Statement 2 is incorrect. Indian retail investors cannot directly apply for allotment in a US IPO"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q072",
    "number": 72,
    "stem": "Consider the following statements\nregarding the Indian Union and its\nconstituent units:\n1. The consent of the concerned State\nLegislature is a mandatory, binding\nprerequisite before the Union Parliament can\nalter the boundaries or name of that State\nunder Article 3.\nArticle 1 of the Constitution declares India as\n2.\na \"Union of States\", signifying that the states\nhave voluntarily entered into a federal\ncompact with a right to secede.\nThe Indian federation is characterized as an\n3.\nindestructible union of destructible states,\nsince the existence of any state depends\nupon the authority of the Centre.\nHow many of the above statements are\nincorrect?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "All three"
      },
      {
        "id": "D",
        "text": "None"
      }
    ],
    "correctOption": "B",
    "explanation": "• Statement 1 is incorrect. Under Article 3 of the Constitution, Parliament has the power to form new \nstates, alter state boundaries, increase or diminish the area of a state, or change its name. Before \nintroducing such a bill, the President must refer it to the concerned State Legislature for expressing \nits views within a specified period. However, the opinion of the State Legislature is advisory and not \nbinding on Parliament. Therefore, the consent of the State Legislature is not a mandatory \nprerequisite for such changes. \n• Statement 2 is incorrect. Article 1 declares that \"India, that is Bharat, shall be a Union of States.\" \nThe term \"Union\" was deliberately chosen by the Constituent Assembly to emphasize that the \nIndian federation is not the result of an agreement among sovereign states. Consequently, states \ndo not possess any constitutional right to secede from the Union. Unlike certain historical \nfederations formed through voluntary compacts, India is an indestructible political entity. \n• Statement 3 is correct. The Indian federation is oŌen described as an \"indestructible Union of \ndestructible States.\" Parliament can create new states, merge states, alter boundaries, or change \nstate names through legislation under Article 3. Thus, while the Union itself cannot be dissolved by \nthe states, the territorial existence and configuration of states depend upon constitutional powers \nvested in Parliament.",
    "eliminationTips": [
      "Statement 1 is incorrect. Under Article 3 of the Constitution, Parliament has the power to form new",
      "Statement 2 is incorrect. Article 1 declares that \"India, that is Bharat, shall be a Union of States.\"",
      "Statement 3 is correct. The Indian federation is oŌen described as an \"indestructible Union of"
    ],
    "subject": "polity",
    "topic": "Union and its Territory",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q073",
    "number": 73,
    "stem": "Consider the following statements\nregarding the division of financial\nresources and borrowing powers under\nthe Indian Constitution:\n1.\n2.\n3.\nThe Central Government can borrow both\nwithin and outside India upon the security of\nthe Consolidated Fund of India, within limits\nfixed by Parliament.\nState Governments are permitted to raise\nloans from outside India upon the security of\ntheir Consolidated Funds without central\nconsent.\nThe Central Government can make loans to\nany State, and such loans are charged upon\nthe Consolidated Fund of India.\n4. The Constitution provides that the executive\npower of the Union is supreme in directing a\nState's financial administration during a\ndeclared Financial Emergency.\nWhich of the statements given above are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "1, 2 and 3 only"
      },
      {
        "id": "B",
        "text": "1, 2, 3 and 4"
      },
      {
        "id": "C",
        "text": "2, 3 and 4 only"
      },
      {
        "id": "D",
        "text": "1, 3 and 4 only"
      }
    ],
    "correctOption": "D",
    "explanation": "• Statement 1 is correct. Under Article 292 of the Constitution, the Union Government may borrow \nupon the security of the Consolidated Fund of India within such limits, if any, as may be fixed by \nParliament. The Union is empowered to raise both domestic and external loans, making it the \nprincipal borrowing authority for the country in international financial markets. \n• Statement 2 is incorrect. Under Article 293, State Governments may borrow within India upon the \nsecurity of their respective Consolidated Funds. However, states cannot raise loans from outside \nIndia. External borrowing is the exclusive prerogative of the Union Government. Moreover, if a state \nis indebted to the Centre, it may require the Centre's consent even for certain domestic borrowings. \n• Statement 3 is correct. Article 293 and related constitutional provisions empower the Union \nGovernment to make loans to states or provide financial assistance. Such loans are charged upon \nthe Consolidated Fund of India, from which expenditure authorized by law is incurred. \n• Statement 4 is correct. During a Financial Emergency under Article 360, the executive authority of \nthe Union extends to directing states to observe specified canons of financial propriety. The \nPresident may require states to reduce salaries and reserve certain financial bills for presidential \nconsideration. This significantly enhances Union control over state financial administration.",
    "eliminationTips": [
      "Statement 1 is correct. Under Article 292 of the Constitution, the Union Government may borrow",
      "Statement 2 is incorrect. Under Article 293, State Governments may borrow within India upon the",
      "Statement 3 is correct. Article 293 and related constitutional provisions empower the Union",
      "Statement 4 is correct. During a Financial Emergency under Article 360, the executive authority of"
    ],
    "subject": "polity",
    "topic": "Union and its Territory",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q074",
    "number": 74,
    "stem": "Consider the following statements:\nStatement I: The All India Services(AlS) are\nclassified as a significant unitary feature of the\nIndian Constitution.\nThe officers of the All India\nStatement II:\nServices are recruited and trained by the\nCentral Government but serve in both the\nCentral and State administrations.\nStatement III: The ultimate authority to take\nmajor disciplinary actions against the officers\nof the All India Services, such as dismissal or\nremoval, rests with the Central Government\nrather than the State Government under which\nthey serve.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement II and Statement Ill are correct and both of them explain Statement I"
      },
      {
        "id": "B",
        "text": "Both Statement II and Statement Ill are correct but only one of them explains Statement"
      },
      {
        "id": "C",
        "text": "Only one of the Statements II and Ill is correct and that explains Statement I"
      },
      {
        "id": "D",
        "text": "Neither Statement II nor Statement Ill is correct"
      }
    ],
    "correctOption": "A",
    "explanation": "• Statement I is correct. The All India Services (AIS), particularly the Indian Administrative Service \n(IAS) and the Indian Police Service (IPS), are regarded as an important unitary feature of the Indian \nConstitution. Although India follows a federal system, the existence of services common to both the \nUnion and the States strengthens national integration and ensures administrative uniformity across \nthe country. \n• Statement II is correct and explains Statement I. Officers of the All India Services are recruited \nthrough a nationwide process conducted by the Union Public Service Commission and receive \ntraining under institutions controlled by the Union Government. AŌer recruitment, they are allotted \nto state cadres and serve in both State and Central administrations during their careers. This creates \nan administrative link between the Centre and the States and promotes uniform standards of \ngovernance, thereby reinforcing the unitary character of the system. \n• Statement III is also correct and further explains Statement I. While AIS officers work under State \nGovernments for much of their service, major disciplinary matters such as dismissal, removal, or \ncompulsory retirement are governed by rules framed by the Union and ultimately require action by \nthe Central Government. This central control distinguishes AIS officers from purely state civil \nservants and underscores the Union's significant role in their service conditions.",
    "eliminationTips": [
      "Statement I is correct. The All India Services (AIS), particularly the Indian Administrative Service",
      "Statement II is correct and explains Statement I. Officers of the All India Services are recruited",
      "Statement III is also correct and further explains Statement I. While AIS officers work under State"
    ],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q075",
    "number": 75,
    "stem": "Which of the following constitutional\nprovisions most directly guarantees the\nrepresentative character of the\ndemocratic system at the national level in\nIndia?",
    "options": [
      {
        "id": "A",
        "text": "The Preamble's declaration of India as a \"Sovereign Socialist Secular Democratic Republic\"."
      },
      {
        "id": "B",
        "text": "The establishment of Universal Adult Suffrage and direct elections to the House of the People under Article 326."
      },
      {
        "id": "C",
        "text": "The directive to the State to secure a social order for the promotion of welfare under Article 38."
      },
      {
        "id": "D",
        "text": "The separation of the judiciary from the executive under Article 50."
      }
    ],
    "correctOption": "B",
    "explanation": "• The representative character of a democratic system means that citizens do not directly govern \nthemselves but elect representatives who exercise legislative authority on their behalf. In India, this \nprinciple is most directly guaranteed by Universal Adult Suffrage and the system of direct elections \nto the Lok Sabha (House of the People). \n• Option (b) is correct. Article 326 provides that elections to the House of the People and State \nLegislative Assemblies shall be based on adult suffrage, enabling every citizen who satisfies the \nprescribed age and other legal qualifications to participate in the electoral process. Through \nperiodic direct elections, citizens choose their representatives, thereby giving legitimacy to \nrepresentative democracy. This constitutional provision operationalizes the democratic principle in a \nconcrete manner. \n• Option (a) is incorrect because the Preamble declares India to be a democratic republic, but it is a \nbroad statement of constitutional philosophy. It does not by itself establish the mechanism through \nwhich representative democracy functions. \n• Option (c) is incorrect because Article 38 is a Directive Principle of State Policy concerned with \nsocial and economic welfare, not electoral representation. \n• Option (d) is incorrect because Article 50 deals with the separation of the judiciary from the \nexecutive, which promotes judicial independence rather than representative government.",
    "eliminationTips": [
      "The representative character of a democratic system means that citizens do not directly govern",
      "Option (b) is correct. Article 326 provides that elections to the House of the People and State",
      "Option (a) is incorrect because the Preamble declares India to be a democratic republic, but it is a",
      "Option (c) is incorrect because Article 38 is a Directive Principle of State Policy concerned with"
    ],
    "subject": "polity",
    "topic": "The Preamble",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q076",
    "number": 76,
    "stem": "Consider the following statements:\nStatement I: The independence of the\njudiciary is considered an essential feature that\nindicates the federal character of the Indian\npolity.\nStatement II: The Supreme Court of India\npossesses the exclusive power of judicial\nreview to declare any central or state law\nunconstitutional if it violates the division of\npowers.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I"
      },
      {
        "id": "B",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I"
      },
      {
        "id": "C",
        "text": "Statement-I is correct but Statement-II is incorrect"
      },
      {
        "id": "D",
        "text": "Statement-I is incorrect but Statement-II is correct"
      }
    ],
    "correctOption": "C",
    "explanation": "• Statement I is correct. An independent judiciary is one of the classical features of a federal system. \nIn a federation, powers are constitutionally divided between different levels of government. \nDisputes may arise regarding the interpretation of the Constitution and the distribution of \nlegislative, executive, or financial powers. Therefore, an impartial and independent judiciary is \nnecessary to act as the guardian of the Constitution and the arbiter of Centre-State disputes. In \nIndia, the independence of the judiciary is protected through provisions relating to the \nappointment, tenure, salaries, and removal of judges. Consequently, it is regarded as an important \nfeature reflecting the federal character of the Indian polity. \n• Statement II is incorrect. While the Supreme Court possesses the power of judicial review and can \ndeclare laws unconstitutional, this power is not exclusive to the Supreme Court. The High Courts \nalso exercise judicial review under Articles 226 and 227 and can examine the constitutional validity \n\n \nof both Central and State laws within their jurisdiction. Thus, judicial review in India is shared by the \nSupreme Court and the High Courts.",
    "eliminationTips": [
      "Statement I is correct. An independent judiciary is one of the classical features of a federal system.",
      "Statement II is incorrect. While the Supreme Court possesses the power of judicial review and can"
    ],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q077",
    "number": 77,
    "stem": "Which of the following scenarios best\nillustrates the concept of an \"Inverted\nDuty Structure\" under a Free Trade\nAgreement (FTA)?",
    "options": [
      {
        "id": "A",
        "text": "Raw materials and intermediate components are imported duty-free from FTA partners, while finished goods are subjected to high MFN tariffs to protect domestic assembly lines."
      },
      {
        "id": "B",
        "text": "Domestic manufacturers pay higher customs duties on imported raw materials and intermediate inputs than the tariff rate levied on finished products imported from FTA partner countries."
      },
      {
        "id": "C",
        "text": "Export duties on primary commodities are progressively reduced while domestic excise taxes on finished consumer electronics are raised to incentivize high-tech manufacturing."
      },
      {
        "id": "D",
        "text": "Multi-lateral trade agreements enforce uniform tariffs across all stages of production, removing domestic margins of tariff protection."
      }
    ],
    "correctOption": "B",
    "explanation": "• An Inverted Duty Structure (IDS) arises when the import duty imposed on raw materials, \ncomponents, or intermediate goods is higher than the duty imposed on the finished products \nmanufactured from those inputs. This creates a distortion in the tariff regime because domestic \nmanufacturers end up paying more for the inputs required for production than importers pay for \nbringing in the final product. As a result, domestic value addition becomes less competitive, \ndiscouraging investment in manufacturing and reducing employment opportunities. \n• Option (b) correctly captures this situation. For example, if a domestic electronics manufacturer \nimports components at a duty of 15%, while a finished electronic product from an FTA partner \ncountry enters India at a duty of 5%, the imported finished product may become cheaper than the \ndomestically assembled product. This weakens the competitiveness of local industries. \n• Option (a) represents the opposite situation, where low duties on inputs and higher duties on \nfinished goods encourage domestic manufacturing. Option (c) relates to export duties and excise \ntaxes rather than customs duties on inputs and outputs. Option (d) refers to uniform tariffs across \nproduction stages, which would eliminate rather than create an inverted duty structure. \n• Therefore, an inverted duty structure is essentially a tariff anomaly that penalizes domestic \nproducers by making production inputs costlier than imported finished goods, thereby undermining \nthe objective of industrial development and value addition within the economy.",
    "eliminationTips": [
      "An Inverted Duty Structure (IDS) arises when the import duty imposed on raw materials,",
      "Option (b) correctly captures this situation. For example, if a domestic electronics manufacturer",
      "Option (a) represents the opposite situation, where low duties on inputs and higher duties on",
      "Therefore, an inverted duty structure is essentially a tariff anomaly that penalizes domestic"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q078",
    "number": 78,
    "stem": "Consider the following statements:\nStatement-I: In the Rajya Sabha elections, an\nelector belonging to a political party must show\ntheir marked ballot paper to the authorized\nagent of that party before casting their vote.\nStatement-II: The introduction of the open\nballot system in Rajya Sabha elections aims to\ncheck cross-voting, prevent horse-trading, and\nmaintain transparency within political parties.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I"
      },
      {
        "id": "B",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I"
      },
      {
        "id": "C",
        "text": "Statement-I is correct but Statement-II is incorrect"
      },
      {
        "id": "D",
        "text": "Statement-I is incorrect but Statement-II is correct"
      }
    ],
    "correctOption": "A",
    "explanation": "• Statement-I is correct. In elections to the Rajya Sabha, an open ballot system is followed. Under \nthis system, an MLA belonging to a political party is required to show the marked ballot paper to the \nauthorized agent of that political party before depositing it in the ballot box. If the member fails to \ndo so, the ballot may be declared invalid. Conversely, showing the ballot to anyone other than the \nauthorized party agent is prohibited and can also lead to invalidation of the vote. \n• Statement-II is also correct. The open ballot system was introduced through amendments to the \nelection law to curb undesirable electoral practices such as cross-voting, horse-trading, and \ninducement of legislators during Rajya Sabha elections. Since Rajya Sabha members are elected \nindirectly by elected MLAs through proportional representation by means of the single transferable \nvote, concerns had arisen regarding secret defections and vote-buying. \n• Statement-II correctly explains Statement-I. The requirement that party legislators display their \nmarked ballot to an authorized party representative is a direct consequence of the open ballot \nsystem. The purpose is to ensure party discipline, verify that legislators vote according to the party's \ndeclared preference, and reduce the scope for covert cross-voting and political corruption.",
    "eliminationTips": [
      "Statement-I is correct. In elections to the Rajya Sabha, an open ballot system is followed. Under",
      "Statement-II is also correct. The open ballot system was introduced through amendments to the",
      "Statement-II correctly explains Statement-I. The requirement that party legislators display their"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q079",
    "number": 79,
    "stem": "With reference to the Pradhan Mantri\nSurakshit Matritva Abhiyan (PMSMA),\nconsider the following statements:\n1. The program operates under the\nadministrative control of the Ministry of\nWomen and Child Development.\n2. Universal free antenatal care sittings under\nthis scheme are mandatorily restricted to a\nsingle session per year on a designated\nnational date.\n3. A green sticker placed on the Mother and\nChild Protection (MCP) card indicates a high-\nrisk pregnancy requiring urgent tertiary\nhospital referral.\nHow many of the above statements are correct?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "All three"
      },
      {
        "id": "D",
        "text": "None"
      }
    ],
    "correctOption": "D",
    "explanation": "• The Pradhan Mantri Surakshit Matritva Abhiyan (PMSMA) is a flagship initiative of the Ministry of \nHealth and Family Welfare aimed at providing assured, comprehensive, and quality antenatal care \n(ANC) services to pregnant women, particularly during the second and third trimesters of \npregnancy. \n• Statement 1 is incorrect. PMSMA is implemented by the Ministry of Health and Family Welfare \n(MoHFW), not by the Ministry of Women and Child Development. While various ministries and \nstakeholders contribute to maternal health initiatives, the administrative responsibility for PMSMA \nrests with MoHFW. \n• Statement 2 is incorrect. Under PMSMA, free antenatal care services are provided on the 9th day \nof every month, not once a year. Pregnant women can avail themselves of regular check-ups, \n\n \ndiagnostic services, and specialist consultations throughout their pregnancy. Therefore, the scheme \nis based on monthly service delivery rather than a single annual session. \n• Statement 3 is incorrect. Under PMSMA, high-risk pregnancies are identified using a red sticker on \nthe Mother and Child Protection (MCP) card. The red sticker helps healthcare workers track and \nmonitor high-risk pregnancies for timely intervention and referral. A green sticker does not denote a \nhigh-risk pregnancy requiring urgent tertiary referral.",
    "eliminationTips": [
      "The Pradhan Mantri Surakshit Matritva Abhiyan (PMSMA) is a flagship initiative of the Ministry of",
      "Statement 1 is incorrect. PMSMA is implemented by the Ministry of Health and Family Welfare",
      "Statement 2 is incorrect. Under PMSMA, free antenatal care services are provided on the 9th day",
      "Statement 3 is incorrect. Under PMSMA, high-risk pregnancies are identified using a red sticker on"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q080",
    "number": 80,
    "stem": "With reference to the \"Just Transition\nMechanism\" discussed during the Bonn\nClimate Conference (SB64), which of the\nfollowing statements best reflects its\nprimary operational objective?",
    "options": [
      {
        "id": "A",
        "text": "To enforce punitive carbon tariffs on developing countries that fail to meet solar energy targets."
      },
      {
        "id": "B",
        "text": "To support capacity building, technical cooperation, and clean energy workforces under the Paris Agreement guidelines."
      },
      {
        "id": "C",
        "text": "To manage a global sovereign wealth fund that directly purchases fossil fuel assets from private multinational corporations."
      },
      {
        "id": "D",
        "text": "To supervise the geopolitical realignment of maritime trade routes across the Indo-Pacific region."
      }
    ],
    "correctOption": "B",
    "explanation": "The Just Transition Mechanism is a framework associated with global climate action that seeks to \nensure that the shiŌ from fossil fuel-based economies to low-carbon and climate-resilient \ndevelopment occurs in a fair, inclusive, and equitable manner. Discussions at the Bonn Climate \nConference (SB64) under the framework of the United Nations Framework Convention on Climate \nChange emphasized support for workers, communities, and sectors affected by decarbonization. \nThe mechanism primarily focuses on: \n• \nCapacity building for developing countries.  \n• \nTechnical cooperation and knowledge sharing.  \n• \nSkill development and workforce reskilling for clean energy industries.  \n• \nFacilitating access to finance, technology, and institutional support.  \n• \nEnsuring that climate policies protect livelihoods and promote social inclusion.  \nTherefore, option (b) correctly captures the central objective of the Just Transition framework. \n \n• \nOption (a) The mechanism is not designed to impose punitive carbon tariffs or trade sanctions on \ndeveloping countries.  \n• \nOption (c) It does not operate a global sovereign wealth fund for purchasing fossil fuel assets.  \n• \nOption (d) It has no mandate related to maritime trade routes or geopolitical realignments in the \nIndo-Pacific.  \nThe concept of a just transition recognizes that achieving climate goals under the Paris Agreement \nrequires balancing environmental objectives with employment security, social justice, and \nsustainable economic development.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q081",
    "number": 81,
    "stem": "Which of the following was NOT a\nconsequence of the Revolt of 1857?",
    "options": [
      {
        "id": "A",
        "text": "The abolition of the East India Company and Board of Control."
      },
      {
        "id": "B",
        "text": "A policy shift towards non-intervention in the religious and social matters of Indians."
      },
      {
        "id": "C",
        "text": "The immediate granting of self-rule (Swaraj) to native Indian princes."
      },
      {
        "id": "D",
        "text": "The transfer of the Indian administration to the British Crown."
      }
    ],
    "correctOption": "C",
    "explanation": "• The Revolt of 1857 was a major turning point in British rule in India. Its suppression led to \nsignificant administrative, political, and military changes, but it did not result in self-rule for Indian \nrulers. \n• Option (a) is a consequence because the Government of India Act 1858 abolished the East India \nCompany and its Board of Control.  \n• Option (b) is also a consequence; the Queen’s Proclamation of 1858 promised that the British \ngovernment would no longer interfere in the religious beliefs or social customs of the Indian people, \na lesson learned from the greased cartridges incident.  \n• Option (d) is the most direct consequence, as the British Crown took over direct responsibility for \nIndia.  \n• Option (c) is incorrect because while the British promised to respect the rights and territories of \nnative princes (to ensure their loyalty in the future), they did not grant them Swaraj or self-rule. \nThe princes remained under the \"paramountcy\" of the British Crown. The revolt marked the end of \nan era of aggressive annexations (like the Doctrine of Lapse) but ushered in an era of imperial \nconsolidation and the \"Divide and Rule\" policy.",
    "eliminationTips": [
      "The Revolt of 1857 was a major turning point in British rule in India. Its suppression led to",
      "Option (a) is a consequence because the Government of India Act 1858 abolished the East India",
      "Option (b) is also a consequence; the Queen’s Proclamation of 1858 promised that the British",
      "Option (d) is the most direct consequence, as the British Crown took over direct responsibility for"
    ],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q082",
    "number": 82,
    "stem": "Which one of the following statements\ncorrectly identifies the location of popular\nsovereignty and legal sovereignty\nrespectively in the Indian polity?",
    "options": [
      {
        "id": "A",
        "text": "Popular sovereignty resides in the Parliament of India, whereas legal sovereignty is vested in the Supreme Court."
      },
      {
        "id": "B",
        "text": "Popular sovereignty is vested in the Constitution of India, whereas legal sovereignty is vested in the President."
      },
      {
        "id": "C",
        "text": "Popular sovereignty resides in \"We, the People of India,\" whereas legal sovereignty is encapsulated in the Constitution itself as the supreme law."
      },
      {
        "id": "D",
        "text": "Popular sovereignty resides in the State Legislatures, whereas legal sovereignty is vested in the Union Cabinet."
      }
    ],
    "correctOption": "C",
    "explanation": "• The concept of sovereignty can be understood in two dimensions: popular sovereignty and legal \nsovereignty. \n• Popular sovereignty refers to the ultimate political authority of the people. In India, this principle is \nclearly reflected in the opening words of the Preamble—“We, the People of India”. These words \nsignify that the Constitution derives its authority from the people and that all organs of government \nultimately function on behalf of the citizens. The people exercise this sovereignty through elections \nand other democratic processes. \n• Legal sovereignty, on the other hand, refers to the authority recognized by law as supreme within \nthe constitutional framework. In India, unlike the British system where Parliament is legally \nsovereign, the Constitution is supreme. Parliament, the Executive, and the Judiciary derive their \npowers from the Constitution and must function within its limits. Any law enacted by Parliament or \na State Legislature can be declared void if it violates constitutional provisions. Thus, the Constitution \nrepresents the ultimate source of legal authority in the Indian polity. \n• Option (a) is incorrect because Parliament is not sovereign in the British sense, and the Supreme \nCourt is not the source of legal sovereignty. Option (b) reverses the concept of popular sovereignty. \nOption (d) has no constitutional basis.",
    "eliminationTips": [
      "The concept of sovereignty can be understood in two dimensions: popular sovereignty and legal",
      "Popular sovereignty refers to the ultimate political authority of the people. In India, this principle is",
      "Legal sovereignty, on the other hand, refers to the authority recognized by law as supreme within",
      "Option (a) is incorrect because Parliament is not sovereign in the British sense, and the Supreme"
    ],
    "subject": "polity",
    "topic": "The Preamble",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q083",
    "number": 83,
    "stem": "Consider the following statements:\nStatement I: Political democracy cannot last\nunless there lies at its base social democracy,\nwhich recognizes liberty, equality, and\nfraternity as a way of life.\nStatement II: Graded inequality on the social\nplane creates a system of elevation for some\nand degradation for others, which directly\ncontradicts the principle of one man, one vote.\nStatement III: Immense wealth in the hands\nof a few alongside abject poverty for many\ncreates economic inequalities that deny the\nprinciple of one man, one value.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement II and Statement Ill are correct and both of them explain Statement I"
      },
      {
        "id": "B",
        "text": "Both Statement II and Statement Ill are correct but only one of them explains Statement"
      },
      {
        "id": "C",
        "text": "Only one of the Statements II and Ill is correct and that explains Statement I"
      },
      {
        "id": "D",
        "text": "Neither Statement II nor Statement Ill is correct"
      }
    ],
    "correctOption": "A",
    "explanation": "• Statement I is correct. In his concluding speech to the Constituent Assembly, B. R. Ambedkar \nemphasized that political democracy cannot endure unless it rests upon social democracy. He \ndefined social democracy as a way of life founded on the principles of liberty, equality, and \nfraternity. Mere political equality through universal adult suffrage is insufficient if deep social and \neconomic inequalities continue to persist. \n• Statement II is correct and explains Statement I. Ambedkar warned that Indian society was \ncharacterized by graded inequality, particularly through the caste system, where some groups \nenjoyed privileges while others suffered exclusion and discrimination. Such social hierarchies are \ninconsistent with democratic ideals because they undermine the equal dignity of citizens. This \ncontradiction weakens the foundations of social democracy and thereby threatens the stability of \npolitical democracy. \n• Statement III is also correct and further explains Statement I. Ambedkar argued that extreme \neconomic disparities create a situation where political equality coexists with severe economic \ninequality. While every citizen may possess one vote, vast differences in wealth and opportunities \nprevent the realization of “one man, one value.” Economic deprivation limits the effective exercise \nof freedom and equality, thereby undermining social democracy. \n• Thus, both Statements II and III identify major social and economic contradictions that obstruct \nsocial democracy and thereby explain why political democracy requires a foundation of liberty, \nequality, and fraternity.",
    "eliminationTips": [
      "Statement I is correct. In his concluding speech to the Constituent Assembly, B. R. Ambedkar",
      "Statement II is correct and explains Statement I. Ambedkar warned that Indian society was",
      "Statement III is also correct and further explains Statement I. Ambedkar argued that extreme",
      "Thus, both Statements II and III identify major social and economic contradictions that obstruct"
    ],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q084",
    "number": 84,
    "stem": "Consider the following statements:\nStatement I: A law passed by the Parliament\nto form a new state by reorganising existing\nstates does not constitute a constitutional\namendment under Article 368.\nStatement II: The laws stated in Statement I\nare passed by a simple majority under the\nordinary legislative procedure, reflecting the\nflexible, unitary tilt of the Indian federal\nsystem.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I"
      },
      {
        "id": "B",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I"
      },
      {
        "id": "C",
        "text": "Statement-I is correct but Statement-II is incorrect"
      },
      {
        "id": "D",
        "text": "Statement-I is incorrect but Statement-II is correct"
      }
    ],
    "correctOption": "A",
    "explanation": "• Statement I is correct. Under Articles 2 and 3 of the Constitution, Parliament has the power to \nadmit, establish, form, alter, or reorganize states. Although such laws may result in changes to the \nFirst Schedule (names and territories of states) and the Fourth Schedule (allocation of seats in the \nRajya Sabha), Article 4 explicitly provides that laws made under Articles 2 and 3 shall not be \ndeemed to be amendments of the Constitution for the purposes of Article 368. Therefore, the \nformation of a new state or alteration of state boundaries does not require the special \nconstitutional amendment procedure. \n• Statement II is also correct and serves as the correct explanation for Statement I. Laws enacted \nunder Articles 2 and 3 are passed through the ordinary legislative procedure by a simple majority \nin Parliament. This arrangement reflects a distinctive feature of Indian federalism. Unlike many \n\n \nclassical federations, where constituent units enjoy constitutionally protected territorial integrity, \nthe Indian Parliament possesses extensive authority to reorganize state boundaries. This \ndemonstrates the Constitution's unitary tilt and the concept of an indestructible Union of \ndestructible States. Because such matters are intended to be handled through ordinary legislation \nrather than the rigid amendment process under Article 368, Article 4 specifically excludes them \nfrom the category of constitutional amendments.",
    "eliminationTips": [
      "Statement I is correct. Under Articles 2 and 3 of the Constitution, Parliament has the power to",
      "Statement II is also correct and serves as the correct explanation for Statement I. Laws enacted"
    ],
    "subject": "polity",
    "topic": "Union and its Territory",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q085",
    "number": 85,
    "stem": "Consider the following pairs:\nColumn I (Concept/Provision) | Column II (Origin/Implication)\n1. Equality before law | A. Interpreted as a basic feature of the Indian Constitution\n2. Equal protection of laws | B. Derived from the American Constitution\n3. Rule of Law | C. Derived from the British common law tradition\n\nWhich of the pairs given above are correctly matched?",
    "options": [
      {
        "id": "A",
        "text": "1-A, 2-B, 3-C"
      },
      {
        "id": "B",
        "text": "1-B, 2-A, 3-C"
      },
      {
        "id": "C",
        "text": "1-A, 2-C, 3-B"
      },
      {
        "id": "D",
        "text": "1-C, 2-B, 3-A"
      }
    ],
    "correctOption": "D",
    "explanation": "The principle of equality under Article 14 of the Indian Constitution incorporates concepts derived \nfrom different constitutional traditions and judicial interpretations. \n \nPair 1: Equality before law — C. Derived from the British common law tradition \nThe concept of equality before law has its roots in the British doctrine of Rule of Law, developed by \nthe constitutional scholar A. V. Dicey. It implies the absence of special privileges and the equal \nsubjection of all persons, regardless of status, to the ordinary law of the land. Thus, Pair 1 is \ncorrectly matched with C. \n \nPair 2: Equal protection of laws — B. Derived from the American Constitution \nThe expression “equal protection of laws” has been borrowed from the Fourteenth Amendment of \nthe United States Constitution. It requires that persons placed in similar circumstances be treated \nalike and permits reasonable classification based on intelligible differentia and a rational nexus with \nthe objective sought to be achieved. Therefore, Pair 2 is correctly matched with B. \n \nPair 3: Rule of Law — A. Interpreted as a basic feature of the Indian Constitution  \nThe Rule of Law is a foundational constitutional principle that has been recognized by the Supreme \nCourt as part of the basic structure doctrine. It ensures that governmental power is exercised \naccording to law and not arbitrarily. Since it has been judicially interpreted as a basic feature of the \nConstitution, Pair 3 is correctly matched with A.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q086",
    "number": 86,
    "stem": "Consider the following statements:\nStatement I: The Right to Education under\nArticle 21 A is limited only to free and\ncompulsory elementary education and does not\nextend to higher or professional education.\nStatement II: The State's obligation under\nArticle 2 IA is to provide free and compulsory\neducation to all children of the age of six to\nfourteen years in such manner as the State\nmay by law determine.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I"
      },
      {
        "id": "B",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I"
      },
      {
        "id": "C",
        "text": "Statement-I is correct but Statement-II is incorrect"
      },
      {
        "id": "D",
        "text": "Statement-I is incorrect but Statement-II is correct"
      }
    ],
    "correctOption": "A",
    "explanation": "• Statement I is correct. Article 21A, inserted by the 86th Constitutional Amendment Act, 2002, \nguarantees the Right to Education as a Fundamental Right. However, this right is specifically \nconfined to free and compulsory education for children between the ages of six and fourteen \nyears, corresponding broadly to the elementary stage of education. The Constitution does not \ncreate a fundamental right to higher, technical, professional, or university education under Article \n21A. Although the State may promote and support such education through policies and laws, they \ndo not fall within the scope of Article 21A. \n• Statement II is correct. Article 21A explicitly states that “the State shall provide free and \ncompulsory education to all children of the age of six to fourteen years in such manner as the \nState may, by law, determine.” This provision was operationalized through the Right of Children to \nFree and Compulsory Education Act, 2009, which lays down the framework for implementing this \nconstitutional mandate. \n• Statement II is also the correct explanation of Statement I.",
    "eliminationTips": [
      "Statement I is correct. Article 21A, inserted by the 86th Constitutional Amendment Act, 2002,",
      "Statement II is correct. Article 21A explicitly states that “the State shall provide free and",
      "Statement II is also the correct explanation of Statement I."
    ],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q087",
    "number": 87,
    "stem": "Consider the following statements:\nStatement-I: The Chief of Defence Staff (CDS)\nfunctions as the Secretary of the Department\nof Military Affairs (DMA).\nStatement-II: The CDS is responsible for the\nimplementation of integrated Theatre\nCommands to ensure unified warfighting\ncapabilities.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I"
      },
      {
        "id": "B",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I"
      },
      {
        "id": "C",
        "text": "Statement-I is correct but Statement-II is incorrect"
      },
      {
        "id": "D",
        "text": "Statement-I is incorrect but Statement-II is correct"
      }
    ],
    "correctOption": "B",
    "explanation": "• Statement-I is correct. The Chief of Defence Staff (CDS) serves as the Secretary of the Department \nof Military Affairs (DMA) in the Ministry of Defence. The DMA was created in 2019 to promote \ngreater integration among the three armed services and to bring military matters under a dedicated \ndepartment headed by the CDS. As Secretary, the CDS exercises administrative responsibilities \nrelating to the Army, Navy, and Air Force in matters assigned to the DMA. \n\n \n• Statement-II is also correct. One of the major responsibilities of the CDS is to foster jointness and \nintegration among the armed forces, including the creation and implementation of Integrated \nTheatre Commands. These commands aim to bring military assets of the Army, Navy, and Air Force \nunder a unified operational structure for enhanced warfighting capability, resource optimization, \nand coordinated response to security challenges. \n• However, Statement-II is not the correct explanation of Statement-I. The CDS functions as \nSecretary of the DMA because the government established the Department of Military Affairs and \ndesignated the CDS as its administrative head. While the implementation of Theatre Commands is \none of the CDS's important responsibilities, it is not the reason why the CDS holds the position of \nSecretary of the DMA.",
    "eliminationTips": [
      "Statement-I is correct. The Chief of Defence Staff (CDS) serves as the Secretary of the Department",
      "Statement-II is also correct. One of the major responsibilities of the CDS is to foster jointness and",
      "However, Statement-II is not the correct explanation of Statement-I. The CDS functions as"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q088",
    "number": 88,
    "stem": "Consider the following pairs of\ngeographical features of the Philippines\nand their locations:\n1. Luzon Island Group: Northern region hosting\nthe national capital, Manila.\n2. Mindanao Island Group: Southern region\ndominated by the Diwata Mountain Range\nand Mount Apo.\nWhich of the pairs given above is/are correctly\nmatched?",
    "options": [
      {
        "id": "A",
        "text": "1 only"
      },
      {
        "id": "B",
        "text": "2 only"
      },
      {
        "id": "C",
        "text": "Both 1 and 2"
      },
      {
        "id": "D",
        "text": "Neither 1 nor 2"
      }
    ],
    "correctOption": "C",
    "explanation": "• The Philippines is an archipelagic nation in Southeast Asia comprising more than 7,000 islands. For \nadministrative and geographical purposes, the country is broadly divided into three major island \ngroups—Luzon, Visayas, and Mindanao. \n• Pair 1 is correctly matched. The Luzon Island Group occupies the northern part of the Philippines \nand is the largest and most populous island group in the country. It contains Metro Manila, the \nNational Capital Region, which includes the capital city, Manila. Luzon serves as the political, \neconomic, and cultural core of the Philippines. The island group is also home to important plains, \nriver systems, and industrial centers. \n• Pair 2 is also correctly matched. The Mindanao Island \nGroup is located in the southern part of the Philippines. It \nis characterized by extensive mountain systems, including \nthe Diwata Mountain Range, which extends along the \neastern side of Mindanao. The region is also home to \nMount Apo, the highest peak in the Philippines. Mindanao \nis rich in mineral resources, forests, and agricultural land, \nmaking it economically significant.",
    "eliminationTips": [
      "The Philippines is an archipelagic nation in Southeast Asia comprising more than 7,000 islands. For",
      "Pair 1 is correctly matched. The Luzon Island Group occupies the northern part of the Philippines",
      "Pair 2 is also correctly matched. The Mindanao Island"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q089",
    "number": 89,
    "stem": "Regarding the International Organization\nfor Standardization (ISO), consider the\nfollowing statements:\n1. It is a specialized agency of the United\nNations responsible for global industrial\nharmonisation.\n2. Each member country is represented by its\nnational standards body, with India\nrepresented by the Bureau of Indian\nStandards (BIS).\n3. ISO standards are mandatory for all member\nnations to ensure global\ntrade\ninteroperability.\nWhich of the statements given above is/are\nincorrect?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "Only three"
      },
      {
        "id": "D",
        "text": "None"
      }
    ],
    "correctOption": "B",
    "explanation": "• The International Organization for Standardization is an \nindependent, non-governmental international organization \nthat develops voluntary international standards across a \nwide range of sectors, including technology, \nmanufacturing, quality management, health, and \nenvironmental management. \n• Statement 1 is incorrect. ISO is not a specialized agency of \nthe United Nations. Although it cooperates closely with \nseveral UN bodies such as the United Nations and the \nWorld Health Organization, it remains an independent non-governmental organization. Therefore, \ndescribing it as a UN specialized agency is incorrect. \n• Statement 2 is correct. Each member country participates in ISO through its designated national \nstandards body. India is represented by the Bureau of Indian Standards (BIS), which coordinates \nIndia's participation in ISO's standard-seƫng activities. \n• Statement 3 is incorrect. ISO standards are generally voluntary, not mandatory. Countries may \nadopt them as national standards, and governments or regulators may incorporate specific ISO \nstandards into laws or regulations, but ISO itself does not impose mandatory compliance on \nmember nations.",
    "eliminationTips": [
      "The International Organization for Standardization is an",
      "Statement 1 is incorrect. ISO is not a specialized agency of",
      "Statement 2 is correct. Each member country participates in ISO through its designated national",
      "Statement 3 is incorrect. ISO standards are generally voluntary, not mandatory. Countries may"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q090",
    "number": 90,
    "stem": "Consider the following statements\nregarding the literary and musical\ncontributions of Rabindranath Tagore:\n1. He is the author of the national anthems for\nIndia and Bangladesh.\n2. His novel 'Gora' explores themes of identity\nand traditionalism vs. modernism.\n3. 'Rabindra Sangeet' is a unique genre of\nmusic that merges classical Indian and\nWestern influences.\n4. He initiated his career as a painter in his\nearly youth, gaining fame before his literary\nsuccess.\nHow many of the statements given above are\ncorrect?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "Only three"
      },
      {
        "id": "D",
        "text": "All four"
      }
    ],
    "correctOption": "C",
    "explanation": "• Rabindranath Tagore was a poet, novelist, playwright, philosopher, composer, and artist whose \ncontributions profoundly shaped modern Indian literature and culture. \n• Statement 1 is correct. Tagore authored \"Jana Gana Mana\", which became the national anthem of \nIndia, and \"Amar Shonar Bangla\", which became the national anthem of Bangladesh. This makes \nhim uniquely associated with the national anthems of two sovereign nations. \n• Statement 2 is correct. His celebrated novel Gora deals with themes of identity, nationalism, caste, \nreligion, and the tension between traditional values and modern reformist ideas in colonial India. \n• Statement 3 is correct. Rabindra Sangeet refers to the body of songs composed by Tagore. These \ncompositions blend elements of Indian classical music, folk traditions, devotional music, and \nselected Western musical influences, creating a distinctive musical genre. \n• Statement 4 is incorrect. Tagore did not begin his career as a painter in early youth. He became \nseriously involved in painting much later in life, around his sixties, aŌer already achieving worldwide \nfame as a poet, writer, and Nobel Laureate. His literary reputation long preceded his recognition as \na painter.",
    "eliminationTips": [
      "Rabindranath Tagore was a poet, novelist, playwright, philosopher, composer, and artist whose",
      "Statement 1 is correct. Tagore authored \"Jana Gana Mana\", which became the national anthem of",
      "Statement 2 is correct. His celebrated novel Gora deals with themes of identity, nationalism, caste,",
      "Statement 3 is correct. Rabindra Sangeet refers to the body of songs composed by Tagore. These"
    ],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q091",
    "number": 91,
    "stem": "Consider the following pairs regarding the\nThousand Pillar Temple in Hanamkonda:\nColumn\n(Feature)\nl. Trikutalaya\nColumn B (Details)\nA. Dedicated to Shiva,\nVishnu, and Surya\nII. Architecture B. Vesara style with\nStyle\nIll. Patron Ruler\nDravidian influences\nC. Rudra Deva of the\nKakatiya Dynasty\nD. Carved from a single\nIV. Nandi Sculpture\nblock of black basalt\nHow many of the above pairs are correctly\nmatched?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "Only three"
      },
      {
        "id": "D",
        "text": "All four"
      }
    ],
    "correctOption": "D",
    "explanation": "• The Thousand Pillar Temple is one of the most celebrated monuments of the Kakatiya Dynasty. \nConstructed in 1163 CE at Hanamkonda in present-day Telangana, it is renowned for its architectural \nelegance, intricate carvings, and advanced stone craŌsmanship. \n• Pair I is correctly matched. The temple is a Trikutalaya, meaning a temple with three shrines. These \nshrines are dedicated to Shiva (Rudreshwara), Vishnu, and Surya, symbolizing the harmonious \ncoexistence of different streams of Hindu worship. \n• Pair II is correctly matched. The temple is an excellent example of the Vesara architectural style, \nwhich blends features of the northern Nagara and southern Dravidian traditions. The influence of \nDravidian architecture is evident in its structural design and sculptural ornamentation. \n• Pair III is correctly matched. The temple was commissioned by Rudra Deva, one of the earliest and \nmost significant rulers of the Kakatiya kingdom, who played a key role in consolidating Kakatiya \npower in the Deccan. \n• Pair IV is correctly matched. The temple houses a magnificent monolithic Nandi sculpture, carved \nfrom a single block of black basalt and polished to a remarkable finish. It is widely regarded as a \nmasterpiece of Kakatiya stone artistry.",
    "eliminationTips": [
      "The Thousand Pillar Temple is one of the most celebrated monuments of the Kakatiya Dynasty.",
      "Pair I is correctly matched. The temple is a Trikutalaya, meaning a temple with three shrines. These",
      "Pair II is correctly matched. The temple is an excellent example of the Vesara architectural style,",
      "Pair III is correctly matched. The temple was commissioned by Rudra Deva, one of the earliest and"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q092",
    "number": 92,
    "stem": "With reference to Article 17 of the\nConstitution of India, which one of the\nfollowing statements is correct?",
    "options": [
      {
        "id": "A",
        "text": "It abolishes untouchability and forbids its practice in any form, but allows reasonable restrictions in the interest of public health."
      },
      {
        "id": "B",
        "text": "The right under Article 17 is enforceable only against state action and does not apply to private individuals."
      },
      {
        "id": "C",
        "text": "The term 'untouchability' is explicitly defined under the Protection of Civil Rights Act, 1955."
      },
      {
        "id": "D",
        "text": "It is an absolute right that is enforceable against both the State and private individuals, and no constitutional exceptions are provided."
      }
    ],
    "correctOption": "D",
    "explanation": "• Article 17 of the Constitution declares: “Untouchability” is abolished and its practice in any form is \nforbidden. The enforcement of any disability arising out of untouchability shall be an offence \npunishable in accordance with law. It is one of the strongest provisions among the Fundamental \nRights and reflects the commitment of the Constitution to social equality and human dignity. \n• Option (d) is correct. Article 17 is regarded as an absolute constitutional prohibition. Unlike several \nother Fundamental Rights, it contains no constitutional exceptions or reasonable restrictions. \nFurther, it is enforceable not only against the State but also against private individuals, making it an \nexample of a Fundamental Right with horizontal application. Parliament enacted the Protection of \nCivil Rights Act, 1955 and later the Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) \nAct, 1989 to give effect to this constitutional mandate. \n• Option (a) is incorrect because Article 17 provides no exception based on public health or any other \nground. \n• Option (b) is incorrect because Article 17 applies against both State action and private conduct. \n• Option (c) is incorrect because the Protection of Civil Rights Act does not provide an exhaustive \nconstitutional definition of \"untouchability\"; judicial interpretation has clarified that the term refers \nto the social disabilities historically associated with the caste system and not to every form of social \nexclusion.",
    "eliminationTips": [
      "Article 17 of the Constitution declares: “Untouchability” is abolished and its practice in any form is",
      "Option (d) is correct. Article 17 is regarded as an absolute constitutional prohibition. Unlike several",
      "Option (a) is incorrect because Article 17 provides no exception based on public health or any other",
      "Option (b) is incorrect because Article 17 applies against both State action and private conduct."
    ],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q093",
    "number": 93,
    "stem": "Consider the following:\nColumn III\nColumn\nColumn I\n(Permissible\n(Constitutional\n(Freedom)\nRestriction\nSub-clause)\nGround)\n1. Freedom\nX. Friendly\nArticle\nof speech A.\nrelations with\nB.\nand\nexpression\n2. Freedom\nof\nforeign States\nY. Sovereignty\nArticle\nand integrity\npeaceable 19(1)(b)\nassembly\n3. Freedom\nc\nof\nassociation\nof India\nArticle Z. Public order\nor morality\nHow many of the above are correctly matched?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "All three"
      },
      {
        "id": "D",
        "text": "None"
      }
    ],
    "correctOption": "C",
    "explanation": "• Article 19 of the Constitution guarantees six fundamental freedoms to citizens, subject to \nreasonable restrictions imposed by the State.  \n• Row 1 is correct. Freedom of speech and expression is guaranteed under Article 19(1)(a). Under \nArticle 19(2), the State may impose reasonable restrictions on this freedom in the interests of \nsovereignty and integrity of India, security of the State, friendly relations with foreign States, public \norder, decency or morality, contempt of court, defamation, and incitement to an offence. Therefore, \n“friendly relations with foreign States” is a valid restriction ground. \n• Row 2 is correct. Freedom to assemble peaceably and without arms is guaranteed under Article \n19(1)(b). According to Article 19(3), restrictions may be imposed in the interests of public order and \nthe sovereignty and integrity of India. Hence, the match is correct. \n• Row 3 is also correct. Freedom to form associations, unions, or cooperative societies is guaranteed \nunder Article 19(1)(c). Under Article 19(4), reasonable restrictions may be imposed in the interests \nof sovereignty and integrity of India, public order, and morality. Therefore, “public order or \nmorality” is a valid restriction ground.",
    "eliminationTips": [
      "Article 19 of the Constitution guarantees six fundamental freedoms to citizens, subject to",
      "Row 1 is correct. Freedom of speech and expression is guaranteed under Article 19(1)(a). Under",
      "Row 2 is correct. Freedom to assemble peaceably and without arms is guaranteed under Article",
      "Row 3 is also correct. Freedom to form associations, unions, or cooperative societies is guaranteed"
    ],
    "subject": "polity",
    "topic": "Fundamental Rights",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q094",
    "number": 94,
    "stem": "Match the following geographical features\nof Canada with their descriptions:\nRegion\nCanadian\nShield\nM.\nInterior\nPlains\nIll .\nWestern\nCordillera\nGeological Economic/Resource\nSignificance\nFeature\nA. Massive\n1. Rich in gold, silver,\nPrecambrian\nand copper\nPlateau\nB. Rugged\n2. High hydroelectric\nmountain\npotential and timber\nbelt\nc.\n3. Major source of\nSedimentary\ncoal, oil, and gas\ndeposits\nSelect the correct answer using the code given\nbelow:",
    "options": [
      {
        "id": "A",
        "text": "I-A-I, II-B-2, Ill-C-3"
      },
      {
        "id": "B",
        "text": "I-B-2, II-A-I, Ill-C-3"
      },
      {
        "id": "C",
        "text": "I-A-I, II-c-3, Ill-B-2"
      },
      {
        "id": "D",
        "text": "I-c-3, II-B-2, III-A-I"
      }
    ],
    "correctOption": "C",
    "explanation": "I. Canadian Shield → A → 1 \nThe Canadian Shield is one of the world's oldest geological formations, consisting primarily of \nPrecambrian crystalline rocks. It covers a large portion of eastern and central Canada. Due to \nextensive mineralization over geological time, it contains abundant deposits of gold, silver, copper, \nnickel, uranium, and iron ore, making it Canada's most important mining region. \n \nII. Interior Plains → C → 3 \nThe Interior Plains lie between the Canadian Shield and the Western Cordillera. They are composed \nlargely of sedimentary rocks and deposits that accumulated over millions of years. These \nsedimentary basins contain vast reserves of petroleum, natural gas, coal, and potash, making the \nregion a major energy-producing area. \nIII. Western Cordillera → B → 2 \n\n \nThe Western Cordillera comprises the Rocky Mountains, Coast Mountains, and associated ranges. \nIts rugged relief, abundant rivers, and heavy precipitation create exceptional hydroelectric \npotential. The region is also extensively forested, supporting a significant timber and forestry \nindustry.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q095",
    "number": 95,
    "stem": "Which one of the following best describes\nthe \"One Health\" approach as integrated\nwithin the SEHAT Mission?",
    "options": [
      {
        "id": "A",
        "text": "A centralized health database that stores the medical history of every citizen to ensure uniform treatment."
      },
      {
        "id": "B",
        "text": "A collaborative framework addressing the interconnected health of people, animals, and the environment through agricultural and medical planning."
      },
      {
        "id": "C",
        "text": "A mandatory health insurance scheme covering both rural farmers and urban industrial workers under a single premium."
      },
      {
        "id": "D",
        "text": "A policy focusing on the production of a single \"super-food\" crop to meet the entire nation's micronutrient requirements."
      }
    ],
    "correctOption": "B",
    "explanation": "The One Health approach is an integrated and multidisciplinary framework that recognizes that the \nhealth of humans, animals, plants, and the environment are closely interconnected. It promotes \ncollaboration among sectors such as public health, veterinary sciences, agriculture, wildlife \nmanagement, and environmental conservation to prevent and manage health risks. \n \nWithin initiatives such as the SEHAT Mission, the One Health approach emphasizes: \n• \nSurveillance and control of zoonotic diseases (diseases transmitted between animals and humans).  \n• \nCoordination between medical and veterinary institutions.  \n• \nSustainable agricultural and livestock practices.  \n• \nEnvironmental protection and ecosystem health.  \n• \nStrengthening preparedness against emerging infectious diseases and antimicrobial resistance.  \nOption (b) correctly captures this essence by highlighting the interconnected health of people, \nanimals, and the environment through coordinated planning and action. \n \n• \nOption (a) describes a centralized digital health record system, which is not the core idea of One \nHealth.  \n• \nOption (c) relates to health insurance coverage and financing rather than integrated health \ngovernance.  \n• \nOption (d) concerns agricultural production and nutrition policy, not the broader human-animal-\nenvironment health nexus.  \nThe One Health concept gained global prominence following outbreaks such as COVID-19, avian \ninfluenza, and other zoonotic diseases, highlighting the need for coordinated action across sectors.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q096",
    "number": 96,
    "stem": "Consider the following statements:\nStatement-I: The Country Strategic\nOpportunities Programme (COSOP) focuses\nheavily on the structural empowerment of\ngrassroots organizations such as Self-Help\nGroups (SHGs), Farmer Producer Organisations\n(FPOs), and cooperatives.\nStatement-II: Connecting local rural\ninstitutions to global value chains and\nleveraging them for women-led financial\ninclusion is vital for mitigating vulnerability to\nclimate and economic shocks.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I"
      },
      {
        "id": "B",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I"
      },
      {
        "id": "C",
        "text": "Statement-I is correct but Statement-II is incorrect"
      },
      {
        "id": "D",
        "text": "Statement-I is incorrect but Statement-II is correct"
      }
    ],
    "correctOption": "A",
    "explanation": "• The Country Strategic Opportunities Programme (COSOP) of International Fund for Agricultural \nDevelopment serves as a medium-term framework guiding rural development interventions in \npartner countries. A key objective of COSOP is to strengthen community-based institutions and \nenhance the resilience of rural populations. \n• Statement-I is correct. COSOP places significant emphasis on the empowerment and capacity-\nbuilding of grassroots organizations such as Self-Help Groups (SHGs), Farmer Producer \nOrganisations (FPOs), cooperatives, and other community institutions. These organizations help \nsmallholders access credit, markets, technology, and extension services while improving collective \nbargaining power. \n• Statement-II is also correct. A major component of contemporary rural development strategy is \nconnecting local institutions to regional and global value chains, improving market access, \npromoting women-led enterprises, and expanding financial inclusion. Such measures strengthen \nlivelihoods and enhance resilience against climate-related disruptions, price volatility, and economic \nshocks. \n• Statement-II correctly explains Statement-I. COSOP focuses on strengthening SHGs, FPOs, and \ncooperatives precisely because these institutions act as vehicles for financial inclusion, market \nintegration, women's empowerment, and climate resilience. By linking grassroots organizations with \nbroader value chains and economic opportunities, rural communities become better equipped to \nwithstand environmental and economic challenges.",
    "eliminationTips": [
      "The Country Strategic Opportunities Programme (COSOP) of International Fund for Agricultural",
      "Statement-I is correct. COSOP places significant emphasis on the empowerment and capacity-",
      "Statement-II is also correct. A major component of contemporary rural development strategy is",
      "Statement-II correctly explains Statement-I. COSOP focuses on strengthening SHGs, FPOs, and"
    ],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q097",
    "number": 97,
    "stem": "The primary industrial objective of the\nSurface\nCoal/Lignite\nGasification\ntechnology promoted by the Ministry of\nCoal is to convert solid coal reserves into\nwhich of the following essential\nintermediate products?",
    "options": [
      {
        "id": "A",
        "text": "Liquefied Petroleum Gas (LPG)"
      },
      {
        "id": "B",
        "text": "Synthesis Gas (Syngas)"
      },
      {
        "id": "C",
        "text": "Bituminous Tar"
      },
      {
        "id": "D",
        "text": "Metallurgical Coke"
      }
    ],
    "correctOption": "B",
    "explanation": "Surface Coal/Lignite Gasification is a clean coal technology promoted by the Ministry of Coal to \nenhance the utilization of India's vast coal and lignite reserves while reducing dependence on imported \nfuels and feedstocks. \nIn this process, coal or lignite is reacted with a controlled amount of oxygen, air, steam, or a \ncombination of these agents at high temperatures. Instead of complete combustion, the feedstock \nundergoes partial oxidation, producing a combustible gas mixture known as Synthesis Gas (Syngas). \nSyngas primarily consists of: \n• \nCarbon Monoxide (CO)  \n• \nHydrogen (H₂)  \n• \nSmall quantities of Carbon Dioxide (CO₂), Methane (CH₄), and other gases  \nSyngas serves as a crucial industrial intermediate and can be used for: \n• \nProduction of ammonia and urea fertilizers  \n• \nMethanol manufacturing  \n• \nSynthetic natural gas production  \n• \nHydrogen generation  \n• \nPower generation  \n• \nVarious petrochemical applications  \n \n• \nOption (a) Liquefied Petroleum Gas (LPG): LPG is mainly a mixture of propane and butane and is \nnot the direct product of coal gasification.  \n• \nOption (c) Bituminous Tar: Tar may be a by-product in some processes but is not the primary \nobjective.  \n• \nOption (d) Metallurgical Coke: Coke is produced through coal carbonization, not gasification.  \nThus, the principal industrial objective of surface coal/lignite gasification is the production of \nSyngas, a versatile feedstock for multiple downstream industries.",
    "eliminationTips": [],
    "subject": "polity",
    "topic": "Features & Provisions",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q098",
    "number": 98,
    "stem": "Consider the following statements\nregarding Ganges soft-shell turtle:\nStatement I: The Ganges soft-shell turtle is\nhighly effective in maintaining the sanitation\nand health of major South Asian river systems.\nStatement II:\nIt acts as an opportunistic\ncarnivore and scavenger that actively feeds on\ndead organic and animal matter, fish, and\ncarrion.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I"
      },
      {
        "id": "B",
        "text": "Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I"
      },
      {
        "id": "C",
        "text": "Statement-I is correct but Statement-II is incorrect"
      },
      {
        "id": "D",
        "text": "Statement-I is incorrect but Statement-II is correct"
      }
    ],
    "correctOption": "A",
    "explanation": "• The Ganges soŌshell turtle is an ecologically important freshwater turtle found in major river \nsystems such as the Ganga, Brahmaputra, Indus, and their tributaries. It plays a significant role in \nmaintaining the ecological balance and cleanliness of riverine ecosystems. \n• Statement-I is correct. The Ganges soŌ-shell turtle contributes to the sanitation and health of river \nsystems by removing decaying organic matter and animal remains from water bodies. By consuming \nsuch waste, it helps reduce the accumulation of pollutants and supports nutrient recycling within \naquatic ecosystems. \n• Statement-II is also correct. The species is an opportunistic carnivore and scavenger. Its diet \nincludes dead animal matter, carrion, fish, molluscs, aquatic invertebrates, and other organic \ndebris. Owing to its feeding habits, it oŌen occupies a high trophic position in the river ecosystem \nand serves as an efficient natural scavenger. \n• Statement-II correctly explains Statement-I. The \nturtle's ability to feed on carcasses and \ndecomposing organic matter is precisely what \nmakes it valuable for river sanitation. By removing \ndead organisms and biological waste from the \nwater, it helps maintain water quality and limits \nthe spread of pathogens. This ecological service \nhas led to its use in river conservation initiatives, \nincluding efforts associated with cleaning \nstretches of the Ganga.",
    "eliminationTips": [
      "The Ganges soŌshell turtle is an ecologically important freshwater turtle found in major river",
      "Statement-I is correct. The Ganges soŌ-shell turtle contributes to the sanitation and health of river",
      "Statement-II is also correct. The species is an opportunistic carnivore and scavenger. Its diet",
      "Statement-II correctly explains Statement-I. The"
    ],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q099",
    "number": 99,
    "stem": "Consider the following statements\nregarding Committee on Empowerment of\nWomen:\nStatement I: The Committee on\nEmpowerment of Women plays a vital role in\ninstitutionalizing gender accountability within\nthe Indian legislative framework.\nIt functions as a cross-party\nStatement II:\nlegislative unit where members rise above\nparty lines to review central policies and\nnational commissions.\nIt possesses executive\nStatement III:\nauthority to suspend funding for ministries\nfailing to meet safety outcomes under gender-\nbudgeting guidelines.\nWhich one of the following is correct in respect\nof the above statements?",
    "options": [
      {
        "id": "A",
        "text": "Both Statement II and Statement Ill are correct and both of them explain Statement I"
      },
      {
        "id": "B",
        "text": "Both Statement II and Statement Ill are correct but only one of them explains Statement"
      },
      {
        "id": "C",
        "text": "Only one of the Statements II and Ill is 26 correct and that explains Statement I"
      },
      {
        "id": "D",
        "text": "Neither Statement II nor Statement Ill is correct"
      }
    ],
    "correctOption": "C",
    "explanation": "• The Committee on Empowerment of Women is a Parliamentary Committee that examines measures \ntaken by the government to improve the status, welfare, and empowerment of women. It \ncontributes significantly to strengthening gender accountability within the legislative oversight \nframework. \n• Statement I is correct. The Committee plays an important role in institutionalizing gender \naccountability by scrutinizing government policies, programmes, and institutions related to \nwomen's welfare and empowerment. Through reports and recommendations, it enhances \nparliamentary oversight on gender-related issues. \n• Statement II is correct. The Committee functions as a multi-party parliamentary body, comprising \nmembers from different political parties. Like other parliamentary committees, it generally works \nthrough consensus and detailed examination rather than partisan debate. It reviews the functioning \nof ministries, departments, and bodies such as the National Commission for Women, thereby \ncontributing to the objectives mentioned in Statement I. Hence, Statement II explains Statement I. \n• Statement III is incorrect. The Committee does not possess executive powers. Parliamentary \ncommittees can examine, review, recommend, and report, but they cannot suspend funding, \nimpose penalties, or enforce compliance on ministries. Such powers rest with the executive and \nParliament through budgetary and legislative processes.",
    "eliminationTips": [
      "The Committee on Empowerment of Women is a Parliamentary Committee that examines measures",
      "Statement I is correct. The Committee plays an important role in institutionalizing gender",
      "Statement II is correct. The Committee functions as a multi-party parliamentary body, comprising",
      "Statement III is incorrect. The Committee does not possess executive powers. Parliamentary"
    ],
    "subject": "polity",
    "topic": "Political Systems & Constitutionalism",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  },
  {
    "id": "test01-q100",
    "number": 100,
    "stem": "Consider the following statements\nregarding the economic impacts of\nCapital Flight on an emerging economy:\n1. It leads to a sharp depreciation of the\ndomestic currency, which increases\ninflationary pressures arising from imports.\n2. It results in a significant accumulation and\nexpansion of the nation's foreign exchange\nreserves due to capital rebalancing.\n3. It induces substantial volatility in domestic\nequity markets as Foreign Institutional\nInvestors become net sellers.\nHow many of the above statements are\nincorrect?",
    "options": [
      {
        "id": "A",
        "text": "Only one"
      },
      {
        "id": "B",
        "text": "Only two"
      },
      {
        "id": "C",
        "text": "All three"
      },
      {
        "id": "D",
        "text": "None"
      }
    ],
    "correctOption": "A",
    "explanation": "• Capital Flight refers to the large-scale movement of financial assets and capital out of a country due \nto economic uncertainty, political instability, currency concerns, rising interest rates abroad, or loss \nof investor confidence. It can have significant adverse consequences for an emerging economy. \n• Statement 1 is correct. When capital leaves a country, demand for foreign currencies rises while \ndemand for the domestic currency falls. This oŌen results in depreciation of the domestic currency. \nA weaker currency makes imports such as crude oil, machinery, and fertilizers more expensive, \ncontributing to imported inflation. This can increase fiscal pressures, especially if the government \nprovides subsidies on imported commodities. \n• Statement 2 is incorrect. Capital flight generally causes a reduction, not an expansion, of foreign \nexchange reserves. To stabilize the currency, the central bank may sell foreign exchange reserves in \nthe market. Persistent capital ouƞlows can therefore deplete reserve holdings rather than increase \nthem. \n• Statement 3 is correct. Capital flight is oŌen associated with Foreign Institutional Investors (FIIs) \nselling domestic financial assets and moving funds elsewhere. Large-scale selling can trigger sharp \ndeclines and heightened volatility in stock markets, affecting investor sentiment and market \nstability. \n \n \n\nKey Answers\nT-48379 - Prelims Test-1\n( MARG 2027 – Integrated Prelims cum Mains Program for UPSC CSE 2027 )\nTotal Marks : 200\nQ.\nKey\n1.\nB\n2.\nC\n3.\nC\n4.\nB\n5.\nB\n6.\nB\n7.\nB\n8.\nC\n9.\nB\n10.\nB\n11.\nC\n12.\nB\n13.\nD\n14.\nB\n15.\nB\n16.\nA\n17.\nB\n18.\nD\n19.\nB\n20.\nC\nQ.\nKey\n21.\nA\n22.\nD\n23.\nC\n24.\nA\n25.\nB\n26.\nC\n27.\nA\n28.\nC\n29.\nD\n30.\nA\n31.\nB\n32.\nC\n33.\nC\n34.\nD\n35.\nC\n36.\nC\n37.\nD\n38.\nB\n39.\nA\n40.\nA\nQ.\nKey\n41.\nC\n42.\nD\n43.\nC\n44.\nA\n45.\nB\n46.\nB\n47.\nD\n48.\nA\n49.\nB\n50.\nB\n51.\nB\n52.\nD\n53.\nC\n54.\nD\n55.\nB\n56.\nC\n57.\nC\n58.\nD\n59.\nC\n60.\nB\nQ.\nKey\n61.\nA\n62.\nD\n63.\nD\n64.\nB\n65.\nB\n66.\nD\n67.\nB\n68.\nC\n69.\nD\n70.\nD\n71.\nD\n72.\nB\n73.\nD\n74.\nA\n75.\nB\n76.\nC\n77.\nB\n78.\nA\n79.\nD\n80.\nB\nQ.\nKey\n81.\nC\n82.\nC\n83.\nA\n84.\nA\n85.\nD\n86.\nA\n87.\nB\n88.\nC\n89.\nB\n90.\nC\n91.\nD\n92.\nD\n93.\nC\n94.\nC\n95.\nB\n96.\nA\n97.\nB\n98.\nA\n99.\nC\n100.\nA",
    "eliminationTips": [
      "Capital Flight refers to the large-scale movement of financial assets and capital out of a country due",
      "Statement 1 is correct. When capital leaves a country, demand for foreign currencies rises while",
      "Statement 2 is incorrect. Capital flight generally causes a reduction, not an expansion, of foreign",
      "Statement 3 is correct. Capital flight is oŌen associated with Foreign Institutional Investors (FIIs)"
    ],
    "subject": "polity",
    "topic": "Citizenship",
    "difficulty": "medium",
    "source": "InsightsIAS Prelims 2027 Test 01"
  }
];
