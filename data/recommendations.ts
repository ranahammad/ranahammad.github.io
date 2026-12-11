/**
 * LinkedIn recommendations, imported from the LinkedIn data export (Recommendations_Received.csv).
 * Only recommendations marked VISIBLE on LinkedIn are included; the text is kept as written.
 *
 * - `designation` and `company` are the recommender's title and company as LinkedIn lists them
 *   at export time, not necessarily where you worked together.
 * - `relationship` is filled only where the recommendation itself says where you worked together.
 * - `categories` are editorial tags used for filtering; adjust them freely.
 * - `linkedinUrl` is the recommender's profile URL, if you want to add one; the export doesn't include it.
 *
 * To refresh: export again from LinkedIn and regenerate this file.
 */

export type RecommendationCategory = "leadership" | "technical" | "mentorship" | "collaboration";

export type Recommendation = {
  id: string;
  name: string;
  designation: string;
  company: string;
  relationship: string;
  /** ISO date the recommendation was written (YYYY-MM-DD). */
  date: string;
  text: string;
  linkedinUrl: string;
  categories: RecommendationCategory[];
  featured: boolean;
};

export const recommendationCategories: { id: RecommendationCategory; label: string }[] = [
  { id: "leadership", label: "Leadership" },
  { id: "technical", label: "Technical expertise" },
  { id: "mentorship", label: "Mentorship" },
  { id: "collaboration", label: "Collaboration" },
];

export const recommendations: Recommendation[] = [
  {
    "id": "maail-rasheed-2026",
    "name": "Maail Rasheed",
    "designation": "Head of Core Engineering",
    "company": "Mindvalley",
    "relationship": "Worked together at Mindvalley",
    "date": "2026-12-11",
    "text": "I've been working with Rana indirectly for a few years and recently directly and he's been one of the best EM's I've worked. He's empathetic to all his direct reports and make sure they are taken care of. He also has adapted quite effectively in the age or AI coming up with his own AI Orchestration framework for his team and himself. And everytime we catch up on our 1 on 1's he always comes up with new ideas to improve the team and the overarching team as a whole. Would really recommend Rana for any future roles he's looking into.",
    "linkedinUrl": "",
    "categories": [
      "leadership",
      "technical"
    ],
    "featured": true
  },
  {
    "id": "joydeep-chatterjee-2026",
    "name": "Joydeep Chatterjee",
    "designation": "TA - Principal/ Lead",
    "company": "INSCALE Global",
    "relationship": "Worked together at Inscale",
    "date": "2026-12-10",
    "text": "I had the pleasure of working with Rana Hammad at Inscale. During our time working together, I found him to be a committed, professional and collaborative colleague. Rana consistently demonstrated a positive attitude, a strong sense of responsibility and a willingness to support the team. He is approachable, dependable and a great team player. It was a pleasure working with him, and I wish him continued success in his professional journey. I would gladly recommend him to my professional network.",
    "linkedinUrl": "",
    "categories": [
      "collaboration"
    ],
    "featured": true
  },
  {
    "id": "irfan-suleman-chohdry-2026",
    "name": "Irfan Suleman Chohdry",
    "designation": "Head of Product Engineering",
    "company": "Mindvalley",
    "relationship": "Worked together at Mindvalley",
    "date": "2026-12-09",
    "text": "I worked with Rana at Mindvalley, where he was the Engineering Manager for the AI and Innovation team, and later when he moved to Envisioning to lead one of its new products. Rana was comfortable working where things weren't fully defined yet. He would take an early idea, shape it with product and design, and get his team building quickly, while keeping an eye on what was actually going to hold up in production. He cares about the people on his team and was easy to work with across teams. He asks good questions and doesn't shy away from a hard conversation when one is needed. I'd recommend Rana to any team looking for an engineering leader who can take a new product from idea to something real.",
    "linkedinUrl": "",
    "categories": [
      "leadership",
      "collaboration"
    ],
    "featured": true
  },
  {
    "id": "tony-reyes-2016",
    "name": "Tony Reyes",
    "designation": "Senior Quality Assurance Engineer",
    "company": "iMatch Technical Services",
    "relationship": "Worked together on SEB Pension",
    "date": "2016-09-29",
    "text": "I worked with Mr. Rana for almost 2 years, he is one of the intelligent and responsible people i know in SEB. He always do his job properly and with high quality. He is a very hard working guy., A very patient and professional guy especially when dealing issues and problems within our team. Keep it up Mr. Rana! You are the best! :)",
    "linkedinUrl": "",
    "categories": [
      "technical",
      "collaboration"
    ],
    "featured": true
  },
  {
    "id": "asad-mohy-ud-din-2012",
    "name": "Asad Mohy-ud-din",
    "designation": "Full Stack Development Consultant & Architect",
    "company": "Applied Automation Agency Corporation Pvt. Ltd.",
    "relationship": "",
    "date": "2012-11-30",
    "text": "Hammad is one of talented resource and his good attitude make it easy for him to be a good team player of any new team. He is committed to his work and manage his time accordingly to achieve the given task completion.",
    "linkedinUrl": "",
    "categories": [
      "collaboration"
    ],
    "featured": false
  },
  {
    "id": "nasar-ullah-khan-2012",
    "name": "Nasar Ullah Khan",
    "designation": "Founder Happy Duck Games | Experienced CG Artist",
    "company": "Happy Duck Games",
    "relationship": "",
    "date": "2012-05-31",
    "text": "I have known and worked with Sir Rana Hammad for last 2 years. The guy is simply very intelligent, have great skills, honest, hard worker and committed, always up to date in his field, very cooperative in team. One of the most knowledgeable person i have met in his area. It would be a pleasure to work with Mr. Rana Hammad again.., God Bless you Sir!",
    "linkedinUrl": "",
    "categories": [
      "technical",
      "collaboration"
    ],
    "featured": false
  },
  {
    "id": "usman-yousaf-2012",
    "name": "Usman Yousaf",
    "designation": "CEO & Co-Founder",
    "company": "C-VisionGlobal",
    "relationship": "",
    "date": "2012-04-27",
    "text": "Rana Hammad is a professinal leader with deep knowlegde and under standing of IOS development.He guides me as true senior to enhance my programming skills, I really enjoyed working with Rana Hammad",
    "linkedinUrl": "",
    "categories": [
      "mentorship",
      "technical"
    ],
    "featured": false
  },
  {
    "id": "faraz-ahmed-2012",
    "name": "Faraz Ahmed",
    "designation": "Co-Founder | Chief AI Officer",
    "company": "UserWise",
    "relationship": "",
    "date": "2012-04-24",
    "text": "Hammad is a huge asset for any engineering team with his strong analytical skills and the ability to master complex tools and technologies. A great team player with a can-do attitude towards all tasks assigned to him. If you ever have the chance to work with him, do so!",
    "linkedinUrl": "",
    "categories": [
      "technical",
      "collaboration"
    ],
    "featured": false
  },
  {
    "id": "jareer-hushaam-2011",
    "name": "Jareer Hushaam",
    "designation": "Co-Founder",
    "company": "Stanify",
    "relationship": "",
    "date": "2011-06-14",
    "text": "I have rarely met such a technology enthusiast with extra ordinary commitment to his work. Hammad is an excellent team player with highly accommodating personality, who will even go out of his way to help a team member in distress. He is smart, witty and an exceptional problem solver. It was truly a pleasure working with him.",
    "linkedinUrl": "",
    "categories": [
      "collaboration",
      "technical"
    ],
    "featured": false
  },
  {
    "id": "ahmad-iftikhar-2010",
    "name": "Ahmad Iftikhar",
    "designation": "Founder",
    "company": "Digital Bugs",
    "relationship": "",
    "date": "2010-12-23",
    "text": "if someone is talking about games & asking me to refer a perfect engineer then i would love to recommend Hammad, as he is one the best guys i have ever met. the way he tackles the code is amazing just like we artists play with the design while enjoying it. He is one of those guys who are always passionate to hold the Multi Task things which normally people try to avoid.i strongly believe that where ever he moves he is & he will be one of the priceless asset for a company. i wish him best of luck for the future growth.",
    "linkedinUrl": "",
    "categories": [
      "technical"
    ],
    "featured": false
  },
  {
    "id": "amer-sohail-2010",
    "name": "Amer Sohail",
    "designation": "Senior Solutions Architect | Presale Technical | Data Analyst",
    "company": "Qmatic ME",
    "relationship": "",
    "date": "2010-03-23",
    "text": "I have worked with Rana Hammad for about more than one year and I have found him a great team player. He never hesitates to solve and guide the other team members. He has great technical skills and tries to do work to his best. I am proud in recommending such a nice resource.",
    "linkedinUrl": "",
    "categories": [
      "collaboration",
      "mentorship",
      "technical"
    ],
    "featured": false
  },
  {
    "id": "zia-imran-2010",
    "name": "Zia Imran",
    "designation": "Executive Vice President",
    "company": "Centre for Economic Research in Pakistan (CERP)",
    "relationship": "",
    "date": "2010-03-20",
    "text": "Hammad is analytical, good problem solver and can break down a problem into manageable components. Hammad also possesses good programming skills and is a great team player, always there to help out his team members even when he is swamped with work himself.",
    "linkedinUrl": "",
    "categories": [
      "technical",
      "collaboration"
    ],
    "featured": false
  },
  {
    "id": "rahat-ali-khan-2010",
    "name": "Rahat Ali Khan",
    "designation": "Solutions Architect",
    "company": "Contour Software",
    "relationship": "",
    "date": "2010-03-17",
    "text": "I have found Rana Hammad to be a very articulate person with good sense of responsibilty and professionalism. I wish him success.",
    "linkedinUrl": "",
    "categories": [
      "collaboration"
    ],
    "featured": false
  },
  {
    "id": "khaled-re-f-2010",
    "name": "Khaled Reöf",
    "designation": "Project Manager",
    "company": "Perceptive Inc.",
    "relationship": "",
    "date": "2010-03-17",
    "text": "He has incredible creative energies and a refreshing idealism tempered enough to accomplish what needs to be done, mixed with sound technical and professional knowledge, attitude and skills. understanding of the technology and his eye for detail makes him an excellent asset for any company. he is consistent, dedicated and passionate,enthusiastic, cheerful, and a pleasure to work with. I highly recommend him and wish him \"best of luck\".His friendly nature and his eagerness to help others just compliments his technical skills.",
    "linkedinUrl": "",
    "categories": [
      "technical",
      "collaboration"
    ],
    "featured": false
  },
  {
    "id": "asim-rasool-2010",
    "name": "Asim Rasool",
    "designation": "Sr. Mobile/Web/UI/UX and CG Designer",
    "company": "Boolean Bites (Pvt.) Ltd.",
    "relationship": "",
    "date": "2010-03-17",
    "text": "I recommend Mr. Rana as a senior software engineer who fulfills his deadlines. He is really brilliant in idea generations and has God gifted abilities to implement those ideas.......I wish him all the best for whole his life. Allah blesses you and your family.",
    "linkedinUrl": "",
    "categories": [
      "technical"
    ],
    "featured": false
  },
  {
    "id": "rao-naeem-2010",
    "name": "Rao Naeem",
    "designation": "Self Employed",
    "company": "Remote Work & Working at Home Jobs",
    "relationship": "",
    "date": "2010-03-01",
    "text": "Hammad was my team-mate cum Team lead, he has almost every kind of solution skills, a good team player, always ready to help, i wish him very best of luck for his career.",
    "linkedinUrl": "",
    "categories": [
      "leadership",
      "collaboration"
    ],
    "featured": false
  },
  {
    "id": "waqar-ahmad-2008",
    "name": "Waqar Ahmad",
    "designation": "Assistant Professor of Practice",
    "company": "Lahore University of Management Sciences",
    "relationship": "Worked together at Tricastmedia",
    "date": "2008-05-06",
    "text": "I have worked with Rana Hammad for almost one year and have been greatly impressed by skills. His assignments at Tricastmedia involved extensive R&D and required divesity of knowledge. He has successfully accomplished all of his tasks. This all has happened because of his always-ready-to-learn mindset. Quality of his work is excellent and this quality aspect is not affected even under pressure. As team member he is very cooperative and always ready to share his knowledge with others. He also plays an active and enthusiastic role in sports activities. Hammad is professionally a sound resource. I have found him hardworking, cooperative, responsible and committed person. He is considered an asset of the company by senior management at Tricastmedia.",
    "linkedinUrl": "",
    "categories": [
      "technical",
      "collaboration",
      "mentorship"
    ],
    "featured": true
  },
  {
    "id": "usman-qutab-2008",
    "name": "Usman Qutab",
    "designation": "Software Development Engineer 2",
    "company": "Microsoft",
    "relationship": "",
    "date": "2008-04-23",
    "text": "Hammad has been a great resource to have in the team. He is sharp and an avid learner. He was put on to work on the toughest module, which involved considerable amount of research as well, of the project and he did a wonderfully great job to meet the expectations. I would strongly recommend him to anyone looking for a dedicated and a team man, not to mention his great development skills.",
    "linkedinUrl": "",
    "categories": [
      "technical"
    ],
    "featured": false
  },
  {
    "id": "muhamad-shahzad-amin-2008",
    "name": "Muhamad Shahzad Amin",
    "designation": "Senior Manager - Digital & eCommerce Delivery",
    "company": "Abbott",
    "relationship": "",
    "date": "2008-03-16",
    "text": "Hammad is a perfect exmple of team player. He is always willing to help his fellows and always willing to to do something challenging and new for him. He always come up with new solutions. I learn alot from him in my student life and ofcourse in my professional life as well. I would always like to have person like hammad as my colleague or as my lead.",
    "linkedinUrl": "",
    "categories": [
      "mentorship",
      "collaboration"
    ],
    "featured": false
  },
  {
    "id": "muhammad-mohsin-pervaiz-2008",
    "name": "Muhammad Mohsin Pervaiz",
    "designation": "Senior Product Designer",
    "company": "Emirates NBD",
    "relationship": "",
    "date": "2008-03-12",
    "text": "Rana Hammad Hussain, is very loyal with a brilliant mind to serve company with his excellent Knowledge.",
    "linkedinUrl": "",
    "categories": [
      "technical"
    ],
    "featured": false
  },
  {
    "id": "hassaan-janjua-2008",
    "name": "Hassaan Janjua",
    "designation": "Senior Staff Engineer",
    "company": "Qualcomm",
    "relationship": "",
    "date": "2008-03-04",
    "text": "Hammad is very dedicated towards his work, I have enjoyed working with him and will never forget that time. I wish I could get an other chance to work with him.",
    "linkedinUrl": "",
    "categories": [
      "collaboration"
    ],
    "featured": false
  },
  {
    "id": "rana-omer-hussain-2008",
    "name": "Rana Omer Hussain",
    "designation": "Information Technology Portfolio Manager",
    "company": "Bahrain Islamic Bank - BisB",
    "relationship": "",
    "date": "2008-02-19",
    "text": "He was a great senior and really helped me a lot. thanks Brother.",
    "linkedinUrl": "",
    "categories": [
      "mentorship"
    ],
    "featured": false
  },
  {
    "id": "syed-waqqas-qadir-shah-2007",
    "name": "Syed Waqqas Qadir Shah",
    "designation": "Implementation Consultant",
    "company": "COMIT CONSULTING LTD",
    "relationship": "",
    "date": "2007-12-04",
    "text": "Rana Hammad has been a wonderful colleague. Always willing to help and always full of ideas that help :) He is a detail and resuts oriented worker and never gives up on anything that challenges him. I personally would like him to be in all the teams that I manage. And I wish him all the luck for his bright future. Waqqas Qadir Shah",
    "linkedinUrl": "",
    "categories": [
      "collaboration",
      "technical"
    ],
    "featured": false
  },
  {
    "id": "saad-us-salam-2007",
    "name": "Saad us Salam",
    "designation": "Group Development Manager",
    "company": "U.S. Bank",
    "relationship": "Worked together at Techlogix",
    "date": "2007-12-03",
    "text": "Hammad worked with me at Techlogix on a technically very demanding industrial automation project. His devotion to the project was exceptional. Hammad is a hardworking and intelligent person with an amazing amicable personality.",
    "linkedinUrl": "",
    "categories": [
      "technical"
    ],
    "featured": false
  },
  {
    "id": "shuaib-ali-2007",
    "name": "Shuaib Ali",
    "designation": "Business Development Manager",
    "company": "Ideas By Gul Ahmed",
    "relationship": "Worked together at Intagleo Systems",
    "date": "2007-07-03",
    "text": "I've worked with him at Intagleo Systems back in 2006. He have been under the toughest possible situations during his job here. He was my senior but it was his friendly attitude that made me feel him as somebody of my own age. All in all, I have found him to be responsibe , technically solid and good at managing people. Wish you all the best for your future!",
    "linkedinUrl": "",
    "categories": [
      "leadership",
      "mentorship"
    ],
    "featured": false
  },
  {
    "id": "sami-uz-zaman-2006",
    "name": "Sami uz Zaman",
    "designation": "Technical Team Lead",
    "company": "Transfocus Solutions",
    "relationship": "Worked together at Intagleo Systems",
    "date": "2006-10-17",
    "text": "Hammad and I were together at Intagleo for about one and a half year. Hammad's career started at Intagleo solutions and crossed various milestones during a short period. He is a dedicated, responsible, committed and a caring person. He possesses good problem solving and analytical skills, and his mathematical skills are brilliant. Every time I shared a challenging problem with him, I found a beautiful and elegant solution. He is a dynamic personality and he is simply the best collegue I have ever worked with. Hammad is a true asset for any company.",
    "linkedinUrl": "",
    "categories": [
      "technical",
      "collaboration"
    ],
    "featured": true
  },
];

/** Featured recommendations, newest first. */
export const featuredRecommendations = recommendations.filter((r) => r.featured);

/** "Dec 2026" from an ISO date. */
export function formatRecommendationDate(date: string): string {
  const [y, m] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
}
