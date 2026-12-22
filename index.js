//Завдання 1//

const employees = [
  {
    name: "Anna",
    age: 25,
    salary: 3000,
    skills: ["HTML", "CSS"],
    isActive: true,
    experience: 3,
  },
  {
    name: "Olha",
    age: 19,
    salary: 2000,
    skills: ["JaveScript", "React"],
    isActive: true,
    experience: 1,
  },
  {
    name: "Kate",
    age: 30,
    salary: 3500,
    skills: ["JavaScript", "Node.js"],
    isActive: true,
    experience: 4,
  },
];
const allAdults = employees.every((employee) => employee.age > 20);
console.log(allAdults);

const highSalary = employees.some((employee) => employee.salary > 4000);
console.log(highSalary);

const hasSkills = employees.every((employee) => employee.skills.length > 0);
console.log(hasSkills);

const inactiveEmployee = employees.some(
  (employee) => !employee.isActive && employee.experience > 5,
);
console.log(inactiveEmployee);

//Завдання 2//

const team = [
  {
    name: "Sofia",
    skills: ["Makeup", "Hairstyling", "Scincare"],
    projects: ["Fashion Show", "Beauty Blog"],
    hobbies: ["Traveling", "Dancing", "Shopping"],
  },
  {
    name: "Victoria",
    skills: ["Photography", "Photoshop", "Lightroom"],
    projects: ["Photo Studio", "Fashion Magazin"],
    hobbies: ["Photography", "Traveling", "Yoga"],
  },
  {
    name: "Emily",
    skills: ["Figma", "Illustrator", "Photoshop"],
    projects: ["Website Design", "Brand Identity"],
    hobbies: ["Painting", "Shopping", "Dancing"],
  },
  {
    name: "Isabella",
    skills: ["Marketing", "Instagram", "Advertising"],
    projects: ["Beauty Blog", "Fashion Show"],
    hobbies: ["Yoga", "Swimming", "Reading"],
  },
];
const allSkills = team.flatMap((item) => item.skills);
console.log(allSkills);

const allProjects = team.flatMap((item) => item.projects);
console.log(allProjects);

const allHobbies = team.flatMap((item) => item.hobbies);
console.log(allHobbies);

const uniqueHobbies = allHobbies.filter((item, index) => {
  return allHobbies.indexOf(item) === index;
});
console.log(uniqueHobbies);

const nameAndSkills = team.map(
  (item) => `${item.name}: ${item.skills.join(", ")}`,
);
console.log(nameAndSkills);

const nestedSkills = team.map((item) => item.skills);
console.log(nestedSkills);

const flatSkills = nestedSkills.flat();
console.log(flatSkills);

//Завдання 3//

const staff = [
  {
    name: "Daniel",
    age: 32,
    salary: 3000,
    department: "Marketing",
    isActive: true,
    experience: 6,
    worksRemotely: true,
    skills: ["SEO", "Marketing"],
    projects: ["Website", "Advertising"],
  },
  {
    name: "Alice",
    age: 24,
    salary: 4200,
    department: "Design",
    isActive: true,
    experience: 2,
    worksRemotely: false,
    skills: ["Figma", "Photoshop"],
    projects: ["Mobile App", "Website"],
  },
  {
    name: "Michael",
    age: 38,
    salary: 5000,
    department: "Development",
    isActive: false,
    experience: 12,
    worksRemotely: true,
    skills: ["Java Script", "React", "Node.js"],
    projects: ["CRM", "Online Shop"],
  },
  {
    name: "Bella",
    age: 27,
    salary: 2800,
    department: "Design",
    isActive: true,
    experience: 4,
    worksRemotely: false,
    skills: ["Illustator", "Figma"],
    projects: ["Brand Identity", "Mobile App"],
  },
];
const salaryIndex = staff.findIndex((item) => item.salary > 3500);
console.log(salaryIndex);

const inactiveIndex = staff.findIndex((item) => !item.isActive);
console.log(inactiveIndex);

const designIndex = staff.findIndex((item) => item.department === "Design");
console.log(designIndex);

//Завдання 4//

const sortedByAge = staff.toSorted((a, b) => a.age - b.age);
console.log(sortedByAge);

const sortedBySalary = staff.toSorted((a, b) => b.salary - a.salary);
console.log(sortedBySalary);

const sortedByName = staff.toSorted((a, b) => a.name.localeCompare(b.name));
console.log(sortedByName);

const sortedByExperience = staff.toSorted(
  (a, b) => a.experience - b.experience,
);
console.log(sortedByExperience);

//Завдання 5//

const totalSalary = staff.reduce((acc, item) => {
  return acc + item.salary;
}, 0);
console.log(totalSalary);

const activeNames = staff.reduce((acc, item) => {
  if (item.isActive) {
    acc.push(item.name);
  }
  return acc;
}, []);
console.log(activeNames);

const activeSalary = staff.reduce((acc, item) => {
  if (item.isActive) {
    acc = acc + item.salary;
  }
  return acc;
}, 0);
console.log(activeSalary);

const groupedByWork = staff.reduce(
  (acc, item) => {
    if (item.worksRemotely) {
      acc.remote.push(item.name);
    } else {
      acc.office.push(item.name);
    }
    return acc;
  },
  {
    remote: [],
    office: [],
  },
);
console.log(groupedByWork);

const groupedByDepartment = staff.reduce((acc, item) => {
  if (!acc[item.department]) {
    acc[item.department] = [];
  }
  acc[item.department].push(item.name);
  return acc;
}, {});
console.log(groupedByDepartment);

const departmentCount = staff.reduce((acc, item) => {
  if (!acc[item.department]) {
    acc[item.department] = 0;
  }
  acc[item.department] += 1;
  return acc;
}, {});
console.log(departmentCount);

//Завдання 6//

const inactiveNames = staff
  .filter((item) => !item.isActive && item.experience > 3)
  .map((item) => item.name)
  .toSorted((a, b) => a.localeCompare(b));
console.log(inactiveNames);

const developmentNames = staff
  .filter((item) => item.department === "Development" && item.experience >= 5)
  .map((item) => item.name)
  .toSorted((a, b) => a.localeCompare(b));
console.log(developmentNames);

const developmentSkills = staff
  .filter((item) => item.department === "Development")
  .flatMap((item) => item.skills);
console.log(developmentSkills);

const uniqueProjects = staff
  .filter((item) => item.isActive)
  .flatMap((item) => item.projects)
  .filter((item, index, array) => {
    return array.indexOf(item) === index;
  });
console.log(uniqueProjects);
