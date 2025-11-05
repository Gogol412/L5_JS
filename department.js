export class Department {
    #id;
    #name;
    #employeeCount;

    constructor(id = 0, name = '', employeeCount = 0) {
        this.#id = id;
        this.#name = name;
        this.#employeeCount = employeeCount;
    }

    get id() {
        return this.#id;
    }

    get name() {
        return this.#name;
    }

    get employeeCount() {
        return this.#employeeCount;
    }

    set id(value) {
        if (typeof value === 'number' && value >= 0) {
            this.#id = value;
        } else {
            console.error('ID должен быть неотрицательным числом');
        }
    }

    set name(value) {
        if (typeof value === 'string') {
            this.#name = value;
        } else {
            console.error('Название должно быть строкой');
        }
    }

    set employeeCount(value) {
        if (typeof value === 'number' && value >= 0) {
            this.#employeeCount = value;
        } else {
            console.error('Количество сотрудников должно быть неотрицательным числом');
        }
    }

    show() {
        console.log('Информация об отделе:');
        console.log(`ID: ${this.#id}`);
        console.log(`Название: ${this.#name}`);
        console.log(`Количество сотрудников: ${this.#employeeCount}`);
    }

    delete() {
        this.#id = null;
        this.#name = null;
        this.#employeeCount = null;
        
        Object.keys(this).forEach(key => {
            if (typeof this[key] === 'function' && key !== 'delete') {
                this[key] = () => {
                    throw new Error('Экземпляр класса был удален');
                };
            }
        });
    }

    copy() {
        return this;
    }

    #increaseWorkload() {
        console.log('Рабочая нагрузка отдела увеличена');
    }

    applyWorkloadIncrease() {
        this.#increaseWorkload();
    }

    static clone(department) {
        if (department instanceof Department) {
            return new Department(
                department.#id,
                department.#name,
                department.#employeeCount
            );
        }
        return new Department();
    }
}

const hrDepartment = new Department(1, 'HR', 5);
hrDepartment.show();

console.log(hrDepartment.name);
hrDepartment.name = 'Human Resources';
console.log(hrDepartment.name);

const clonedDepartment = Department.clone(hrDepartment);
console.log(hrDepartment === clonedDepartment);

hrDepartment.applyWorkloadIncrease();

const departmentReference = hrDepartment.copy();
console.log(hrDepartment === departmentReference);

hrDepartment.delete();
try {
    hrDepartment.show();
} catch (e) {
    console.error(e.message);
}