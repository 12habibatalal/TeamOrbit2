const members = [
    {
        id: 1,
        name: "Mohammed Elsayed",
        role: "media and operations teams member",
        age: 16,
        skills: [ "photographer", "java"],
        photo: "default-avatar.svg"
    },
    {
        id: 2,
        name: "salma mostafa",
        role: "media team member",
        age: 15,
        skills: ["HTML", "CSS", "JavaScript", "editing"],
        photo: "default-avatar.svg"
    },
    {
        id: 3,
        name: "adham sameh",
        role: "media team head",
        age: 16,
        skills: ["photographer"],
        photo: "default-avatar.svg"
    },
    {
        id: 4,
        name: "habiba talal",
        role: "programming team head",
        age: 14,
        skills: ["markter", "data science", "python", "backend developer"],
        photo: "default-avatar.svg"
    },
    {
        id: 5,
        name: "ahmed mohamed",
        role: "programming team member",
        age: 15,
        skills: ["arduino"],
        photo: "default-avatar.svg"
    },
    {
        id: 6,
        name: "youssef haitham",
        role: "programming team member",
        age: 17,
        skills: ["editing"],
        photo: "default-avatar.svg"
    },
    {
        id: 7,
        name: "mohamed samer",
        role: "operations and media teams member",
        age: 17,
        skills: ["photographer"],
        photo: "default-avatar.svg"
    },
    {
        id: 8,
        name: "jana hazem",
        role: "media team member",
        age: 16,
        skills: ["python", "javascript", "css", "html"],
        photo: "default-avatar.svg"
    },
    {
        id: 9,
        name: "malak ahmed",
        role: "scholerships team head",
        age: 17,
        skills: ["animations", "enterpreneurship", "digital marketing", "web development"],
        photo: "default-avatar.svg"
    },
    {
        id: 10,
        name: "mohamed alaa",
        role: "vice leader and quality team head",
        age: 16,
        skills: ["mentoring", "3 programming languages", "team management", "leadership"],
        photo: "default-avatar.svg"
    },
    {
        id: 11,
        name: "jana eslam",
        role: "media team member",
        age: 16,
        skills: ["Python", "css", "html"],
        photo: "default-avatar.svg"
    },
    {
        id: 12,
        name: "alaa elsayed",
        role: "quality team member",
        age: 15,
        skills: ["python", "c++", "web development"],
        photo: "default-avatar.svg"
    }
];

function createMemberCard(member) {
    const card = document.createElement('div');
    card.className = 'member-card';
    
    card.innerHTML = `
        <div class="member-photo">
            <img src="${member.photo}" alt="${member.name}">
        </div>
        <h2 class="member-name">${member.name}</h2>
        <p class="member-role">${member.role}</p>
        <button class="info-button" onclick="viewMemberInfo(${member.id})">
            View Info
        </button>
    `;
    
    return card;
}

function viewMemberInfo(memberId) {
    const member = members.find(m => m.id === memberId);
    if (member) {
        localStorage.setItem('selectedMember', JSON.stringify(member));
        window.location.href = 'member.html';
    }
}

function renderMembers() {
    const grid = document.getElementById('membersGrid');
    members.forEach(member => {
        grid.appendChild(createMemberCard(member));
    });
}

document.addEventListener('DOMContentLoaded', renderMembers);
