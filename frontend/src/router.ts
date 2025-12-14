import { Form } from "./components/form";
import { Choice } from "./components/choice";
import { Test } from "./components/test";
import { Result } from "./components/result";
import { Answers } from "./components/answers";
import { Auth } from "./services/auth";
import { RouteType } from "./types/route.type";
import { UserInfoType } from "./types/user-info.type";

export class Router {
    readonly contentEl: HTMLElement | null;
    readonly stylesEl: HTMLElement | null;
    readonly titleEl: HTMLElement | null;
    readonly profileEl: HTMLElement | null;
    readonly profileUserEl: HTMLElement | null;

    private routes: RouteType[];

    constructor() {
        this.contentEl = document.getElementById('content');
        this.stylesEl = document.getElementById('styles');
        this.titleEl = document.getElementById('page-title');
        this.profileEl = document.querySelector('.profile');
        this.profileUserEl = document.querySelector('.profile-user');
        this.routes = [
            {
                route: '#/',
                title: 'Главная',
                template: 'templates/index.html',
                styles: 'styles/index.css',
                load: () => {

                }
            },
            {
                route: '#/signup',
                title: 'Регистрация',
                template: 'templates/signup.html',
                styles: 'styles/form.css',
                load: () => {
                    new Form('signup');
                }
            },
            {
                route: '#/login',
                title: 'Вход в систему',
                template: 'templates/login.html',
                styles: 'styles/form.css',
                load: () => {
                    new Form('login');
                }
            },
            {
                route: '#/choice',
                title: 'Выбор теста',
                template: 'templates/choice.html',
                styles: 'styles/choice.css',
                load: () => {
                    new Choice();
                }
            },
            {
                route: '#/test',
                title: 'Прохождение теста',
                template: 'templates/test.html',
                styles: 'styles/test.css',
                load: () => {
                    new Test();
                }
            },
            {
                route: '#/result',
                title: 'Результат',
                template: 'templates/result.html',
                styles: 'styles/result.css',
                load: () => {
                    new Result();
                }
            },
            {
                route: '#/answers',
                title: 'Ответы',
                template: 'templates/answers.html',
                styles: 'styles/answers.css',
                load: () => {
                    new Answers();
                }
            },
        ]
    };
    public async openRoute(): Promise<void> {
        if (location.hash === '#/logout') {
            const result: boolean = await Auth.logout();
            if (result) {
                location.href = '#/';
                return;
            }
            return;
        };
        const newRoute: RouteType | undefined = this.routes.find(item => { return item.route === location.hash });
        if (!newRoute) {
            location.href = '#/';
            return;
        };
        if (!this.contentEl || !this.stylesEl || !this.titleEl || !this.profileEl || !this.profileUserEl) return;
        this.contentEl.innerHTML = await fetch(newRoute.template).then(response => response.text());
        this.stylesEl.setAttribute('href', newRoute.styles);
        this.titleEl.innerText = newRoute.title;
        const userInfo: UserInfoType | null = Auth.getUserInfo();
        const accessToken: string | null = localStorage.getItem('accessToken');
        if (userInfo && accessToken) {
            this.profileEl.style.display = 'flex';
            this.profileUserEl.innerText = userInfo.fullName;
        } else {
            this.profileEl.style.display = 'none';
        }
        newRoute.load();
    };
}