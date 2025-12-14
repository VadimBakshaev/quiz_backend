import config from "../../config/config";
import { Auth } from "../services/auth";
import { CustomHttp } from "../services/custom-http";
import { DefaultResponseType } from "../types/default-response.type";
import { ResultQuizType } from "../types/result-quiz.type";
import { UserInfoType } from "../types/user-info.type";

export class Answers {
    private answerBoxEl: HTMLElement | null;
    private quiz: ResultQuizType | null;
    private user: UserInfoType | null;

    constructor() {
        this.quiz = null;
        this.answerBoxEl = document.querySelector('.answers-box');
        this.user = Auth.getUserInfo();
        this.init();
    };

    async init() {
        if (!this.user) return;
        try {
            const result: ResultQuizType | DefaultResponseType =
                await CustomHttp.request(config.host + '/tests/' + this.user.dataId + '/result/details?userId=' + this.user.userId);
            if (result) {
                if ((result as DefaultResponseType).error !== undefined) {
                    throw new Error((result as DefaultResponseType).message);
                };
                this.quiz = result as ResultQuizType;
                const breadCrumbsEl: HTMLElement | null = document.querySelector('.answers-bread-crumbs-current');
                const userEl: HTMLElement | null = document.querySelector('.answers-user');
                if (breadCrumbsEl && userEl) {
                    breadCrumbsEl.innerText = this.quiz.test.name;
                    userEl.innerText = `${this.user.fullName}, ${this.user.email}`;
                }
                this.showAnswers();
            };
        } catch (error) {
            console.log(error);
        };
    };
    showAnswers() {
        if (this.quiz && this.answerBoxEl) {
            for (let i = 0; i < this.quiz.test.questions.length; i++) {
                const questionTitleEl: HTMLElement = document.createElement('div');
                questionTitleEl.className = 'answers-answer';
                questionTitleEl.innerHTML = `<span>Вопрос ${i + 1}:</span> ${this.quiz.test.questions[i]!.question}`;
                this.answerBoxEl.appendChild(questionTitleEl);
                for (let j = 0; j < this.quiz.test.questions[i]!.answers.length; j++) {
                    const answerEl: HTMLElement = document.createElement('div');
                    answerEl.className = 'answers-user-answer';
                    if (this.quiz.test.questions[i]!.answers[j]!.correct !== undefined) {
                        if (this.quiz.test.questions[i]!.answers[j]!.correct) {
                            answerEl.classList.add('correct');
                        } else {
                            answerEl.classList.add('uncorrect');
                        };
                    };
                    answerEl.innerText = this.quiz.test.questions[i]!.answers[j]!.answer;
                    this.answerBoxEl.appendChild(answerEl);
                };
            };
        };
    };
};
