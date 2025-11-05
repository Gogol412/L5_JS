import { Department } from './department.js';

export class ITDepartment extends Department {
    #techStack;
    #serversCount;
    #isOnCall;

    constructor(id = 0, name = '', employeeCount = 0, techStack = [], serversCount = 0) {
        super(id, name, employeeCount);
        this.#techStack = techStack;
        this.#serversCount = serversCount;
        this.#isOnCall = false;
    }

    get techStack() {
        return [...this.#techStack];
    }

    set techStack(stack) {
        if (Array.isArray(stack)) {
            this.#techStack = stack;
        }
    }

    get serversCount() {
        return this.#serversCount;
    }

    set serversCount(count) {
        if (count >= 0) this.#serversCount = count;
    }

    get isOnCall() {
        return this.#isOnCall;
    }

    addTechnology(tech) {
        this.#techStack.push(tech);
    }

    deployServer() {
        this.#serversCount++;
        console.log(`Сервер развернут. Всего серверов: ${this.#serversCount}`);
    }

    show() {
        super.show();
        console.log(`Технологии: ${this.#techStack.join(', ')}`);
        console.log(`Количество серверов: ${this.#serversCount}`);
        console.log(`Дежурный режим: ${this.#isOnCall ? 'Да' : 'Нет'}`);
    }

    #restartServers() {
        console.log('Перезапуск всех серверов...');
        this.#isOnCall = true;
    }

    emergencyRestart() {
        this.#restartServers();
    }
}