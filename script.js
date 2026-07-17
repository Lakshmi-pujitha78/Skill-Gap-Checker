function compareSkills() {
    const resume = document.getElementById("resume").value;
    const jd = document.getElementById("jd").value;

    const skills = [
        "React", "JavaScript", "TypeScript", "Redux",
        "HTML", "CSS", "AWS", "Docker", "Git", "Node.js"
    ];

    const resumeSkills = skills.filter(skill =>
        resume.toLowerCase().includes(skill.toLowerCase())
    );

    const jdSkills = skills.filter(skill =>
        jd.toLowerCase().includes(skill.toLowerCase())
    );

    const matched = jdSkills.filter(skill => resumeSkills.includes(skill));
    const missing = jdSkills.filter(skill => !resumeSkills.includes(skill));

    const percentage = jdSkills.length
        ? ((matched.length / jdSkills.length) * 100).toFixed(0)
        : 0;

    document.getElementById("result").innerHTML = `
        <h3>Matched Skills</h3>
        <p>${matched.join(", ") || "None"}</p>

        <h3>Missing Skills</h3>
        <p>${missing.join(", ") || "None"}</p>

        <h3>Match Percentage</h3>
        <p>${percentage}%</p>
    `;
}