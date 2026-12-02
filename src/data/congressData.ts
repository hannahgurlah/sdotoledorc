export interface ResearchEntry {
  id: string;
  sequence: string;
  title: string;
  presenter: string;
  schoolOrOffice: string;
  reactor: string;
  track:
    | "Teaching & Learning"
    | "Governance & Leadership"
    | "Inclusive Education & ARAL";
  format: "BERF" | "NON-BERF";
  timeSlot: string;
}

export interface PanelMember {
  id: string;
  role: string;
  unit: string;
  focusArea: string;
  assignee: string;
  image: string;
}

export interface KeynoteSpeaker {
  name: string;
  title: string;
  affiliation: string;
  sessionTime: string;
  introTime: string;
  introducedBy: string;
  recognitionTime: string;
  recognitionBy: string;
  image: string;
}

export interface GuestEntry {
  id: string;
  designation: string;
  office: string;
  sessionRole: string;
  guestName: string;
  image: string;
}

export interface CommitteeMember {
  id: string;
  committeeRole: string;
  officeOrUnit: string;
  responsibilities: string;
  memberName: string;
  image: string;
}

export interface SdricMember {
  id: string;
  name: string;
  position: string;
  committeeRole?: string;
  image: string;
}

export interface ProgramSubItem {
  activity: string;
  facilitator: string;
}

export interface ProgramItem {
  time: string;
  phase: "Morning Program" | "Presentation Proper" | "Awarding & Closing";
  title: string;
  facilitator?: string;
  details?: string;
  subItems?: ProgramSubItem[];
}

export const EVENT_INFO = {
  title: "Division Management Research Congress 2026",
  shortTitle: "SDO Toledo City Research Congress 2026",
  tagline:
    "Empowering Education Through Data-Driven Decisions, Collaborative Leadership, and Research Innovation",
  dateDisplay: "December 7, 2026",
  dayOfWeek: "Monday",
  isoTargetDate: "2026-12-07T08:00:00+08:00",
  location: "PDA Moses Hall, CEBECO III, Luray II, Toledo City",
  emcee: "Kerhstine P. Sundo, Planning Officer III",
  partners: [
    {
      name: "DepEd Schools Division of Toledo City",
      shortName: "DepEd Toledo City",
      logo: "/images/toledocity.png",
      role: "Host Division",
    },
  ],
};

export const RESEARCH_LIST: ResearchEntry[] = [
  {
    id: "res-01",
    sequence: "Presenter 1",
    title:
      "Project HOPE (Holistic Outcomes for Program Evaluation): Strengthening the Monitoring and Evaluation of Learning and Development Programs in DepEd-Toledo City",
    presenter: "Maria Fe L. Divera, Darwin L. Bravante",
    schoolOrOffice: "SDO-SGOD-SMME",
    reactor: "Dr. Irene A. Bariquit",
    track: "Governance & Leadership",
    format: "BERF",
    timeSlot: "10:00 – 10:15 AM",
  },
  {
    id: "res-02",
    sequence: "Presenter 2",
    title:
      "Project SAiMS (School Asset and Inventory Management System): Enhancing Resource Accountability and Tracking Efficiency in South District, DepEd Toledo City",
    presenter: "Hannah P. Abasa, Narciso M. Morales Jr.",
    schoolOrOffice: "Ibo Elementary School, Landahan Elementary School",
    reactor: "Mrs. Miangelle Lacson",
    track: "Governance & Leadership",
    format: "BERF",
    timeSlot: "10:15 – 10:30 AM",
  },
  {
    id: "res-03",
    sequence: "Presenter 3",
    title:
      "Project SMART Board (School Management and Administrative Response Tool): Enhancing School Governance and Operational Efficiency among Selected Elementary Schools in Toledo City Division",
    presenter: "Ma. Hazel M. Godornes, Lariz Mae R. Uy, Jessica S. Narvasa",
    schoolOrOffice:
      "Bunga Elem. School, Cantabaco Elem. School, Don Andres Soriano Elem. School",
    reactor: "Dr. Gemma Gay T. Alvez",
    track: "Governance & Leadership",
    format: "BERF",
    timeSlot: "10:30 – 10:45 AM",
  },
  {
    id: "res-04",
    sequence: "Presenter 4",
    title:
      "Project SPARKS (Striking Performance and Advancing Results through Knowledge and Skills): Sustaining TVL Competency Outcomes Through an Institutionalized NCII Training Manual",
    presenter: "Cindy Marie D. Bolarde; Janice E. Lastimoso",
    schoolOrOffice: "Bato National High School",
    reactor: "Dr. Imelda Almiran",
    track: "Teaching & Learning",
    format: "BERF",
    timeSlot: "10:45 – 11:00 AM",
  },
  {
    id: "res-05",
    sequence: "Presenter 5",
    title:
      "Project Syllables to Success: A Syllabic Approach to Enhancing Reading Mastery among Grade 9 Learners",
    presenter: "Annagel Diñise Dequito",
    schoolOrOffice: "Toledo National Vocational School",
    reactor: "Mrs. Jesyl Ruiz",
    track: "Teaching & Learning",
    format: "BERF",
    timeSlot: "11:00 – 11:15 AM",
  },
  {
    id: "res-06",
    sequence: "Presenter 6",
    title:
      "Project Solo Wall Breakthrough: A Visible Thinking Strategy for Enhancing Critical Thinking Skills in Grade 10 Mathematics",
    presenter: "Michelle E. Medrano",
    schoolOrOffice: "Toledo City Science High School",
    reactor: "Dr. Ricardo Bahena",
    track: "Teaching & Learning",
    format: "BERF",
    timeSlot: "11:15 – 11:30 AM",
  },
  {
    id: "res-07",
    sequence: "Presenter 7",
    title:
      "Project Atom Learning App: A Gamified Instructional Tool for Improving Grade 8 Performance in Understanding Atomic Structure",
    presenter: "Marie Jel M. Llanto; Reynold P. Babor; Elmer C. Ihalon",
    schoolOrOffice: "Bunga National High School",
    reactor: "Dr. Geraldo Laña",
    track: "Teaching & Learning",
    format: "BERF",
    timeSlot: "11:30 – 11:45 AM",
  },
  {
    id: "res-08",
    sequence: "Presenter 8",
    title:
      "Project Math is LIFE (Learning through Interactive Formative Experiences): A Three-Stage CRA Intervention for Enhancing Grade 7 Performance in the Addition of Integers",
    presenter:
      "Lifejeana Jesusa H. Longakit; Mary Ann B. Macapagong; Emelia B. Obaner",
    schoolOrOffice: "Matab-ang National High School",
    reactor: "Dr. Mafe S. Ponting",
    track: "Teaching & Learning",
    format: "BERF",
    timeSlot: "11:45 AM – 12:00 NN",
  },
  {
    id: "res-09",
    sequence: "Presenter 9",
    title:
      "Project RAM (Research Apprentice Model): Enhancing Academic Self-Efficacy in Research among Senior High School Learners",
    presenter: "Ji-An M. Catibig; Mariepet C. Agustines; Miriam B. Gimarangan",
    schoolOrOffice: "Luray II National High School",
    reactor: "Mrs. Kerhstine P. Sundo",
    track: "Teaching & Learning",
    format: "BERF",
    timeSlot: "1:00 – 1:15 PM",
  },
  {
    id: "res-10",
    sequence: "Presenter 10",
    title:
      "Project CUE: Enhancing Communication, Understanding, and Expression through Prepared Oral Recapitulation Strategy among Grade 11 TechPro Learners",
    presenter: "Cristine A. Saban; Antonia M. Blanco; Richard G. Armasa",
    schoolOrOffice: "General Climaco National High School",
    reactor: "Dr. Judith N. Ubod",
    track: "Teaching & Learning",
    format: "BERF",
    timeSlot: "1:15 – 1:30 PM",
  },
  {
    id: "res-11",
    sequence: "Presenter 11",
    title:
      "Project Digi-LAS (Digitized Interactive Learning Activity Sheets): Enhancing the Numeracy Skills of Grade I Learners",
    presenter: "Maida A. Pañares; Loretta O. Pahaganas; Glenn Ford M. Bastida",
    schoolOrOffice: "Ibo Elementary School",
    reactor: "Mrs. Zendee Taran",
    track: "Teaching & Learning",
    format: "BERF",
    timeSlot: "1:30 – 1:45 PM",
  },
  {
    id: "res-12",
    sequence: "Presenter 12",
    title:
      "BUILD Math: Basic Understanding Initiated through Lesson Delivery in Mathematics via Video Teaching for Grade 7 Students",
    presenter: "John Rolly L. Legaria",
    schoolOrOffice: "Media Once National High School",
    reactor: "Dr. Mergean Lepitem",
    track: "Teaching & Learning",
    format: "BERF",
    timeSlot: "1:45 – 2:00 PM",
  },
  {
    id: "res-13",
    sequence: "Presenter 13",
    title:
      "PHIL-IRI-BASED Video Animated Reading Passages to Enhance Reading Comprehension of Frustration Readers",
    presenter: "Jose Karlo Trocio, Jerome E. Fajardo",
    schoolOrOffice: "Calibasan Elementary School",
    reactor: "Mrs. Yolanda T. Dela Cerna",
    track: "Teaching & Learning",
    format: "BERF",
    timeSlot: "2:00 – 2:15 PM",
  },
  {
    id: "res-14",
    sequence: "Presenter 14",
    title:
      "From Board to Brain: Enhancing Learning Engagement in the Academic Recovery and Accessible Learning (ARAL) Program",
    presenter: "Genevieve A. Alferez, Roy G. Dingding, Almari M. Librea",
    schoolOrOffice: "Bunga National High School",
    reactor: "Dr. Liezel Borlasa",
    track: "Inclusive Education & ARAL",
    format: "BERF",
    timeSlot: "2:15 – 2:30 PM",
  },
];

export const PANEL_MEMBERS: PanelMember[] = [
  {
    id: "panel-1",
    role: "Board of Judges — Member",
    unit: "CES, Quality Assurance Division (QAD)",
    focusArea: "Quality Assurance, Research Rigor & Standards",
    assignee: "Dr. Benjamin D. Tiongson",
    image: "/images/tiongson.png",
  },
  {
    id: "panel-2",
    role: "Board of Judges — Member",
    unit: "CES, Policy, Planning and Research Division (PPRD)",
    focusArea: "Policy Alignment, Research Impact & Awarding Challenge",
    assignee: "Dr. Helen Sabino",
    image: "/images/sabino.png",
  },
  {
    id: "panel-3",
    role: "Board of Judges — Member",
    unit: "Regional Research Coordinator, PPRD",
    focusArea: "Methodology, Data Analysis & Research Evaluation",
    assignee: "Dr. Shenna Mae T. Comighud",
    image: "/images/cominghud.jpg",
  },
];

export const KEYNOTE_SPEAKER: KeynoteSpeaker = {
  name: "Dr. Maria Fe Camaso",
  title: "Dean",
  affiliation: "University of the Visayas — Toledo City Campus",
  sessionTime: "8:40 – 9:25 AM",
  introTime: "8:30 – 8:40 AM",
  introducedBy: "Dr. Jeffrey C. Lacson, SEPS HRD",
  recognitionTime: "9:25 – 9:30 AM",
  recognitionBy: "Top Management",
  image: "/images/camaso.png",
};

export const GUEST_LIST: GuestEntry[] = [
  {
    id: "guest-2",
    designation: "Schools Division Superintendent",
    office: "DepEd Schools Division of Toledo City — Office of the SDS",
    sessionRole: "Division Message (8:00 – 8:30 AM)",
    guestName: "Dr. Joseph Irwin A. Lagura",
    image: "/images/member-placeholder.svg",
  },
  {
    id: "guest-3",
    designation: "SGOD Chief",
    office: "School Governance & Operations Division, DepEd Toledo City",
    sessionRole: "Words of Welcome & Giving of Challenge",
    guestName: "Dr. Gemma G. T. Alvez",
    image: "/images/member-placeholder.svg",
  },
  {
    id: "guest-4",
    designation: "CID Chief",
    office: "Curriculum Implementation Division, DepEd Toledo City",
    sessionRole: "Congress Rationale (8:00 – 8:30 AM)",
    guestName: "Dr. Kenneth S. Nengasca",
    image: "/images/member-placeholder.svg",
  },
  {
    id: "guest-5",
    designation: "PPRD Chief",
    office: "Policy, Planning and Research Division",
    sessionRole: "Closing Program Message (3:00 – 5:00 PM)",
    guestName: "Dr. Helen Sabino",
    image: "/images/member-placeholder.svg",
  },
  {
    id: "guest-6",
    designation: "Acceptance of Challenge",
    office: "DepEd Schools Division of Toledo City",
    sessionRole: "Acceptance of Challenge (3:00 – 5:00 PM)",
    guestName: "Dr. Lariz Mae Uy",
    image: "/images/member-placeholder.svg",
  },
];

export const RESEARCH_COMMITTEE: CommitteeMember[] = [
  {
    id: "comm-1",
    committeeRole: "Emcee & Mechanics of the Activity",
    officeOrUnit: "Planning Officer III, DepEd Toledo City",
    responsibilities:
      "Program emcee, mechanics briefing, and overall congress flow coordination.",
    memberName: "Mrs. Kerhstine P. Sundo",
    image: "/images/member-placeholder.svg",
  },
  {
    id: "comm-2",
    committeeRole: "Registration & Booth Installation Lead",
    officeOrUnit: "DepEd Schools Division of Toledo City",
    responsibilities:
      "Arrival, registration, and research booth setup (7:00 – 8:00 AM).",
    memberName: "Ms. Summer Alqueza, Ms. Loviemer C. Oyao & Engr. Sherwin John S. Gutang",
    image: "/images/member-placeholder.svg",
  },
  {
    id: "comm-3",
    committeeRole: "Acknowledgement of Participants",
    officeOrUnit: "EPS II - HRD, DepEd Toledo City",
    responsibilities: "Participant recognition and HRD coordination.",
    memberName: "Dr. Edwin Jo M. Jardin",
    image: "/images/member-placeholder.svg",
  },
  {
    id: "comm-4",
    committeeRole: "Introduction of Keynote Speaker",
    officeOrUnit: "SEPS HRD, DepEd Toledo City",
    responsibilities: "Keynote speaker introduction and hospitality.",
    memberName: "Dr. Jeffrey C. Lacson",
    image: "/images/member-placeholder.svg",
  },
  {
    id: "comm-5",
    committeeRole: "Introduction of the Board of Judges",
    officeOrUnit: "PDO I, DepEd Toledo City",
    responsibilities: "Board of Judges introduction and coordination.",
    memberName: "Mrs. Jessa Mae M. Morta",
    image: "/images/member-placeholder.svg",
  },
  {
    id: "comm-6",
    committeeRole: "Reading of Criteria for the Awards",
    officeOrUnit: "PDO I, DepEd Toledo City",
    responsibilities: "Presentation of judging criteria and awards guidelines.",
    memberName: "Ms. Ditas Zambrano",
    image: "/images/member-placeholder.svg",
  },
];

export const PROGRAM_SCHEDULE: ProgramItem[] = [
  {
    time: "7:00 – 8:00 AM",
    phase: "Morning Program",
    title: "Arrival / Installation of Research Booth / Registration",
    facilitator:
      "Ms. Summer Alqueza / Ms. Loviemer C. Oyao / Engr. Sherwin John S. Gutang",
  },
  {
    time: "8:00 – 8:30 AM",
    phase: "Morning Program",
    title: "Opening Preliminaries & Division Messages",
    subItems: [
      { activity: "Philippine National Anthem", facilitator: "AVP" },
      { activity: "Prayer", facilitator: "AVP" },
      { activity: "DepEd Quality Policy Statement", facilitator: "AVP" },
      {
        activity: "Acknowledgement of Participants",
        facilitator: "Dr. Edwin Jo M. Jardin, EPS II - HRD",
      },
      {
        activity: "Words of Welcome",
        facilitator: "Dr. Gemma G. T. Alvez, SGOD Chief",
      },
      {
        activity: "Rationale",
        facilitator: "Dr. Kenneth S. Nengasca, CID Chief",
      },
      {
        activity: "Message",
        facilitator: "Dr. Joseph Irwin A. Lagura, SDS",
      },
      {
        activity: "Mechanics of the Activity",
        facilitator: "Mrs. Kerhstine P. Sundo, Planning Officer III",
      },
    ],
  },
  {
    time: "8:30 – 8:40 AM",
    phase: "Morning Program",
    title: "Introduction of the Keynote Speaker",
    facilitator: "Dr. Jeffrey C. Lacson, SEPS HRD",
  },
  {
    time: "8:40 – 9:25 AM",
    phase: "Morning Program",
    title: "Keynote Speech",
    facilitator:
      "Dr. Maria Fe Camaso, Dean, University of the Visayas - Toledo City Campus",
  },
  {
    time: "9:25 – 9:30 AM",
    phase: "Morning Program",
    title: "Giving of Certificate of Recognition and Token to the Keynote Speaker",
    facilitator: "Top Management",
  },
  {
    time: "9:30 – 9:40 AM",
    phase: "Morning Program",
    title: "Introduction of the Board of Judges",
    facilitator: "Mrs. Jessa Mae M. Morta, PDO I",
    details:
      "Board of Judges: Dr. Benjamin D. Tiongson (CES, QAD), Dr. Helen Sabino (CES, PPRD), and Dr. Shenna Mae T. Comighud (Regional Research Coordinator, PPRD).",
  },
  {
    time: "9:40 – 10:00 AM",
    phase: "Morning Program",
    title: "Reading of Criteria for the Awards",
    facilitator: "Ms. Ditas Zambrano, PDO I",
  },
  {
    time: "10:00 AM – 12:00 NN",
    phase: "Presentation Proper",
    title: "Morning Action Research Presentations (Presenters 1 – 8 + Reactions)",
    details:
      "15-minute slots per presenter including live reactor feedback (Project HOPE through Project Math is LIFE).",
  },
  {
    time: "12:00 NN – 1:00 PM",
    phase: "Presentation Proper",
    title: "Lunch Break",
  },
  {
    time: "1:00 – 2:30 PM",
    phase: "Presentation Proper",
    title: "Afternoon Action Research Presentations (Presenters 9 – 14 + Reactions)",
    details:
      "15-minute slots per presenter including live reactor feedback (Project RAM through From Board to Brain).",
  },
  {
    time: "2:30 – 3:00 PM",
    phase: "Presentation Proper",
    title: "Consolidation of Comments / Deliberation / Preparation for Awarding",
  },
  {
    time: "3:00 – 5:00 PM",
    phase: "Awarding & Closing",
    title: "Awarding and Closing Program",
    facilitator: "Emcee: Kerhstine P. Sundo, Planning Officer III",
    subItems: [
      { activity: "Message", facilitator: "Dr. Helen Sabino, PPRD Chief" },
      {
        activity: "Giving of Challenge",
        facilitator: "Dr. Gemma G. T. Alvez, SGOD Chief",
      },
      { activity: "Acceptance of Challenge", facilitator: "Dr. Lariz Mae Uy" },
      {
        activity:
          "Awarding of Winners: Best Research Booth (1st–3rd), Outstanding Research Presenter Award (1st–3rd), Outstanding Research Paper Award (1st–3rd), Outstanding Research Presentation Award (1st–3rd)",
        facilitator: "PMT",
      },
      { activity: "Closing Prayer", facilitator: "AVP" },
      { activity: "DepEd Toledo City Hymn", facilitator: "AVP" },
    ],
  },
];

export const SDRIC_LEADERSHIP: SdricMember[] = [
  {
    id: "sdric-lead-1",
    name: "Joseph Irwin A. Lagura, PhD, CESO V",
    position: "Schools Division Superintendent",
    image: "/images/lagura.png",
  },
  {
    id: "sdric-lead-2",
    name: "Faustino N. Toradio, PhD",
    position: "Assistant Schools Division Superintendent",
    committeeRole: "SDRIC Chairman",
    image: "/images/asds.png",
  },
  {
    id: "sdric-lead-3",
    name: "Gemma Gay T. Alvez, EdD",
    position: "CES, SGOD",
    committeeRole: "Co-Chairman, SDRIC",
    image: "/images/alvez.png",
  },
  {
    id: "sdric-lead-4",
    name: "Ma. Kenneth S. Nengasca, EdD",
    position: "CES, CID",
    committeeRole: "Co-Chairman",
    image: "/images/nengasca.png",
  },
];

export const SDRIC_MEMBERS: SdricMember[] = [
  {
    id: "sdric-mem-1",
    name: "Ricardo D. Bahena",
    position: "EPSVR — Math",
    image: "/images/bahena.png",
  },
  {
    id: "sdric-mem-2",
    name: "Jesyl Ruiz",
    position: "EPSVR — English",
    image: "/images/ruiz.png",
  },
  {
    id: "sdric-mem-3",
    name: "Dr. Eden C. Lequigan",
    position: "EPSVR — LRMS",
    image: "/images/lequigan.png",
  },
  {
    id: "sdric-mem-4",
    name: "Dr. Irene A. Bariquit",
    position: "EPSVR — SGOD",
    committeeRole: "Head Secretariat",
    image: "/images/bariquit.png",
  },
  {
    id: "sdric-mem-5",
    name: "Geraldo D. Laña",
    position: "EPSVR — Science",
    image: "/images/lana.png",
  },
  {
    id: "sdric-mem-6",
    name: "Geramie T. Ybañez",
    position: "Accountant",
    committeeRole: "Finance",
    image: "/images/ybanez.jpg",
  },
  {
    id: "sdric-mem-7",
    name: "Maria Fe L. Divera",
    position: "SEPS — M and E",
    committeeRole: "Technical Assistant",
    image: "/images/divera.jpg",
  },
  {
    id: "sdric-mem-8",
    name: "Jeffrey C. Lacson",
    position: "SEPS I — HRD",
    committeeRole: "Secretariat Member",
    image: "/images/lacson.png",
  },
  {
    id: "sdric-mem-9",
    name: "Darwin Bravante",
    position: "EPS II — M and E",
    committeeRole: "Technical Assistant",
    image: "/images/bravante.jpg",
  },
  {
    id: "sdric-mem-10",
    name: "Edwin Jo M. Jardin",
    position: "EPS II — HRD",
    committeeRole: "Secretariat Member",
    image: "/images/jardin.png",
  },
  {
    id: "sdric-mem-11",
    name: "Maribel B. Zamora",
    position: "SEPS — Planning and Research",
    committeeRole: "Division Research Coordinator",
    image: "/images/zamora.png",
  },
  {
    id: "sdric-mem-12",
    name: "Kerhstine Paula Sundo",
    position: "Planning Officer III",
    image: "/images/member-placeholder.svg",
  },
];

export const SDRIC_ROLES_AND_FUNCTIONS: string[] = [
  "Provide directions on research initiatives through the national and local Basic Education Research Agenda, and other identified priority research areas in the division;",
  "Evaluate and approve research proposals and other related research initiatives from the schools and community learning centers (CLCs) to be funded under BERF;",
  "Evaluate and approve research proposals and other related research initiatives within the schools division to be funded by other fund sources;",
  "Forge partnerships with academic and research institutions, government agencies, and other DepEd offices on education research initiatives and projects;",
  "Prepare and submit reports to the RRC on all research initiatives conducted in the division from all fund sources;",
  "Resolve emerging issues on the management and conduct of research;",
  "Ensure that cost estimates fall under the existing accounting and auditing rules and regulations; and",
  "Endorse approved school level proposals to the Regional Office for confirmation and release of funds under BERF.",
];
