document.addEventListener('DOMContentLoaded', function() {
    const memberData = localStorage.getItem('selectedMember');
    
    if (!memberData) {
        window.location.href = 'index.html';
        return;
    }
    
    const member = JSON.parse(memberData);
    
    document.getElementById('memberPhoto').src = member.photo;
    document.getElementById('memberPhoto').alt = member.name;
    document.getElementById('memberName').textContent = member.name;
    document.getElementById('memberRole').textContent = member.role;
    document.getElementById('memberAge').textContent = member.age + ' years old';
    
    const skillsList = document.getElementById('memberSkills');
    member.skills.forEach(skill => {
        const skillTag = document.createElement('span');
        skillTag.className = 'skill-tag';
        skillTag.textContent = skill;
        skillsList.appendChild(skillTag);
    });
});
