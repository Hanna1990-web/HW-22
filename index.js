//Завдання 1//

const employees = [
  {
    id: 1,
    name: "Oliver James",
    age: 29,
    department: "Development",
    isActive: true,
    projects: ["Website", "Mobile App", "API"],
    salary: 3500,
    skills: ["JavaScript", "React", "Node.js"],
    hobbies: ["football", "reading"],
    worksRemotely: true,
    experience: 5,
  },
  {
    id: 2,
    name: "Emma Wilson",
    age: 25,
    department: "Design",
    isActive: true,
    projects: ["Mobile App", "Brand Identity"],
    salary: 2800,
    skills: ["Figma", "Photoshop"],
    hobbies: ["painting", "photography", "traveling"],
    worksRemotely: false,
    experience: 3,
  },
  {
    id: 3,
    name: "Noah Brown",
    age: 34,
    department: "Development",
    isActive: false,
    projects: ["API", "CRM System", "Website"],
    salary: 4200,
    skills: ["Python", "SQL", "Docker"],
    hobbies: ["gaming", "chess"],
    worksRemotely: true,
    experience: 9,
  },
  {
    id: 4,
    name: "Ava Taylor",
    age: 27,
    department: "Marketing",
    isActive: true,
    projects: ["Brand Identity", "Social Media"],
    salary: 3100,
    skills: ["SEO", "Google Ads"],
    hobbies: ["reading", "yoga"],
    worksRemotely: true,
    experience: 4,
  },
  {
    id: 5,
    name: "Liam Martin",
    age: 31,
    department: "Finance",
    isActive: true,
    projects: ["Budget Planning", "CRM System"],
    salary: 3900,
    skills: ["Excel", "Accounting"],
    hobbies: ["cycling", "football"],
    worksRemotely: false,
    experience: 7,
  },
  {
    id: 6,
    name: "Sophia White",
    age: 24,
    department: "Design",
    isActive: false,
    projects: ["Website", "Mobile App"],
    salary: 2500,
    skills: ["Figma", "Illustrator"],
    hobbies: ["photography", "drawing", "reading"],
    worksRemotely: true,
    experience: 2,
  },
  {
    id: 7,
    name: "Lucas Anderson",
    age: 28,
    department: "Marketing",
    isActive: true,
    projects: ["Social Media", "Email Campaign"],
    salary: 3300,
    skills: ["SEO", "Analytics"],
    hobbies: ["gaming", "traveling"],
    worksRemotely: false,
    experience: 5,
  },
  {
    id: 8,
    name: "Mia Thompson",
    age: 32,
    department: "Development",
    isActive: true,
    projects: ["API", "CRM System"],
    salary: 4500,
    skills: ["JavaScript", "TypeScript", "React"],
    hobbies: ["yoga", "reading", "cycling"],
    worksRemotely: true,
    experience: 8,
  },
];

const allAdults = employees.every(({ age }) => age > 20);
console.log(allAdults);

const highSalary = employees.some(({ salary }) => salary > 4000);
console.log(highSalary);

const hasSkills = employees.every(({ skills }) => skills.length > 0);
console.log(hasSkills);

const inactiveEmployee = employees.some(
  ({ isActive, experience }) => !isActive && experience > 5,
);
console.log(inactiveEmployee);

//Завдання 2//

const allSkills = employees.flatMap(({ skills }) => skills);
console.log(allSkills);

const allProjects = employees.flatMap(({ projects }) => projects);
console.log(allProjects);

const allHobbies = employees.flatMap(({ hobbies }) => hobbies);
console.log(allHobbies);

const uniqueHobbies = allHobbies.filter((item, index) => {
  return allHobbies.indexOf(item) === index;
});
console.log(uniqueHobbies);

const nameAndSkills = employees.map(
  ({ name, skills }) => `${name}: ${skills.join(", ")}`,
);
console.log(nameAndSkills);

const nestedSkills = employees.map(({ skills }) => skills);
console.log(nestedSkills);

const flatSkills = nestedSkills.flat();
console.log(flatSkills);

//Завдання 3//

const salaryIndex = employees.findIndex(({ salary }) => salary > 3500);
console.log(salaryIndex);

const inactiveIndex = employees.findIndex(({ isActive }) => !isActive);
console.log(inactiveIndex);

const designIndex = employees.findIndex(
  ({ department }) => department === "Design",
);
console.log(designIndex);

//Завдання 4//

const sortedByAge = employees.toSorted(
  ({ age: ageA }, { age: ageB }) => ageA - ageB,
);
console.log(sortedByAge);

const sortedBySalary = employees.toSorted(
  ({ salary: salaryA }, { salary: salaryB }) => salaryB - salaryA,
);
console.log(sortedBySalary);

const sortedByName = employees.toSorted(({ name: nameA }, { name: nameB }) =>
  nameA.localeCompare(nameB),
);
console.log(sortedByName);

const sortedByExperience = employees.toSorted(
  ({ experience: experienceA }, { experience: experienceB }) =>
    experienceA - experienceB,
);
console.log(sortedByExperience);

//Завдання 5//

const totalSalary = employees.reduce((acc, { salary }) => {
  return acc + salary;
}, 0);
console.log(totalSalary);

const activeNames = employees.reduce((acc, { isActive, name }) => {
  if (isActive) {
    acc.push(name);
  }
  return acc;
}, []);
console.log(activeNames);

const activeSalary = employees.reduce((acc, { isActive, salary }) => {
  if (isActive) {
    acc = acc + salary;
  }
  return acc;
}, 0);
console.log(activeSalary);

const groupedByWork = employees.reduce(
  (acc, { worksRemotely, name }) => {
    if (worksRemotely) {
      acc.remote.push(name);
    } else {
      acc.office.push(name);
    }
    return acc;
  },
  {
    remote: [],
    office: [],
  },
);
console.log(groupedByWork);

const groupedByDepartment = employees.reduce((acc, { department, name }) => {
  if (!acc[department]) {
    acc[department] = [];
  }
  acc[department].push(name);
  return acc;
}, {});
console.log(groupedByDepartment);

const departmentCount = employees.reduce((acc, { department }) => {
  if (!acc[department]) {
    acc[department] = 0;
  }
  acc[department] += 1;
  return acc;
}, {});
console.log(departmentCount);

//Завдання 6//

const inactiveNames = employees
  .filter(({ isActive }) => !isActive)
  .map(({ name }) => name)
  .toSorted((a, b) => a.localeCompare(b));
console.log(inactiveNames);

const developmentNames = employees
  .filter(
    ({ department, experience }) =>
      department === "Development" && experience >= 5,
  )
  .map(({ name }) => name)
  .toSorted((a, b) => a.localeCompare(b));
console.log(developmentNames);

const developmentSkills = employees
  .filter(({ department }) => department === "Development")
  .flatMap(({ skills }) => skills);
console.log(developmentSkills);

const uniqueProjects = employees
  .filter(({ isActive }) => isActive)
  .flatMap(({ projects }) => projects)
  .filter((item, index, array) => {
    return array.indexOf(item) === index;
  });
console.log(uniqueProjects);
