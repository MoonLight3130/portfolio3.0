import { portfolioConfig } from '../data/portfolioData';

const LINKEDIN = portfolioConfig.urls.linkedin;
const GITHUB = portfolioConfig.urls.github;
const EMAIL = portfolioConfig.contact.email;
const RESUME = portfolioConfig.contact.resumeUrl;
const PROMPTLOGIX_URL = portfolioConfig.urls.promptlogix;

function projectLinks(p: (typeof portfolioConfig.projects)[number]): string {
  const links: string[] = [];
  if (p.githubUrl) links.push(`GitHub: ${p.githubUrl}`);
  if (p.liveUrl) links.push(`Live: ${p.liveUrl}`);
  return links.length ? ` ${links.join(' | ')}` : '';
}

export function getBuddyReply(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();
  if (!q) {
    return "Ask me anything about Haran's projects, skills, experience, PromptLogix, or how to contact him!";
  }

  // Greeting
  if (/^(hi|hello|hey|hola|namaste|yo)\b/.test(q)) {
    return "Hi! I'm Haran AI, Haran Santhosh's portfolio assistant. Ask me about his projects, skills, experience, education, PromptLogix, or how to reach him.";
  }

  // Thanks
  if (/\b(thanks|thank you|thx|ty)\b/.test(q)) {
    return "You're welcome! Feel free to ask about Haran's work or reach out via email or LinkedIn.";
  }

  // Assistant identity
  if (/\b(are you|is this)\b.*\b(haran|ai|bot|assistant)\b|\bharan ai\b/.test(q)) {
    return "I'm Haran AI — Haran Santhosh's portfolio assistant, not Haran himself. Ask me about his projects, skills, experience, education, PromptLogix, or how to contact him.";
  }

  // PromptLogix
  if (/promptlogix|prompt logix|prompt-logix/.test(q)) {
    const pl = portfolioConfig.promptLogix;
    if (/service|offer|do\b|provide|what.*company/.test(q)) {
      return `PromptLogix (${pl.website}) is Haran's company offering: ${pl.services.join(', ')}. Haran is the Founder & CEO. Visit ${PROMPTLOGIX_URL} for details.`;
    }
    if (/founder|ceo|who (started|founded|owns|runs)/.test(q)) {
      return `PromptLogix was founded by Haran Santhosh, who serves as its Founder & CEO. Website: ${PROMPTLOGIX_URL}`;
    }
    if (/tech|stack|built with|technology/.test(q)) {
      return `The PromptLogix platform is built with: ${pl.technologies.join(', ')}.`;
    }
    return `PromptLogix (${pl.website}) is an AI and full-stack software solutions company founded by Haran Santhosh (Founder & CEO). It offers ${pl.services.join(', ')}. As CEO, Haran leads project planning, technical decisions, client communication, and delivery.`;
  }

  // Availability / hiring (checked before generic "projects" catch-all)
  if (/\b(available|availability|hire|hiring|open to work|internship|work with|freelance project|take on|looking for)\b/.test(q)) {
    return `Haran works as a Freelance Full Stack Developer (since 2025) and is the Founder & CEO of PromptLogix, so he takes on freelance and client projects. The best way to reach him is email at ${EMAIL} or LinkedIn (${LINKEDIN}) — you can also use the contact form on this site.`;
  }

  // Why hire
  if (/\b(why|should i|worth|strength|strong|good at|best at)\b/.test(q)) {
    return `Haran is a full-stack developer who ships real products end to end — he built and deployed the PromptLogix platform, the Anzari Furniture e-commerce site, and the FIFA Prediction app, and manages freelance client projects from requirements to deployment. He's also a hands-on founder who leads a small team at PromptLogix. Check his projects and GitHub (${GITHUB}) for proof of work.`;
  }

  // Specific projects
  for (const project of portfolioConfig.projects) {
    const titleLower = project.title.toLowerCase();
    const idLower = project.id.toLowerCase().replace(/-/g, ' ');
    const aliases: Record<string, string[]> = {
      'anzari-furniture': ['anzari', 'ansari', 'furniture'],
      'fifa-prediction': ['fifa'],
      'promptlogix': ['promptlogix', 'prompt logix']
    };
    const aliasHit = (aliases[project.id] || []).some(a => q.includes(a));
    if (q.includes(titleLower) || q.includes(idLower) || aliasHit) {
      return `${project.title}: ${project.summary}${projectLinks(project)}`;
    }
  }

  // All projects
  if (/\b(project|projects|work|built|portfolio|apps?)\b/.test(q)) {
    const names = portfolioConfig.projects
      .map((p) => `${p.title} (${p.liveUrl || p.githubUrl || 'details on request'})`)
      .join('; ');
    return `Haran's portfolio projects: ${names}. Ask me about any of them for details!`;
  }

  // Skills
  if (/\b(skill|skills|tech|technology|technologies|stack|language|languages|framework|tool|tools|backend|frontend|database|databases|programming|docker|aws|react|node|python|javascript|mongodb|postgres|supabase)\b/.test(q)) {
    const top = portfolioConfig.skillGroups
      .map((g) => `${g.category}: ${g.skills.map((s) => s.name).join(', ')}`)
      .join(' | ');
    return `Haran's technical skills — ${top}.`;
  }

  // Experience / Freelance / Leadership
  if (/\b(intern|internship|experience|freelance|work history|company|companies|role|job|career|ceo|founder|leadership)\b/.test(q)) {
    const list = portfolioConfig.experience
      .map((e) => `${e.role} — ${e.company} (${e.dates})`)
      .join('; ');
    return `Haran's experience: ${list}. He is also Founder & CEO of PromptLogix (${PROMPTLOGIX_URL}).`;
  }

  // Education
  if (/\b(education|college|university|ktu|mes|chathannoor|kerala|degree|b\.?tech|studying|student|graduat)\b/.test(q)) {
    const { degree, institution, university, period } = portfolioConfig.education;
    return `Haran is pursuing his ${degree} at ${institution} (${period}), affiliated with ${university}.`;
  }

  // Certifications
  if (/\b(cert|certs|certificate|certificates|certification|certifications|forage|coursera|google cloud|microsoft|bigquery|copilot)\b/.test(q)) {
    const list = portfolioConfig.certificates
      .map((c) => `${c.title} (${c.issuer}, ${c.date})`)
      .join('; ');
    return `Haran's certifications: ${list}.`;
  }

  // Contact / socials
  if (/\b(contact|email|mail|reach|linkedin|github|social|instagram|website|resume|cv|pdf)\b/.test(q)) {
    return `You can reach Haran at ${EMAIL}, on LinkedIn (${LINKEDIN}), or GitHub (${GITHUB}). His resume is at ${RESUME}, and PromptLogix is at ${PROMPTLOGIX_URL}.`;
  }

  // Location
  if (/\b(location|where|based|city|india|kerala|trivandrum)\b/.test(q)) {
    return `Haran is based in ${portfolioConfig.personal.location}.`;
  }

  // Identity: who is Haran (checked late so topic-specific questions win)
  if (/\b(who is|who's|introduce)\b.*\bharan\b|\bharan santhosh\b|\btell me about (him|haran)\b/.test(q)) {
    return "Haran Santhosh is a Full-Stack Developer and Founder & CEO of PromptLogix. He's a B.Tech Computer Science & Engineering student at MES Institute of Technology and Management, Chathannoor, Kerala (KTU, 2023-2027), skilled in React.js, Node.js, Python, and cloud technologies. He also works as a Freelance Full Stack Developer since 2025.";
  }

  return `I don't have verified information about that on Haran's portfolio. You can email him at ${EMAIL} or connect on LinkedIn (${LINKEDIN}).`;
}
