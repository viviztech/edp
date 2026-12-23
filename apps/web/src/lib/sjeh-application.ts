import type { components } from "./api-contracts";

type Field = components["schemas"]["DefinitionFieldInput"];
function field(section: string, key: string, label_en: string, label_ta: string, field_type: Field["field_type"] = "text"): Field {
  // The notification does not designate mandatory answers. Staff review these before publication.
  return { section, key: "sjeh_" + key, label_en, label_ta, field_type, required: false };
}

// Keep the notification's numbering while storing sub-answers separately.
export const sjehQuestions = [
  [field("personal", "name", "Name", "பெயர்")],
  [field("personal", "age", "Age in years", "வயது", "number")],
  [field("personal", "gender", "Gender", "பாலினம்")],
  [field("personal", "education", "Education", "கல்வித் தகுதி")],
  [field("personal", "primary_occupation", "Primary occupation", "முதன்மைத் தொழில்")],
  [field("personal", "secondary_occupation", "Secondary occupation", "துணைத் தொழில்")],
  [field("personal", "caste", "Caste name", "சாதிப் பெயர்")],
  [field("business", "business_name", "Business name", "நிறுவனத்தின் பெயர்")],
  [field("business", "year", "Year established", "தொழில் தொடங்கிய ஆண்டு", "number")],
  [field("business", "personal_phone", "Personal phone number", "தனிப்பட்ட தொலைபேசி எண்"),
   field("business", "business_phone", "Business phone number", "நிறுவனத் தொலைபேசி எண்")],
  [field("business", "email", "Email address", "மின்னஞ்சல் முகவரி")],
  [field("business", "address", "Business address", "நிறுவன முகவரி", "textarea")],
  [field("business", "nature", "Type of business", "தொழிலின் வகை"),
   field("business", "offerings", "List your products, services or both for a hybrid business", "உங்கள் தயாரிப்புகள், சேவைகள் அல்லது இரண்டையும் பட்டியலிடுங்கள்", "textarea")],
  [field("finances", "investment", "Total business investment (₹)", "மொத்தத் தொழில் முதலீடு (₹)", "number")],
  [field("finances", "revenue", "Annual business revenue (₹)", "ஆண்டு மொத்த வருவாய் (₹)", "number")],
  [field("finances", "cost", "Annual business costs (₹)", "ஆண்டு மொத்தச் செலவு (₹)", "number")],
  [field("experience", "stage", "Current stage of the business", "தொழிலின் தற்போதைய நிலை")],
  [field("experience", "motivation", "Why did you choose business as a career?", "தொழில்முனைவை ஏன் தேர்ந்தெடுத்தீர்கள்?", "textarea")],
  [field("experience", "previous_experience", "Did you have prior experience in this business?", "இந்தத் தொழிலில் முன் அனுபவம் உள்ளதா?", "boolean")],
  [field("experience", "trained", "Have you attended skills training for this business?", "இந்தத் தொழிலுக்கான திறன் பயிற்சி பெற்றுள்ளீர்களா?", "boolean"),
   field("experience", "training_source", "If yes, where did you train?", "ஆம் எனில், எங்கு பயிற்சி பெற்றீர்கள்?"),
   field("experience", "institution", "If trained, name the institution", "பயிற்சி பெற்றிருந்தால் நிறுவனத்தின் பெயர்")],
  [field("experience", "previous_job", "Occupation before starting the business", "தொழில் தொடங்குவதற்கு முன் செய்த வேலை")],
  [field("experience", "government_aid", "Have you received government financial assistance for this business?", "இந்தத் தொழிலுக்கு அரசு நிதியுதவி பெற்றுள்ளீர்களா?", "boolean")],
];

export const sjehChoices: Record<string, readonly [string, string][]> = {
  sjeh_nature: [["Product-based", "தயாரிப்பு"], ["Service-based", "சேவை"], ["Hybrid", "இரண்டும்"]],
  sjeh_motivation: [
    ["Personal interest", "சுய விருப்பம்"], ["Family needs", "குடும்பத் தேவை"],
    ["Existing skills", "தொழில் திறன்"], ["Prior training", "பெற்ற பயிற்சி"],
    ["Familiarity with the work", "தொழில் பரிச்சயம்"], ["Someone’s suggestion", "பிறரின் பரிந்துரை"],
    ["Personal ambition", "லட்சியம்"], ["Inspired by someone", "ஒருவரின் உந்துதல்"], ["Other", "மற்றவை"],
  ],
  sjeh_training_source: [["Private course", "தனியார் பயிற்சி"], ["Government training", "அரசுப் பயிற்சி"], ["Online resources", "இணையவழி"], ["Other", "மற்றவை"]],
};
