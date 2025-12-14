import config from "../../config/config";
import { Auth } from "../services/auth";
import { CustomHttp } from "../services/custom-http";
import { DefaultResponseType } from "../types/default-response.type";
import { QuizListType } from "../types/quiz-list.type";
import { TestResultsType } from "../types/test-results.type";
import { UserInfoType } from "../types/user-info.type";

export class Choice {
    private quizzes: QuizListType[] = [];
    private testResults: TestResultsType[] | null = null;
    private user: UserInfoType | null = null;

    constructor() {
        this.user = Auth.getUserInfo();
        this.init();
    };

    private async init(): Promise<void> {
        try {
            this.quizzes = await CustomHttp.request(config.host + '/tests');
        } catch (error) {
            console.log(error);
            return;
        };
        if (this.user) {
            try {
                const result: TestResultsType[] | DefaultResponseType =
                    await CustomHttp.request(config.host + '/tests/results?userId=' + this.user.userId);
                if (result) {
                    if ((result as DefaultResponseType).error !== undefined) {
                        throw new Error((result as DefaultResponseType).message);
                    };
                    this.testResults = result as TestResultsType[];
                };
            } catch (error) {
                console.log(error);
                return;
            };
        };
        this.processQuizzes();
    };

    private processQuizzes(): void {
        const contentEl: HTMLElement | null = document.querySelector('.choice-content');
        if (this.quizzes && this.quizzes.length > 0 && contentEl) {
            const that: Choice = this;
            this.quizzes.forEach((quiz: QuizListType) => {
                const choiseEl: HTMLElement = document.createElement('div');
                choiseEl.className = 'choice-option';
                choiseEl.setAttribute('data-id', quiz.id.toString());
                choiseEl.addEventListener('click', function () {
                    that.chooseQuiz(this);
                });

                const choiceTextEl: HTMLElement = document.createElement('div');
                choiceTextEl.className = 'choice-option-text';
                choiceTextEl.innerText = quiz.name;

                const choiseArrowEl: HTMLElement = document.createElement('div');
                choiseArrowEl.className = 'choice-option-arrow';

                if (this.testResults) {
                    const result: TestResultsType | undefined = this.testResults.find(
                        (item: TestResultsType) => item.testId === quiz.id);
                    if (result) {
                        const choiceResultEl: HTMLElement = document.createElement('div');
                        choiceResultEl.className = 'choice-option-result';
                        choiceResultEl.innerHTML = `<div>Результат</div><div>${result.score}/${result.total}</div>`;
                        choiseEl.appendChild(choiceResultEl);
                    };
                };

                const choiseArrowImgEl: HTMLElement = document.createElement('img');
                choiseArrowImgEl.setAttribute('src', './images/arrow.svg');
                choiseArrowImgEl.setAttribute('alt', 'Arrow to right');

                choiseArrowEl.appendChild(choiseArrowImgEl);
                choiseEl.appendChild(choiceTextEl);
                choiseEl.appendChild(choiseArrowEl);
                contentEl.appendChild(choiseEl);
            });
        };
    };

    private chooseQuiz(element: HTMLElement): void {
        const dataId: string | null = element.getAttribute('data-id');
        if (dataId) {
            const user: UserInfoType | null = Auth.getUserInfo();
            if (user) {
                user.dataId = +dataId;
                Auth.setUserInfo(user);
                location.href = '#/test';
            };
        };
    };
};
