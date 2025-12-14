import config from "../../config/config";
import { Auth } from "../services/auth";
import { CustomHttp } from "../services/custom-http";
import { DefaultResponseType } from "../types/default-response.type";
import { PassTestResponseType } from "../types/pass-test-response.type";
import { QuizAnswerType, QuizQuestionType, QuizType } from "../types/quiz.type";
import { UserInfoType } from "../types/user-info.type";
import { UserResultType } from "../types/user-result.type";

export class Test {
    private titleEl: HTMLElement | null = null;
    private optionsEl: HTMLElement | null = null;
    private progressBar: HTMLElement | null = null;
    private prevBtnEl: HTMLElement | null = null;
    private nextBtnEl: HTMLElement | null = null;
    private skipEl: HTMLElement | null = null;
    private quiz: QuizType | null = null;
    private currentQuestionIndex: number;
    private userResult: UserResultType[];
    private user: UserInfoType | null;
    private interval: number = 0;

    constructor() {
        this.currentQuestionIndex = 1;
        this.userResult = [];
        this.user = Auth.getUserInfo();
        this.init();
    };
    private async init(): Promise<void> {
        if (this.user) {
            try {
                const result: DefaultResponseType | QuizType = await CustomHttp.request(config.host + '/tests/' + this.user.dataId);
                if (result) {
                    if ((result as DefaultResponseType).error) {
                        throw new Error((result as DefaultResponseType).message);
                    };
                    this.quiz = result as QuizType;
                    this.startQuiz();
                };
            } catch (error) {
                console.log(error);
            };
        };
    };
    private startQuiz(): void {
        if (!this.quiz) return;
        const preTitleEl: HTMLElement | null = document.querySelector('.test-pre-title');
        this.progressBar = document.querySelector('.test-progress-bar');
        this.titleEl = document.querySelector('.test-question');
        this.optionsEl = document.querySelector('.test-question-options');
        this.skipEl = document.querySelector('.test-action-skip');
        this.prevBtnEl = document.querySelector('.test-actions-prev');
        this.nextBtnEl = document.querySelector('.test-actions-next');
        if (preTitleEl && this.skipEl && this.prevBtnEl && this.nextBtnEl) {
            preTitleEl.innerText = this.quiz.name;
            this.prevBtnEl.addEventListener('click', () => {
                this.move('prev');
            });
            this.nextBtnEl.addEventListener('click', () => {
                this.move('next');
            });
            this.skipEl.addEventListener('click', () => {
                this.move('skip');
            });
        };
        this.prepareProgressBar();
        this.showQuestion();

        const timer: HTMLElement | null = document.querySelector('.test-actions-time-clock');
        if (timer) {
            let seconds = 59;
            this.interval = window.setInterval(() => {
                timer.innerText = seconds.toString();
                seconds--;
                if (seconds === 0) {
                    this.complete();
                };
            }, 1000)
        }
    };
    private prepareProgressBar(): void {
        if (!this.quiz) return;
        for (let i = 0; i < this.quiz.questions.length; i++) {
            const progressEl: HTMLElement = document.createElement('div');
            progressEl.className = 'progress-bar-item' + (i === 0 ? ' active' : '');

            const progressCircleEl: HTMLElement = document.createElement('div');
            progressCircleEl.className = 'progress-bar-item-circle';

            const progressTextEl: HTMLElement = document.createElement('div');
            progressTextEl.className = 'progress-bar-item-text';
            progressTextEl.innerText = `Вопрос ${i + 1}`;

            progressEl.appendChild(progressCircleEl);
            progressEl.appendChild(progressTextEl);
            if (this.progressBar) this.progressBar.appendChild(progressEl);
        };
    };
    private showQuestion(): void {
        if (!this.quiz) return;
        const that: Test = this;
        const activeQuestion: QuizQuestionType | undefined = this.quiz.questions[this.currentQuestionIndex - 1];
        if (!activeQuestion) return;
        const chosenOption: UserResultType | undefined = this.userResult.find(el => {
            return el.questionId === activeQuestion.id
        });
        if (this.titleEl && this.optionsEl && this.prevBtnEl && this.nextBtnEl && this.skipEl) {
            this.titleEl.innerHTML = `<span>Вопрос ${this.currentQuestionIndex}:</span> ${activeQuestion.question}`;
            this.optionsEl.innerHTML = '';
            activeQuestion.answers.forEach((answer: QuizAnswerType) => {
                const optionEl: HTMLElement = document.createElement('div');
                optionEl.className = 'test-question-option';

                const inputEl: HTMLInputElement = document.createElement('input');
                inputEl.className = 'option-answer';
                inputEl.setAttribute('id', 'answer-' + answer.id);
                inputEl.setAttribute('type', 'radio');
                inputEl.setAttribute('name', 'answer');
                inputEl.setAttribute('value', answer.id.toString());
                if (chosenOption && chosenOption.chosenAnswerId === answer.id) {
                    inputEl.setAttribute('checked', 'checked');
                    if (that.skipEl) that.skipEl.classList.add('disabled');
                };
                inputEl.addEventListener('change', function () {
                    that.choseAnswer();
                });

                const labelEl: HTMLLabelElement = document.createElement('label');
                labelEl.setAttribute('for', 'answer-' + answer.id);
                labelEl.innerText = answer.answer;

                optionEl.appendChild(inputEl);
                optionEl.appendChild(labelEl);
                if (that.optionsEl) that.optionsEl.appendChild(optionEl);
            });
            if (chosenOption && chosenOption.chosenAnswerId) {
                this.nextBtnEl.removeAttribute('disabled');
            } else {
                this.nextBtnEl.setAttribute('disabled', 'disabled');
                this.skipEl.classList.remove('disabled');
            };
            if (this.currentQuestionIndex === this.quiz.questions.length) {
                this.nextBtnEl.innerText = 'Завершить';
                this.skipEl.classList.add('disabled');
            } else {
                this.nextBtnEl.innerText = 'Дальше';
            };
            if (this.currentQuestionIndex > 1) {
                this.prevBtnEl.removeAttribute('disabled');
            } else {
                this.prevBtnEl.setAttribute('disabled', 'disabled');
            };
        };
    };
    private choseAnswer(): void {
        if (this.nextBtnEl && this.skipEl) {
            this.nextBtnEl.removeAttribute('disabled');
            this.skipEl.classList.add('disabled');
        }
    };
    private move(action: string): void {
        if (!this.quiz) return;
        const chosenAnswer: HTMLInputElement | undefined = Array.from(document.querySelectorAll('.option-answer')).find(el => {
            return (el as HTMLInputElement).checked;
        }) as HTMLInputElement;
        const activeQuestion: QuizQuestionType | undefined = this.quiz.questions[this.currentQuestionIndex - 1];
        if (!activeQuestion) return;
        let chosenAnswerId: number | null = null;
        if (chosenAnswer && chosenAnswer.value) {
            chosenAnswerId = Number(chosenAnswer.value);
        };

        const existingResult: UserResultType | undefined = this.userResult.find(el => {
            return el.questionId === activeQuestion.id;
        });
        if (chosenAnswerId) {
            if (existingResult) {
                existingResult.chosenAnswerId = chosenAnswerId;
            } else {
                this.userResult.push({
                    questionId: activeQuestion.id,
                    chosenAnswerId: chosenAnswerId
                });
            };
        };

        if (action === 'next' || action === 'skip') {
            this.currentQuestionIndex++;
        } else {
            this.currentQuestionIndex--;
        };

        if (this.currentQuestionIndex > this.quiz.questions.length) {
            this.complete();
            return;
        };

        if (this.progressBar) {
            Array.from(this.progressBar.children).forEach((item: Element, index: number) => {
                item.classList.remove('complete');
                item.classList.remove('active');

                if (index + 1 === this.currentQuestionIndex) {
                    item.classList.add('active');
                } else if (index + 1 < this.currentQuestionIndex) {
                    item.classList.add('complete');
                }
            });
        };

        this.showQuestion();
    };

    private async complete(): Promise<void> {
        clearInterval(this.interval);
        if (!this.user) return;
        try {
            const result: DefaultResponseType | PassTestResponseType = await CustomHttp.request(config.host + '/tests/' + this.user.dataId + '/pass', 'POST', {
                userId: this.user.userId,
                results: this.userResult
            });
            if (result) {
                if ((result as DefaultResponseType).error !== undefined) {
                    throw new Error((result as DefaultResponseType).message);
                };
                this.user.score = (result as PassTestResponseType).score;
                this.user.total = (result as PassTestResponseType).total;
                Auth.setUserInfo(this.user);
                location.href = '#/result';
            };
        } catch (error) {
            console.log(error);
        };
    };
};