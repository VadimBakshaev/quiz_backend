import config from "../../config/config";
import { Auth } from "../services/auth";
import { CustomHttp } from "../services/custom-http";
import { FormFieldType } from "../types/form-field.type";
import { LoginResponseType } from "../types/login-response.type";
import { SignupResponseType } from "../types/signup-response.type";

export class Form {
    private agreeElement: HTMLInputElement | null = null;
    private processElement: HTMLElement | null = null;
    private formElement: HTMLElement | null = null;
    private page: 'signup' | 'login' = 'signup';
    private fields: FormFieldType[] = [];

    constructor(page: 'signup' | 'login') {
        const accessToken: string | null = localStorage.getItem(Auth.accessTokenKey);
        if (accessToken) {
            location.href = '#/choice';
            return;
        };
        this.page = page;
        const that: Form = this;
        this.fields = [
            {
                name: 'email',
                element: null,
                regex: /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                valid: false
            },
            {
                name: 'password',
                element: null,
                regex: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[a-zA-Z0-9]{6,}$/,
                valid: false
            }
        ];
        if (this.page === 'signup') {
            this.fields.unshift(
                {
                    name: 'firstName',
                    element: null,
                    regex: /^[А-Я][а-я]+\s*$/,
                    valid: false
                },
                {
                    name: 'lastName',
                    element: null,
                    regex: /^[А-Я][а-я]+\s*$/,
                    valid: false
                }
            );
            this.agreeElement = document.getElementById('agree') as HTMLInputElement;
            if (this.agreeElement)
                this.agreeElement.addEventListener('change', function () {
                    that.validateForm();
                });
        };
        this.fields.forEach((item: FormFieldType) => {
            item.element = document.getElementById(item.name) as HTMLInputElement;
            if (item.element)
                item.element.addEventListener('change', function () {
                    that.validateField(item, this);
                })
        });
        this.formElement = document.querySelector('.form');
        if (this.formElement)
            this.formElement.addEventListener('submit', function (e) {
                e.preventDefault();
                that.processForm();
            });
        this.processElement = document.querySelector('.form-btn');
    };

    private validateField(field: FormFieldType, element: HTMLInputElement): void {
        if (element.parentNode) {
            if (!element.value || !element.value.match(field.regex)) {
                (element.parentNode as HTMLElement).style.borderColor = 'red';
                field.valid = false;
            } else {
                (element.parentNode as HTMLElement).removeAttribute('style');
                field.valid = true;
            };
        };
        this.validateForm();
    };

    private validateForm(): boolean {
        if (this.agreeElement && this.processElement) {
            if (
                this.agreeElement
                    ? this.fields.every(item => item.valid)
                    && this.agreeElement.checked
                    : this.fields.every(item => item.valid)
            ) {
                this.processElement.removeAttribute('disabled');
                return true;
            } else {
                this.processElement.setAttribute('disabled', 'disabled');
                return false;
            };
        };
        return false;
    };
    private async processForm(): Promise<void> {
        if (this.validateForm()) {
            const email: string | undefined = this.fields.find(item => item.name === 'email')?.element?.value;
            const password: string | undefined = this.fields.find(item => item.name === 'password')?.element?.value;
            if (this.page === 'signup') {
                try {
                    const result: SignupResponseType = await CustomHttp.request(config.host + '/signup', 'POST', {
                        'name': this.fields.find(item => item.name === 'firstName')?.element?.value,
                        'lastName': this.fields.find(item => item.name === 'lastName')?.element?.value,
                        'email': email,
                        'password': password
                    });

                    if (result) {
                        if (result.error || !result.user) {
                            throw new Error(result.message);
                        };
                    };
                } catch (error) {
                    console.log(error);
                    return;
                };
            };
            try {
                const result: LoginResponseType = await CustomHttp.request(config.host + '/login', 'POST', {
                    'email': email,
                    'password': password
                });

                if (result) {
                    if (result.error || !result.accessToken || !result.refreshToken || !result.fullName || !result.userId) {
                        throw new Error(result.message);
                    };
                    Auth.setTokens(result.accessToken, result.refreshToken);
                    Auth.setUserInfo({
                        fullName: result.fullName,
                        userId: result.userId,
                        email: email as string
                    });
                    location.href = '#/choice';
                };
            } catch (error) {
                console.log(error);
            };

        };
    };
};
