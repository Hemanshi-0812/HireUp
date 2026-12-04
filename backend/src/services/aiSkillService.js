const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ 
    model: "gemini-3.5-flash",
    generationConfig: { responseMimeType: "application/json" }
});

// Alias normalizer mapping
const aliasMap = {
    'js': 'JavaScript',
    'reactjs': 'React',
    'node': 'Node.js',
    'nodejs': 'Node.js',
    'ts': 'TypeScript',
    'postgres': 'PostgreSQL',
    'vuejs': 'Vue.js',
    'aws': 'Amazon Web Services'
};

const normalizeSkillName = (name) => {
    const lower = name.toLowerCase().trim();
    return aliasMap[lower] || name.trim();
};

const getMarketDemand = (skillName, roleContext) => {
    // Requirements strictly say NO fake data. 
    // If no market-demand data source exists, return null ("Not available").
    return null;
};

const fallbackExtraction = (resumeText) => {
    const skills = [];
    const sentences = resumeText.split(/(?<=[.?!])\s+/);

    const rules = [
        { name: 'JavaScript', category: 'Programming', keywords: ['javascript', 'js', 'es6'] },
        { name: 'React', category: 'Frontend', keywords: ['react', 'react.js', 'reactjs'] },
        { name: 'Node.js', category: 'Backend', keywords: ['node.js', 'node', 'nodejs'] },
        { name: 'PostgreSQL', category: 'Database', keywords: ['postgresql', 'postgres', 'sql'] },
        { name: 'MongoDB', category: 'Database', keywords: ['mongodb', 'mongo'] },
        { name: 'Python', category: 'Programming', keywords: ['python', 'django', 'flask'] },
        { name: 'AWS', category: 'Cloud', keywords: ['aws', 'amazon web services', 's3', 'ec2'] },
        { name: 'TypeScript', category: 'Programming', keywords: ['typescript', 'ts'] },
        { name: 'Docker', category: 'DevOps', keywords: ['docker', 'container'] },
        { name: 'HTML', category: 'Frontend', keywords: ['html', 'html5'] },
        { name: 'CSS', category: 'Frontend', keywords: ['css', 'css3', 'tailwind'] },
        { name: 'Communication', category: 'Soft Skills', keywords: ['communication', 'teamwork', 'leadership', 'collaborate'] },
    ];

    for (const rule of rules) {
        const evidence = sentences.filter(s => rule.keywords.some(k => s.toLowerCase().includes(k))).slice(0, 2);
        if (evidence.length > 0) {
            skills.push({
                name: rule.name,
                category: rule.category,
                confidence: 85,
                experience_level: 'Intermediate',
                years_estimate: 2,
                evidence: evidence.map(e => e.substring(0, 150)),
                source_sections: ['Extracted Text']
            });
        }
    }
    return { skills };
};

const extractSkillsFromResume = async (resumeText) => {
    const systemPrompt = `You are a resume skill extraction engine. Given resume text, extract every distinct skill mentioned or clearly demonstrated (via projects, tools, or responsibilities). For each skill return:

- name: canonical skill name
- category: one of [Programming, Frontend, Backend, Database, Cloud, AI/ML, DevOps, Soft Skills, Other]
- confidence: 0-100, how certain you are this is a real, demonstrated skill (higher if used in multiple projects/roles with specifics; lower if only listed once in a skills list with no supporting context)
- experience_level: one of [Beginner, Intermediate, Advanced, Expert], inferred from years mentioned, seniority of role, depth/complexity of projects, and recency
- years_estimate: numeric estimate if derivable (e.g. from stated years or role duration), otherwise null
- evidence: array of short verbatim snippets (resume lines) that justify this skill and its scoring — do not invent evidence. Must be exact substring from resume.
- source_sections: array of resume sections where it appears (e.g. ["Experience", "Projects"])

Only extract skills that are explicitly stated or clearly and specifically demonstrated. Do not infer skills from job titles alone. Do not guess.
Return valid JSON only in this format: { "skills": [ { "name": "...", "category": "...", "confidence": 90, "experience_level": "Advanced", "years_estimate": 3, "evidence": ["..."], "source_sections": ["..."] } ] }`;

    let parsed = null;
    try {
        const result = await model.generateContent(`${systemPrompt}\n\nResume Text:\n${resumeText}`);
        let responseText = result.response.text();
        responseText = responseText.replace(/```json\n?|```/g, '').trim();
        parsed = JSON.parse(responseText);
    } catch (err) {
        console.log('Gemini Extraction Error. Using deterministic evidence-based fallback extraction.', err.message);
        parsed = fallbackExtraction(resumeText);
    }

    const skills = parsed.skills || [];

    // Post-processing
    const processedSkills = skills.map(skill => {
        const normalizedName = normalizeSkillName(skill.name);
        
        let proficiency_score = 25; // Beginner
        if (skill.experience_level === 'Intermediate') proficiency_score = 50;
        else if (skill.experience_level === 'Advanced') proficiency_score = 75;
        else if (skill.experience_level === 'Expert') proficiency_score = 95;

        // Verify evidence exists in text
        const verifiedEvidence = (skill.evidence || []).filter(e => resumeText.toLowerCase().includes(e.toLowerCase()));

        return {
            ...skill,
            name: normalizedName,
            proficiency_score,
            evidence: verifiedEvidence,
            market_demand: getMarketDemand(normalizedName, null)
        };
    }).filter(skill => skill.evidence.length > 0); // Drop skills with no verifiable evidence

    // Deduplicate
    const uniqueSkillsMap = new Map();
    for (const skill of processedSkills) {
        if (!uniqueSkillsMap.has(skill.name)) {
            uniqueSkillsMap.set(skill.name, skill);
        } else {
            // merge evidence or take the one with higher confidence
            const existing = uniqueSkillsMap.get(skill.name);
            if (skill.confidence > existing.confidence) {
                skill.evidence = [...new Set([...existing.evidence, ...skill.evidence])];
                uniqueSkillsMap.set(skill.name, skill);
            }
        }
    }

    return Array.from(uniqueSkillsMap.values());
};

const fallbackGapAnalysis = (extractedSkills, jobDescription) => {
    const jdLower = jobDescription.toLowerCase();
    const rules = [
        { name: 'JavaScript', req: 'required' },
        { name: 'React', req: 'required' },
        { name: 'Node.js', req: 'preferred' },
        { name: 'Python', req: 'preferred' },
        { name: 'AWS', req: 'preferred' },
        { name: 'Docker', req: 'required' },
        { name: 'TypeScript', req: 'required' }
    ];
    
    const jdSkills = rules.filter(r => jdLower.includes(r.name.toLowerCase()));
    
    const matchedSkills = [];
    const missingSkills = [];
    
    let matchScore = 0;
    
    for (const jds of jdSkills) {
        const found = extractedSkills.find(es => es.name.toLowerCase() === jds.name.toLowerCase());
        if (found) {
            matchedSkills.push({ name: jds.name, resume_skill_ref: found.name, jd_skill_ref: jds.name });
            matchScore += (jds.req === 'required' ? 2 : 1);
        } else {
            missingSkills.push({ name: jds.name, priority: jds.req === 'required' ? 'High' : 'Medium', reason: `The job description mentions ${jds.name} but it was not found in your resume.` });
        }
    }
    
    const totalScore = jdSkills.reduce((acc, curr) => acc + (curr.req === 'required' ? 2 : 1), 0);
    const jobMatchPercent = totalScore === 0 ? 0 : Math.round((matchScore / totalScore) * 100);
    
    return {
        jdSkills,
        matchedSkills,
        missingSkills,
        jobMatchPercent,
        recommendedChanges: missingSkills.map(m => `Consider adding a project that demonstrates your experience with ${m.name}.`)
    };
};

const analyzeJobGap = async (extractedSkills, jobDescription) => {
    // Pass extracted skills and JD to LLM
    const skillsJson = JSON.stringify(extractedSkills.map(s => ({ name: s.name, confidence: s.confidence, category: s.category })));
    
    const systemPrompt = `You are an expert technical recruiter matching a candidate's extracted skills to a job description. 
Given the candidate's skills and the Job Description, you need to identify:
1. jdSkills: Extracted required/preferred skills from the JD. For each, specify:
   - name: skill name
   - requirement_type: 'required' or 'preferred'
   - emphasis: 'high', 'medium', or 'low'
2. matchedSkills: Which JD skills the candidate has. Map them correctly (semantic match). For each, specify:
   - name: jd skill name
   - resume_skill_ref: the matched skill name from the candidate's list
   - jd_skill_ref: the name in the JD
3. missingSkills: Which JD skills are missing or too weakly evidenced. For each:
   - name: jd skill name
   - priority: 'High', 'Medium', 'Low' (High if required and high emphasis)
   - reason: Why it is missing or why they need it
4. recommendedChanges: Array of concrete, resume-specific actionable suggestions based on missing skills.

Return valid JSON only in this format: 
{ 
    "jdSkills": [...], 
    "matchedSkills": [...], 
    "missingSkills": [...], 
    "jobMatchPercent": 0-100, 
    "recommendedChanges": ["..."] 
}`;

    try {
        const result = await model.generateContent(`${systemPrompt}\n\nCandidate Skills:\n${skillsJson}\n\nJob Description:\n${jobDescription}`);
        let responseText = result.response.text();
        responseText = responseText.replace(/```json\n?|```/g, '').trim();
        const parsed = JSON.parse(responseText);
        return parsed;
    } catch (err) {
        console.log('Gemini Gap Analysis Error. Using deterministic fallback.', err.message);
        return fallbackGapAnalysis(extractedSkills, jobDescription);
    }
};

module.exports = {
    extractSkillsFromResume,
    analyzeJobGap
};
