const roleSkills = {
  frontend: ["html","css","javascript","react","redux"],
  backend: ["node","express","mongodb","api","jwt"],
  fullstack: ["html","css","javascript","react","node","express","mongodb"]
};

function analyzeSkills(text, role) {

  const skills = roleSkills[role] || [];

  const foundSkills = skills.filter(skill =>
    text.toLowerCase().includes(skill)
  );

  const missingSkills = skills.filter(
    skill => !foundSkills.includes(skill)
  );

  const matchPercentage =
    (foundSkills.length / skills.length) * 100;

  return {
    foundSkills,
    missingSkills,
    matchPercentage
  };
}

module.exports = analyzeSkills;