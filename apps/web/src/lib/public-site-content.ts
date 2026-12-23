import type { Locale } from "./messages";

export type StarterPage = {
  title: string;
  eyebrow: string;
  intro: string;
  sections: readonly { heading: string; body: string }[];
  note?: string;
  next?: { label: string; path: string };
};

type PageEntry = { slug: string; group: "program" | "support" | "connect"; en: StarterPage; ta: StarterPage };

export const starterPages: readonly PageEntry[] = [
  {
    slug: "about", group: "program",
    en: { title: "About the program", eyebrow: "Our purpose", intro: "The Social Justice Entrepreneurship Hub (SJEH) helps people start a business or strengthen one they already run.", sections: [
      { heading: "Who the hub supports", body: "The hub works with aspiring, first-generation and established entrepreneurs, particularly those from Scheduled Caste and Scheduled Tribe communities." },
      { heading: "Practical business questions", body: "How do you find your first customers, set a budget or respond when sales slow down? Work through these questions with practitioners using your own business as a case study." },
      { heading: "The training cohort", body: "The hub’s entrepreneurship development training focuses on 50 Scheduled Caste entrepreneurs. Check the cohort criteria before applying." },
    ], next: { label: "Explore eligibility", path: "/pages/eligibility" } },
    ta: { title: "திட்டம் பற்றி", eyebrow: "எங்கள் நோக்கம்", intro: "சமூகநீதி தொழில்முனைவோர் மையம் (SJEH) தொழில் தொடங்க விரும்புவோருக்கும் ஏற்கெனவே தொழில் நடத்துவோருக்கும் துணை நிற்கிறது.", sections: [
      { heading: "யாருக்கான மையம்?", body: "குறிப்பாகப் பட்டியல் மற்றும் பழங்குடியினச் சமூகங்களைச் சேர்ந்த தொடக்கநிலை, முதல் தலைமுறை மற்றும் அனுபவமுள்ள தொழில்முனைவோருக்கு இந்த மையம் உதவுகிறது." },
      { heading: "நடைமுறைக் கேள்விகள்", body: "வாடிக்கையாளர்களை எப்படிக் கண்டறிவது? வரவு செலவை எப்படித் திட்டமிடுவது? விற்பனை குறைந்தால் என்ன செய்வது? உங்கள் தொழிலை அடிப்படையாகக் கொண்டு வல்லுநர்களுடன் விடை காணுங்கள்." },
      { heading: "பட்டியலினத் தொழில்முனைவோர் மேம்பாட்டுப் பயிற்சி", body: "இந்தப் பயிற்சி 50 பட்டியலினத் தொழில்முனைவோருக்காக வடிவமைக்கப்பட்டுள்ளது. விண்ணப்பிக்கும் முன் தகுதி விவரங்களைப் பாருங்கள்." },
    ], next: { label: "தகுதியை அறிக", path: "/pages/eligibility" } },
  },
  {
    slug: "eligibility", group: "program",
    en: { title: "Eligibility", eyebrow: "Before you apply", intro: "This training cohort is for 50 entrepreneurs from Scheduled Caste communities aged 18–45.", sections: [
      { heading: "Selection priorities", body: "Priority goes to people already running businesses in Chennai and its suburbs, especially first-generation entrepreneurs." },
      { heading: "Inclusive participation", body: "Women, men, transgender people and people of all other genders are welcome. The program is designed to include entrepreneurs with disabilities." },
      { heading: "Weekend commitment", body: "Classes take place on Saturdays and Sundays for a total of 15 days over three months." },
    ], note: "Location and prior business ownership are selection priorities, not stated as mandatory conditions.", next: { label: "How to apply", path: "/pages/apply" } },
    ta: { title: "தகுதி", eyebrow: "விண்ணப்பிக்கும் முன்", intro: "இந்தப் பயிற்சி 18–45 வயதுக்குட்பட்ட பட்டியலினச் சமூகத்தைச் சேர்ந்த 50 தொழில்முனைவோருக்கானது.", sections: [
      { heading: "தேர்வில் முன்னுரிமை", body: "சென்னை மற்றும் அதன் புறநகர்ப் பகுதிகளில் ஏற்கெனவே தொழில் நடத்துவோருக்கு, குறிப்பாக முதல் தலைமுறைத் தொழில்முனைவோருக்கு முன்னுரிமை வழங்கப்படும்." },
      { heading: "அனைவருக்கும் வாய்ப்பு", body: "பெண்கள், ஆண்கள், திருநர் உள்ளிட்ட அனைத்துப் பாலினத்தவரும் மாற்றுத்திறனாளிகளும் பங்கேற்கும் வகையில் பயிற்சி வடிவமைக்கப்பட்டுள்ளது." },
      { heading: "வார இறுதி வகுப்புகள்", body: "மூன்று மாதங்களில் சனி மற்றும் ஞாயிற்றுக்கிழமைகளில் மொத்தம் 15 நாட்கள் வகுப்புகள் நடைபெறும்." },
    ], note: "இருப்பிடமும் ஏற்கெனவே தொழில் நடத்துவதும் முன்னுரிமைக்கான காரணிகள். அவை கட்டாய நிபந்தனைகளாகக் குறிப்பிடப்படவில்லை.", next: { label: "விண்ணப்பிப்பது எப்படி", path: "/pages/apply" } },
  },
  {
    slug: "benefits", group: "program",
    en: { title: "What the program offers", eyebrow: "Benefits", intro: "Use your own business to develop a practical business plan and a five-year growth roadmap.", sections: [
      { heading: "Test your idea", body: "Talk to potential customers, compare competitors and check whether your idea can cover its costs." },
      { heading: "Explore funding", body: "Learn to compare government schemes, subsidies and bank loans, choose a suitable option and prepare the application documents." },
      { heading: "Keep learning", body: "The mobile app and digital platform bring together course materials, funding information and access to mentors for three months after training." },
    ], note: "Training covers how to apply for finance. A lender or government department decides whether to approve it.", next: { label: "See the training structure", path: "/pages/training-structure" } },
    ta: { title: "திட்டத்தின் பயன்கள்", eyebrow: "பயன்கள்", intro: "உங்கள் தொழிலை அடிப்படையாகக் கொண்டு வணிகத் திட்டத்தையும் ஐந்தாண்டு வளர்ச்சித் திட்டத்தையும் உருவாக்குங்கள்.", sections: [
      { heading: "யோசனையைச் சோதியுங்கள்", body: "வாடிக்கையாளர்களிடம் பேசுங்கள். போட்டியாளர்களுடன் ஒப்பிட்டு உங்கள் தொழிலின் வருவாய் செலவுகளை ஈடுகட்டுமா என மதிப்பிடுங்கள்." },
      { heading: "நிதி வாய்ப்புகள்", body: "அரசுத் திட்டங்கள், மானியங்கள், வங்கிக் கடன்களை ஒப்பிட்டுப் பொருத்தமானதைத் தேர்வு செய்யவும் விண்ணப்ப ஆவணங்களைத் தயாரிக்கவும் கற்றுக்கொள்ளுங்கள்." },
      { heading: "தொடர்ந்து கற்றிடுங்கள்", body: "கைப்பேசிச் செயலி மற்றும் இணையத் தளத்தில் பாடப் பொருட்கள், நிதி வாய்ப்புகள், பயிற்சிக்குப் பிந்தைய மூன்று மாத வழிகாட்டுதல் ஆகியவை கிடைக்கும்." },
    ], note: "நிதிக்கு விண்ணப்பிக்கும் முறையைப் பயிற்சி விளக்குகிறது. ஒப்புதல் வழங்குவது வங்கி அல்லது சம்பந்தப்பட்ட அரசுத் துறையின் முடிவு.", next: { label: "பயிற்சி அமைப்பைப் பாருங்கள்", path: "/pages/training-structure" } },
  },
  {
    slug: "training-structure", group: "program",
    en: { title: "Training structure", eyebrow: "How learning works", intro: "The 15 training days are spread across Saturdays and Sundays over three months, rather than taught on consecutive days.", sections: [
      { heading: "Build a business plan", body: "Start with your idea, day-to-day operations and financial management. Learn how to use networks, marketing, branding and technology to reach customers and explore funding." },
      { heading: "Practise with specialists", body: "Researchers and industry practitioners draw on challenges faced by Scheduled Caste entrepreneurs. Discussions, case studies and exercises cover risk management, leadership, communication and personal development." },
      { heading: "Plan five years of growth", body: "Test new ideas with customers, assess feasibility and analyse competitors. Use what you learn to set goals for your business over the next five years." },
    ], note: "You will also practise choosing a government scheme, subsidy or bank loan and preparing the documents to apply.", next: { label: "Explore mentoring", path: "/pages/mentors" } },
    ta: { title: "பயிற்சி அமைப்பு", eyebrow: "கற்றல் முறை", intro: "தொடர்ச்சியாக 15 நாட்கள் அல்லாமல், மூன்று மாதங்களில் சனி மற்றும் ஞாயிற்றுக்கிழமைகளில் மொத்தம் 15 நாட்கள் பயிற்சி நடைபெறும்.", sections: [
      { heading: "வணிகத் திட்டம் உருவாக்குதல்", body: "தொழில் யோசனை, தினசரி செயல்பாடுகள், நிதி நிர்வாகம் ஆகியவற்றுடன் தொடங்குங்கள். தொழில் தொடர்புகள், சந்தைப்படுத்தல், பிராண்டிங், தொழில்நுட்பம் மற்றும் நிதி வாய்ப்புகளை அறியுங்கள்." },
      { heading: "வல்லுநர்களுடன் பயிற்சி", body: "பட்டியலினத் தொழில்முனைவோர் எதிர்கொள்ளும் சவால்களை அடிப்படையாகக் கொண்டு ஆய்வாளர்களும் துறை வல்லுநர்களும் வழிகாட்டுவார்கள். கலந்துரையாடல்கள், நிகழ்வு ஆய்வுகள், பயிற்சிகள் மூலம் இடர் மேலாண்மை, தலைமைத்துவம், தகவல் தொடர்பு மற்றும் ஆளுமை வளர்ச்சியைக் கற்பீர்கள்." },
      { heading: "ஐந்தாண்டு வளர்ச்சித் திட்டம்", body: "புதிய யோசனைகளை வாடிக்கையாளர்களிடம் சோதித்து, சாத்தியக்கூறுகளையும் போட்டியாளர்களையும் ஆய்வு செய்யுங்கள். அடுத்த ஐந்து ஆண்டுகளுக்கான இலக்குகளைத் திட்டமிடுங்கள்." },
    ], note: "அரசுத் திட்டம், மானியம் அல்லது வங்கிக் கடனைத் தேர்வு செய்து விண்ணப்ப ஆவணங்களைத் தயாரிக்கவும் பயிற்சி பெறுவீர்கள்.", next: { label: "வழிகாட்டுதலை ஆராயுங்கள்", path: "/pages/mentors" } },
  },
  {
    slug: "mentors", group: "program",
    en: { title: "Mentoring", eyebrow: "Guidance", intro: "For three months after training, you can contact mentors through the mobile app and digital platform.", sections: [
      { heading: "Bring a specific challenge", body: "Describe a problem you face, such as rising costs, finding customers or choosing a funding option." },
      { heading: "Discuss the next step", body: "Compare possible responses with a mentor and decide what to try in your business." },
      { heading: "Track progress", body: "Compare results with your business plan and update your five-year growth roadmap." },
    ], next: { label: "Explore resources", path: "/pages/resources" } },
    ta: { title: "வழிகாட்டுதல்", eyebrow: "ஆதரவு", intro: "பயிற்சி முடிந்த பிறகு மேலும் மூன்று மாதங்களுக்கு கைப்பேசிச் செயலி மற்றும் இணையத் தளம் வழியாக வழிகாட்டிகளை அணுகலாம்.", sections: [
      { heading: "சவாலை விளக்குங்கள்", body: "செலவு அதிகரிப்பு, வாடிக்கையாளர்களைக் கண்டறிதல் அல்லது நிதி வாய்ப்பைத் தேர்வு செய்தல் போன்ற ஒரு சிக்கலை விவரியுங்கள்." },
      { heading: "அடுத்த செயலைத் தேர்வு செய்யுங்கள்", body: "வழிகாட்டியுடன் தீர்வுகளை ஒப்பிட்டு உங்கள் தொழிலில் எதை முயற்சிப்பது என்று முடிவு செய்யுங்கள்." },
      { heading: "முன்னேற்றத்தைக் கண்காணியுங்கள்", body: "முடிவுகளை வணிகத் திட்டத்துடன் ஒப்பிட்டு, ஐந்தாண்டு வளர்ச்சித் திட்டத்தைப் புதுப்பியுங்கள்." },
    ], next: { label: "வளங்களை ஆராயுங்கள்", path: "/pages/resources" } },
  },
  {
    slug: "success-stories", group: "support",
    en: { title: "Stories from the journey", eyebrow: "Success stories", intro: "As participant stories are approved for publication, this space will share experiences and lessons from their entrepreneurship journeys.", sections: [
      { heading: "Real experiences", body: "Published stories will reflect the person’s own path, the work involved, and what they learned along the way." },
      { heading: "Lessons you can use", body: "Stories can offer perspective on turning ideas into action without promising that every journey will look the same." },
    ], note: "No individual stories are presented until they are approved and published.", next: { label: "View published stories", path: "/content/testimonial" } },
    ta: { title: "பயணக் கதைகள்", eyebrow: "வெற்றிக் கதைகள்", intro: "பங்கேற்பாளர்களின் கதைகள் வெளியீட்டுக்கு ஒப்புதல் பெறும்போது, அவர்களின் தொழில்முனைவுப் பயண அனுபவங்களையும் கற்றல்களையும் இங்கே பகிரலாம்.", sections: [
      { heading: "உண்மையான அனுபவங்கள்", body: "வெளியிடப்படும் கதைகள் அந்த நபரின் பாதை, அவர் செய்த வேலை, அதில் கற்றவை ஆகியவற்றைப் பிரதிபலிக்கும்." },
      { heading: "உதவும் கற்றல்கள்", body: "ஒவ்வொருவரின் பயணமும் ஒன்றுபோல் இருக்கும் என்று உறுதி செய்யாமல், யோசனையைச் செயலாக்கும் அனுபவத்தை கதைகள் காட்டலாம்." },
    ], note: "ஒப்புதல் பெற்று வெளியிடப்படும் வரை எந்த நபரின் கதையும் இங்கே இடம்பெறாது.", next: { label: "வெளியிடப்பட்ட கதைகள்", path: "/content/testimonial" } },
  },
  {
    slug: "resources", group: "support",
    en: { title: "Resources", eyebrow: "Keep learning", intro: "Find public learning material and practical references here as the program publishes them.", sections: [
      { heading: "Start with the basics", body: "Resources may help you explore business ideas, customers, planning, and the work of running a venture." },
      { heading: "Use trusted material", body: "Program teams can publish approved articles, documents, and links for public use." },
      { heading: "Go deeper when enrolled", body: "Participants may find additional course materials inside their learning area when their program provides them." },
    ], note: "Downloads and resource links appear only after they are reviewed and published.", next: { label: "Explore schemes", path: "/pages/schemes" } },
    ta: { title: "வளங்கள்", eyebrow: "தொடர்ந்து கற்றல்", intro: "திட்டம் வெளியிடும் போது பொது கற்றல் பொருட்களையும் நடைமுறைத் தகவல்களையும் இங்கே காணலாம்.", sections: [
      { heading: "அடிப்படைகளில் தொடங்குங்கள்", body: "தொழில் யோசனைகள், வாடிக்கையாளர்கள், திட்டமிடல், தொழிலை நடத்தும் வேலை ஆகியவற்றை ஆராய வளங்கள் உதவலாம்." },
      { heading: "நம்பகமான தகவல்", body: "திட்டக் குழுக்கள் பொது பயன்பாட்டுக்கான ஒப்புதல் பெற்ற கட்டுரைகள், ஆவணங்கள், இணைப்புகளை வெளியிடலாம்." },
      { heading: "சேர்ந்த பிறகு மேலும் கற்கலாம்", body: "திட்டம் வழங்கினால் பங்கேற்பாளர்கள் தங்கள் கற்றல் பகுதியில் கூடுதல் பாடப் பொருட்களைப் பார்க்கலாம்." },
    ], note: "மதிப்பாய்வு செய்யப்பட்டு வெளியிடப்பட்ட பின்னரே பதிவிறக்கங்களும் வள இணைப்புகளும் தோன்றும்.", next: { label: "திட்டங்களை ஆராயுங்கள்", path: "/pages/schemes" } },
  },
  {
    slug: "schemes", group: "support",
    en: { title: "Schemes", eyebrow: "Public opportunities", intro: "Use the Scheme Finder to explore business support. Confirm eligibility, deadlines and application steps with the department that runs each scheme.", sections: [
      { heading: "Understand the fit", body: "Each published scheme should explain its purpose, who it is for, and where to confirm current conditions." },
      { heading: "Check official sources", body: "Rules, deadlines, and availability can change. Always confirm details with the responsible scheme provider." },
      { heading: "Prepare your next step", body: "Use the information to decide what to investigate, what documents to gather, and whom to contact." },
    ], note: "Listing a scheme does not mean you are eligible or that support is guaranteed.", next: { label: "Explore funding opportunities", path: "/pages/funding-opportunities" } },
    ta: { title: "திட்டங்கள்", eyebrow: "பொது வாய்ப்புகள்", intro: "உங்கள் தொழிலுக்கு உதவும் திட்டங்களைத் தேடுங்கள். தகுதி, கடைசி நாள் மற்றும் விண்ணப்பிக்கும் முறையைச் சம்பந்தப்பட்ட துறையிடம் உறுதிப்படுத்துங்கள்.", sections: [
      { heading: "பொருத்தத்தைப் புரிந்துகொள்ளுங்கள்", body: "வெளியிடப்படும் ஒவ்வொரு திட்டமும் அதன் நோக்கம், யாருக்கானது, தற்போதைய விதிகளை எங்கே உறுதிப்படுத்துவது என்பதைக் கூற வேண்டும்." },
      { heading: "அதிகாரப்பூர்வ ஆதாரங்களைப் பாருங்கள்", body: "விதிகள், கடைசி தேதிகள், கிடைக்கும் நிலை மாறலாம். பொறுப்பான திட்ட வழங்குநரிடம் விவரங்களை உறுதிப்படுத்துங்கள்." },
      { heading: "அடுத்த படிக்குத் தயாராகுங்கள்", body: "எதை ஆராய வேண்டும், எந்த ஆவணங்களைச் சேகரிக்க வேண்டும், யாரைத் தொடர்புகொள்ள வேண்டும் என்பதைக் தீர்மானிக்க தகவலைப் பயன்படுத்துங்கள்." },
    ], note: "ஒரு திட்டம் பட்டியலிடப்படுவது உங்களுக்குத் தகுதி உண்டு அல்லது ஆதரவு உறுதி என்று பொருளல்ல.", next: { label: "நிதி வாய்ப்புகளை ஆராயுங்கள்", path: "/pages/funding-opportunities" } },
  },
  {
    slug: "funding-opportunities", group: "support",
    en: { title: "Funding opportunities", eyebrow: "Explore what may be possible", intro: "Funding information can help you understand available routes and prepare stronger questions for providers.", sections: [
      { heading: "Discover", body: "Published opportunities may include grants, loans, or other support relevant to different stages of a venture." },
      { heading: "Compare conditions", body: "Look at purpose, eligibility, deadlines, documents, and obligations before deciding to apply." },
      { heading: "Plan responsibly", body: "A business plan can help clarify the amount you need, how it may be used, and what the next steps are." },
    ], note: "No funding is offered or guaranteed by this page. Confirm all terms with the official provider.", next: { label: "Return to resources", path: "/pages/resources" } },
    ta: { title: "நிதி வாய்ப்புகள்", eyebrow: "சாத்தியங்களை ஆராயுங்கள்", intro: "கிடைக்கும் வழிகளைப் புரிந்துகொள்ளவும் வழங்குநர்களிடம் தெளிவான கேள்விகளை கேட்கவும் நிதித் தகவல்கள் உதவலாம்.", sections: [
      { heading: "கண்டறியுங்கள்", body: "வெளியிடப்படும் வாய்ப்புகளில் மானியம், கடன் அல்லது தொழிலின் வெவ்வேறு கட்டங்களுக்கு ஏற்ற பிற ஆதரவு இடம்பெறலாம்." },
      { heading: "நிபந்தனைகளை ஒப்பிடுங்கள்", body: "விண்ணப்பிப்பதற்கு முன் நோக்கம், தகுதி, காலக்கெடு, ஆவணங்கள், பொறுப்புகள் ஆகியவற்றைப் பாருங்கள்." },
      { heading: "பொறுப்புடன் திட்டமிடுங்கள்", body: "தேவையான தொகை, அதன் பயன்பாடு, அடுத்த படிகள் ஆகியவற்றைத் தெளிவுபடுத்த தொழில் திட்டம் உதவும்." },
    ], note: "இந்தப் பக்கம் நிதியை வழங்கவோ உறுதி செய்யவோ இல்லை. அனைத்து நிபந்தனைகளையும் அதிகாரப்பூர்வ வழங்குநரிடம் உறுதிப்படுத்துங்கள்.", next: { label: "வளங்களுக்குத் திரும்புங்கள்", path: "/pages/resources" } },
  },
  {
    slug: "contact", group: "connect",
    en: { title: "Contact and support", eyebrow: "Get in touch", intro: "For help with training or an application, include the program name and explain which step you need help with. Never share a password or one-time code.", sections: [
      { heading: "Program information", body: "For eligibility, training, and application questions, first check the latest published pages and frequently asked questions." },
      { heading: "Your application", body: "If you already have an account, sign in to view your application and any messages about your next step." },
      { heading: "Contact details", body: "The program team will publish verified phone, email, or enquiry channels here. No unverified contact details are listed." },
    ], note: "A public enquiry channel is not open on this page yet.", next: { label: "Read the FAQs", path: "/content/faq" } },
    ta: { title: "தொடர்பும் ஆதரவும்", eyebrow: "தொடர்பு கொள்ளுங்கள்", intro: "பயிற்சி அல்லது விண்ணப்பம் குறித்த உதவிக்கு, திட்டத்தின் பெயரையும் எந்தப் படியில் உதவி தேவை என்பதையும் குறிப்பிடுங்கள். கடவுச்சொல் அல்லது ஒருமுறை பயன்படுத்தும் குறியீட்டைப் பகிர வேண்டாம்.", sections: [
      { heading: "திட்டத் தகவல்கள்", body: "தகுதி, பயிற்சி, விண்ணப்பம் குறித்த கேள்விகளுக்கு முதலில் சமீபத்திய வெளியிடப்பட்ட பக்கங்களையும் அடிக்கடி கேட்கப்படும் கேள்விகளையும் பாருங்கள்." },
      { heading: "உங்கள் விண்ணப்பம்", body: "ஏற்கனவே கணக்கு இருந்தால் உள்நுழைந்து விண்ணப்பத்தையும் அடுத்த படி குறித்த செய்திகளையும் பாருங்கள்." },
      { heading: "தொடர்பு விவரங்கள்", body: "சரிபார்க்கப்பட்ட தொலைபேசி, மின்னஞ்சல் அல்லது விசாரணை வழிகளைத் திட்டக் குழு இங்கே வெளியிடும். உறுதிப்படுத்தப்படாத விவரங்கள் பட்டியலிடப்படவில்லை." },
    ], note: "இந்தப் பக்கத்தில் பொது விசாரணை வழி இன்னும் திறக்கப்படவில்லை.", next: { label: "கேள்வி பதில்களைப் படியுங்கள்", path: "/content/faq" } },
  },
  {
    slug: "apply", group: "connect",
    en: { title: "How to apply", eyebrow: "Take the next step", intro: "Review the 22 SJEH application questions below. When an intake is open, sign in to complete and submit your application.", sections: [
      { heading: "Gather personal and business details", body: "Prepare your education and occupation details, contact numbers, business address, year established and list of products or services." },
      { heading: "Check your figures", body: "Have separate figures for total investment, annual revenue and annual costs. Note your business stage, experience, skills training and any government financial assistance." },
      { heading: "Review and submit", body: "Choose the open intake in your account. Save a draft if needed, review your answers and acknowledgements, then submit and track your status." },
    ], note: "This preview does not collect answers or confirm that applications are open. Enter personal information only in your signed-in application.", next: { label: "Open your account", path: "/account" } },
    ta: { title: "விண்ணப்பிப்பது எப்படி", eyebrow: "அடுத்த படி", intro: "சமூகநீதி தொழில்முனைவோர் மையத்தின் 22 விண்ணப்பக் கேள்விகளையும் கீழே பார்க்கலாம். சேர்க்கை தொடங்கியதும் உள்நுழைந்து விண்ணப்பத்தைப் பூர்த்தி செய்து சமர்ப்பியுங்கள்.", sections: [
      { heading: "தனிப்பட்ட மற்றும் தொழில் விவரங்கள்", body: "கல்வி, பணி, தொடர்பு எண்கள், நிறுவன முகவரி, தொடங்கிய ஆண்டு, தயாரிப்புகள் அல்லது சேவைகளின் பட்டியல் ஆகியவற்றைத் தயாரியுங்கள்." },
      { heading: "நிதி விவரங்களைச் சரிபாருங்கள்", body: "மொத்த முதலீடு, ஆண்டு வருவாய், ஆண்டுச் செலவு ஆகியவற்றைத் தனித்தனியாகக் கணக்கிடுங்கள். தொழிலின் நிலை, அனுபவம், திறன் பயிற்சி மற்றும் பெற்ற அரசு நிதியுதவியைக் குறித்துக்கொள்ளுங்கள்." },
      { heading: "சரிபார்த்துச் சமர்ப்பியுங்கள்", body: "உங்கள் கணக்கில் திறந்திருக்கும் சேர்க்கையைத் தேர்வு செய்யுங்கள். தேவைப்பட்டால் வரைவாகச் சேமியுங்கள். பதில்களையும் ஒப்புதல்களையும் சரிபார்த்துச் சமர்ப்பித்து நிலையைப் பாருங்கள்." },
    ], note: "இந்த முன்னோட்டம் பதில்களைச் சேகரிப்பதில்லை. சேர்க்கை தொடங்கியதாகவும் பொருளல்ல. உள்நுழைந்த பிறகே விண்ணப்பத்தில் தனிப்பட்ட விவரங்களை உள்ளிடுங்கள்.", next: { label: "உங்கள் கணக்கைத் திறக்கவும்", path: "/account" } },
  },
] as const;

export const starterPage = (locale: Locale, slug: string): StarterPage | undefined =>
  starterPages.find((page) => page.slug === slug)?.[locale];

export const starterPageList = (locale: Locale) =>
  starterPages.map((page) => ({ slug: page.slug, title: page[locale].title, group: page.group }));

export const publicNavLabels = {
  en: { program: "The program", support: "Explore", updates: "Updates", home: "Home", contact: "Contact", apply: "Apply", account: "Account", all: "All pages", news: "News", events: "Events", faq: "FAQ", stories: "Stories" },
  ta: { program: "திட்டம்", support: "ஆராயுங்கள்", updates: "புதியவை", home: "முகப்பு", contact: "தொடர்பு", apply: "விண்ணப்பம்", account: "கணக்கு", all: "அனைத்து பக்கங்களும்", news: "செய்திகள்", events: "நிகழ்வுகள்", faq: "கேள்வி பதில்கள்", stories: "கதைகள்" },
} as const;
