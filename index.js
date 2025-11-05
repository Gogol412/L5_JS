import { ITDepartment } from "./ITdepartment.js";

const departments = [
    new ITDepartment(1, "Web Development", 8, ["JavaScript", "React"], 3),
    new ITDepartment(2, "Data Science", 5, ["Python", "SQL"], 2)
];

departments[0].show();
departments[1].show();

for (let i = 0; i < departments.length; i++) {
    console.log(`Отдел ${i + 1}: ${departments[i].name}`);
    departments[i].show();
}

console.log(`Первый отдел: ${departments[0].name}, сотрудников: ${departments[0].employeeCount}`);
console.log(`Второй отдел: ${departments[1].name}, сотрудников: ${departments[1].employeeCount}`);