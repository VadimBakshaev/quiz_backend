/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./config/config.ts":
/*!**************************!*\
  !*** ./config/config.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
    host: 'http://localhost:3000/api'
});


/***/ }),

/***/ "./src/components/answers.ts":
/*!***********************************!*\
  !*** ./src/components/answers.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Answers: () => (/* binding */ Answers)
/* harmony export */ });
/* harmony import */ var _config_config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../config/config */ "./config/config.ts");
/* harmony import */ var _services_auth__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../services/auth */ "./src/services/auth.ts");
/* harmony import */ var _services_custom_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/custom-http */ "./src/services/custom-http.ts");



class Answers {
    answerBoxEl;
    quiz;
    user;
    constructor() {
        this.quiz = null;
        this.answerBoxEl = document.querySelector('.answers-box');
        this.user = _services_auth__WEBPACK_IMPORTED_MODULE_1__.Auth.getUserInfo();
        this.init();
    }
    ;
    async init() {
        if (!this.user)
            return;
        try {
            const result = await _services_custom_http__WEBPACK_IMPORTED_MODULE_2__.CustomHttp.request(_config_config__WEBPACK_IMPORTED_MODULE_0__["default"].host + '/tests/' + this.user.dataId + '/result/details?userId=' + this.user.userId);
            if (result) {
                if (result.error !== undefined) {
                    throw new Error(result.message);
                }
                ;
                this.quiz = result;
                const breadCrumbsEl = document.querySelector('.answers-bread-crumbs-current');
                const userEl = document.querySelector('.answers-user');
                if (breadCrumbsEl && userEl) {
                    breadCrumbsEl.innerText = this.quiz.test.name;
                    userEl.innerText = `${this.user.fullName}, ${this.user.email}`;
                }
                this.showAnswers();
            }
            ;
        }
        catch (error) {
            console.log(error);
        }
        ;
    }
    ;
    showAnswers() {
        if (this.quiz && this.answerBoxEl) {
            for (let i = 0; i < this.quiz.test.questions.length; i++) {
                const questionTitleEl = document.createElement('div');
                questionTitleEl.className = 'answers-answer';
                questionTitleEl.innerHTML = `<span>Вопрос ${i + 1}:</span> ${this.quiz.test.questions[i].question}`;
                this.answerBoxEl.appendChild(questionTitleEl);
                for (let j = 0; j < this.quiz.test.questions[i].answers.length; j++) {
                    const answerEl = document.createElement('div');
                    answerEl.className = 'answers-user-answer';
                    if (this.quiz.test.questions[i].answers[j].correct !== undefined) {
                        if (this.quiz.test.questions[i].answers[j].correct) {
                            answerEl.classList.add('correct');
                        }
                        else {
                            answerEl.classList.add('uncorrect');
                        }
                        ;
                    }
                    ;
                    answerEl.innerText = this.quiz.test.questions[i].answers[j].answer;
                    this.answerBoxEl.appendChild(answerEl);
                }
                ;
            }
            ;
        }
        ;
    }
    ;
}
;


/***/ }),

/***/ "./src/components/choice.ts":
/*!**********************************!*\
  !*** ./src/components/choice.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Choice: () => (/* binding */ Choice)
/* harmony export */ });
/* harmony import */ var _config_config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../config/config */ "./config/config.ts");
/* harmony import */ var _services_auth__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../services/auth */ "./src/services/auth.ts");
/* harmony import */ var _services_custom_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/custom-http */ "./src/services/custom-http.ts");



class Choice {
    quizzes = [];
    testResults = null;
    user = null;
    constructor() {
        this.user = _services_auth__WEBPACK_IMPORTED_MODULE_1__.Auth.getUserInfo();
        this.init();
    }
    ;
    async init() {
        try {
            this.quizzes = await _services_custom_http__WEBPACK_IMPORTED_MODULE_2__.CustomHttp.request(_config_config__WEBPACK_IMPORTED_MODULE_0__["default"].host + '/tests');
        }
        catch (error) {
            console.log(error);
            return;
        }
        ;
        if (this.user) {
            try {
                const result = await _services_custom_http__WEBPACK_IMPORTED_MODULE_2__.CustomHttp.request(_config_config__WEBPACK_IMPORTED_MODULE_0__["default"].host + '/tests/results?userId=' + this.user.userId);
                if (result) {
                    if (result.error !== undefined) {
                        throw new Error(result.message);
                    }
                    ;
                    this.testResults = result;
                }
                ;
            }
            catch (error) {
                console.log(error);
                return;
            }
            ;
        }
        ;
        this.processQuizzes();
    }
    ;
    processQuizzes() {
        const contentEl = document.querySelector('.choice-content');
        if (this.quizzes && this.quizzes.length > 0 && contentEl) {
            const that = this;
            this.quizzes.forEach((quiz) => {
                const choiseEl = document.createElement('div');
                choiseEl.className = 'choice-option';
                choiseEl.setAttribute('data-id', quiz.id.toString());
                choiseEl.addEventListener('click', function () {
                    that.chooseQuiz(this);
                });
                const choiceTextEl = document.createElement('div');
                choiceTextEl.className = 'choice-option-text';
                choiceTextEl.innerText = quiz.name;
                const choiseArrowEl = document.createElement('div');
                choiseArrowEl.className = 'choice-option-arrow';
                if (this.testResults) {
                    const result = this.testResults.find((item) => item.testId === quiz.id);
                    if (result) {
                        const choiceResultEl = document.createElement('div');
                        choiceResultEl.className = 'choice-option-result';
                        choiceResultEl.innerHTML = `<div>Результат</div><div>${result.score}/${result.total}</div>`;
                        choiseEl.appendChild(choiceResultEl);
                    }
                    ;
                }
                ;
                const choiseArrowImgEl = document.createElement('img');
                choiseArrowImgEl.setAttribute('src', './images/arrow.svg');
                choiseArrowImgEl.setAttribute('alt', 'Arrow to right');
                choiseArrowEl.appendChild(choiseArrowImgEl);
                choiseEl.appendChild(choiceTextEl);
                choiseEl.appendChild(choiseArrowEl);
                contentEl.appendChild(choiseEl);
            });
        }
        ;
    }
    ;
    chooseQuiz(element) {
        const dataId = element.getAttribute('data-id');
        if (dataId) {
            const user = _services_auth__WEBPACK_IMPORTED_MODULE_1__.Auth.getUserInfo();
            if (user) {
                user.dataId = +dataId;
                _services_auth__WEBPACK_IMPORTED_MODULE_1__.Auth.setUserInfo(user);
                location.href = '#/test';
            }
            ;
        }
        ;
    }
    ;
}
;


/***/ }),

/***/ "./src/components/form.ts":
/*!********************************!*\
  !*** ./src/components/form.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Form: () => (/* binding */ Form)
/* harmony export */ });
/* harmony import */ var _config_config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../config/config */ "./config/config.ts");
/* harmony import */ var _services_auth__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../services/auth */ "./src/services/auth.ts");
/* harmony import */ var _services_custom_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/custom-http */ "./src/services/custom-http.ts");



class Form {
    agreeElement = null;
    processElement = null;
    formElement = null;
    page = 'signup';
    fields = [];
    constructor(page) {
        const accessToken = localStorage.getItem(_services_auth__WEBPACK_IMPORTED_MODULE_1__.Auth.accessTokenKey);
        if (accessToken) {
            location.href = '#/choice';
            return;
        }
        ;
        this.page = page;
        const that = this;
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
            this.fields.unshift({
                name: 'firstName',
                element: null,
                regex: /^[А-Я][а-я]+\s*$/,
                valid: false
            }, {
                name: 'lastName',
                element: null,
                regex: /^[А-Я][а-я]+\s*$/,
                valid: false
            });
            this.agreeElement = document.getElementById('agree');
            if (this.agreeElement)
                this.agreeElement.addEventListener('change', function () {
                    that.validateForm();
                });
        }
        ;
        this.fields.forEach((item) => {
            item.element = document.getElementById(item.name);
            if (item.element)
                item.element.addEventListener('change', function () {
                    that.validateField(item, this);
                });
        });
        this.formElement = document.querySelector('.form');
        if (this.formElement)
            this.formElement.addEventListener('submit', function (e) {
                e.preventDefault();
                that.processForm();
            });
        this.processElement = document.querySelector('.form-btn');
    }
    ;
    validateField(field, element) {
        if (element.parentNode) {
            if (!element.value || !element.value.match(field.regex)) {
                element.parentNode.style.borderColor = 'red';
                field.valid = false;
            }
            else {
                element.parentNode.removeAttribute('style');
                field.valid = true;
            }
            ;
        }
        ;
        this.validateForm();
    }
    ;
    validateForm() {
        if (this.agreeElement && this.processElement) {
            if (this.agreeElement
                ? this.fields.every(item => item.valid)
                    && this.agreeElement.checked
                : this.fields.every(item => item.valid)) {
                this.processElement.removeAttribute('disabled');
                return true;
            }
            else {
                this.processElement.setAttribute('disabled', 'disabled');
                return false;
            }
            // removed by dead control flow
{}
        }
        ;
        return false;
    }
    ;
    async processForm() {
        if (this.validateForm()) {
            const email = this.fields.find(item => item.name === 'email')?.element?.value;
            const password = this.fields.find(item => item.name === 'password')?.element?.value;
            if (this.page === 'signup') {
                try {
                    const result = await _services_custom_http__WEBPACK_IMPORTED_MODULE_2__.CustomHttp.request(_config_config__WEBPACK_IMPORTED_MODULE_0__["default"].host + '/signup', 'POST', {
                        'name': this.fields.find(item => item.name === 'firstName')?.element?.value,
                        'lastName': this.fields.find(item => item.name === 'lastName')?.element?.value,
                        'email': email,
                        'password': password
                    });
                    if (result) {
                        if (result.error || !result.user) {
                            throw new Error(result.message);
                        }
                        ;
                    }
                    ;
                }
                catch (error) {
                    console.log(error);
                    return;
                }
                ;
            }
            ;
            try {
                const result = await _services_custom_http__WEBPACK_IMPORTED_MODULE_2__.CustomHttp.request(_config_config__WEBPACK_IMPORTED_MODULE_0__["default"].host + '/login', 'POST', {
                    'email': email,
                    'password': password
                });
                if (result) {
                    if (result.error || !result.accessToken || !result.refreshToken || !result.fullName || !result.userId) {
                        throw new Error(result.message);
                    }
                    ;
                    _services_auth__WEBPACK_IMPORTED_MODULE_1__.Auth.setTokens(result.accessToken, result.refreshToken);
                    _services_auth__WEBPACK_IMPORTED_MODULE_1__.Auth.setUserInfo({
                        fullName: result.fullName,
                        userId: result.userId,
                        email: email
                    });
                    location.href = '#/choice';
                }
                ;
            }
            catch (error) {
                console.log(error);
            }
            ;
        }
        ;
    }
    ;
}
;


/***/ }),

/***/ "./src/components/result.ts":
/*!**********************************!*\
  !*** ./src/components/result.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Result: () => (/* binding */ Result)
/* harmony export */ });
/* harmony import */ var _services_auth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/auth */ "./src/services/auth.ts");

class Result {
    constructor() {
        const user = _services_auth__WEBPACK_IMPORTED_MODULE_0__.Auth.getUserInfo();
        if (user) {
            const scoreEl = document.querySelector('.result-score');
            if (scoreEl)
                scoreEl.innerText = `${user.score}/${user.total}`;
        }
        ;
    }
    ;
}
;


/***/ }),

/***/ "./src/components/test.ts":
/*!********************************!*\
  !*** ./src/components/test.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Test: () => (/* binding */ Test)
/* harmony export */ });
/* harmony import */ var _config_config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../config/config */ "./config/config.ts");
/* harmony import */ var _services_auth__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../services/auth */ "./src/services/auth.ts");
/* harmony import */ var _services_custom_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/custom-http */ "./src/services/custom-http.ts");



class Test {
    titleEl = null;
    optionsEl = null;
    progressBar = null;
    prevBtnEl = null;
    nextBtnEl = null;
    skipEl = null;
    quiz = null;
    currentQuestionIndex;
    userResult;
    user;
    interval = 0;
    constructor() {
        this.currentQuestionIndex = 1;
        this.userResult = [];
        this.user = _services_auth__WEBPACK_IMPORTED_MODULE_1__.Auth.getUserInfo();
        this.init();
    }
    ;
    async init() {
        if (this.user) {
            try {
                const result = await _services_custom_http__WEBPACK_IMPORTED_MODULE_2__.CustomHttp.request(_config_config__WEBPACK_IMPORTED_MODULE_0__["default"].host + '/tests/' + this.user.dataId);
                if (result) {
                    if (result.error) {
                        throw new Error(result.message);
                    }
                    ;
                    this.quiz = result;
                    this.startQuiz();
                }
                ;
            }
            catch (error) {
                console.log(error);
            }
            ;
        }
        ;
    }
    ;
    startQuiz() {
        if (!this.quiz)
            return;
        const preTitleEl = document.querySelector('.test-pre-title');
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
        }
        ;
        this.prepareProgressBar();
        this.showQuestion();
        const timer = document.querySelector('.test-actions-time-clock');
        if (timer) {
            let seconds = 59;
            this.interval = window.setInterval(() => {
                timer.innerText = seconds.toString();
                seconds--;
                if (seconds === 0) {
                    this.complete();
                }
                ;
            }, 1000);
        }
    }
    ;
    prepareProgressBar() {
        if (!this.quiz)
            return;
        for (let i = 0; i < this.quiz.questions.length; i++) {
            const progressEl = document.createElement('div');
            progressEl.className = 'progress-bar-item' + (i === 0 ? ' active' : '');
            const progressCircleEl = document.createElement('div');
            progressCircleEl.className = 'progress-bar-item-circle';
            const progressTextEl = document.createElement('div');
            progressTextEl.className = 'progress-bar-item-text';
            progressTextEl.innerText = `Вопрос ${i + 1}`;
            progressEl.appendChild(progressCircleEl);
            progressEl.appendChild(progressTextEl);
            if (this.progressBar)
                this.progressBar.appendChild(progressEl);
        }
        ;
    }
    ;
    showQuestion() {
        if (!this.quiz)
            return;
        const that = this;
        const activeQuestion = this.quiz.questions[this.currentQuestionIndex - 1];
        if (!activeQuestion)
            return;
        const chosenOption = this.userResult.find(el => {
            return el.questionId === activeQuestion.id;
        });
        if (this.titleEl && this.optionsEl && this.prevBtnEl && this.nextBtnEl && this.skipEl) {
            this.titleEl.innerHTML = `<span>Вопрос ${this.currentQuestionIndex}:</span> ${activeQuestion.question}`;
            this.optionsEl.innerHTML = '';
            activeQuestion.answers.forEach((answer) => {
                const optionEl = document.createElement('div');
                optionEl.className = 'test-question-option';
                const inputEl = document.createElement('input');
                inputEl.className = 'option-answer';
                inputEl.setAttribute('id', 'answer-' + answer.id);
                inputEl.setAttribute('type', 'radio');
                inputEl.setAttribute('name', 'answer');
                inputEl.setAttribute('value', answer.id.toString());
                if (chosenOption && chosenOption.chosenAnswerId === answer.id) {
                    inputEl.setAttribute('checked', 'checked');
                    if (that.skipEl)
                        that.skipEl.classList.add('disabled');
                }
                ;
                inputEl.addEventListener('change', function () {
                    that.choseAnswer();
                });
                const labelEl = document.createElement('label');
                labelEl.setAttribute('for', 'answer-' + answer.id);
                labelEl.innerText = answer.answer;
                optionEl.appendChild(inputEl);
                optionEl.appendChild(labelEl);
                if (that.optionsEl)
                    that.optionsEl.appendChild(optionEl);
            });
            if (chosenOption && chosenOption.chosenAnswerId) {
                this.nextBtnEl.removeAttribute('disabled');
            }
            else {
                this.nextBtnEl.setAttribute('disabled', 'disabled');
                this.skipEl.classList.remove('disabled');
            }
            ;
            if (this.currentQuestionIndex === this.quiz.questions.length) {
                this.nextBtnEl.innerText = 'Завершить';
                this.skipEl.classList.add('disabled');
            }
            else {
                this.nextBtnEl.innerText = 'Дальше';
            }
            ;
            if (this.currentQuestionIndex > 1) {
                this.prevBtnEl.removeAttribute('disabled');
            }
            else {
                this.prevBtnEl.setAttribute('disabled', 'disabled');
            }
            ;
        }
        ;
    }
    ;
    choseAnswer() {
        if (this.nextBtnEl && this.skipEl) {
            this.nextBtnEl.removeAttribute('disabled');
            this.skipEl.classList.add('disabled');
        }
    }
    ;
    move(action) {
        if (!this.quiz)
            return;
        const chosenAnswer = Array.from(document.querySelectorAll('.option-answer')).find(el => {
            return el.checked;
        });
        const activeQuestion = this.quiz.questions[this.currentQuestionIndex - 1];
        if (!activeQuestion)
            return;
        let chosenAnswerId = null;
        if (chosenAnswer && chosenAnswer.value) {
            chosenAnswerId = Number(chosenAnswer.value);
        }
        ;
        const existingResult = this.userResult.find(el => {
            return el.questionId === activeQuestion.id;
        });
        if (chosenAnswerId) {
            if (existingResult) {
                existingResult.chosenAnswerId = chosenAnswerId;
            }
            else {
                this.userResult.push({
                    questionId: activeQuestion.id,
                    chosenAnswerId: chosenAnswerId
                });
            }
            ;
        }
        ;
        if (action === 'next' || action === 'skip') {
            this.currentQuestionIndex++;
        }
        else {
            this.currentQuestionIndex--;
        }
        ;
        if (this.currentQuestionIndex > this.quiz.questions.length) {
            this.complete();
            return;
        }
        ;
        if (this.progressBar) {
            Array.from(this.progressBar.children).forEach((item, index) => {
                item.classList.remove('complete');
                item.classList.remove('active');
                if (index + 1 === this.currentQuestionIndex) {
                    item.classList.add('active');
                }
                else if (index + 1 < this.currentQuestionIndex) {
                    item.classList.add('complete');
                }
            });
        }
        ;
        this.showQuestion();
    }
    ;
    async complete() {
        clearInterval(this.interval);
        if (!this.user)
            return;
        try {
            const result = await _services_custom_http__WEBPACK_IMPORTED_MODULE_2__.CustomHttp.request(_config_config__WEBPACK_IMPORTED_MODULE_0__["default"].host + '/tests/' + this.user.dataId + '/pass', 'POST', {
                userId: this.user.userId,
                results: this.userResult
            });
            if (result) {
                if (result.error !== undefined) {
                    throw new Error(result.message);
                }
                ;
                this.user.score = result.score;
                this.user.total = result.total;
                _services_auth__WEBPACK_IMPORTED_MODULE_1__.Auth.setUserInfo(this.user);
                location.href = '#/result';
            }
            ;
        }
        catch (error) {
            console.log(error);
        }
        ;
    }
    ;
}
;


/***/ }),

/***/ "./src/router.ts":
/*!***********************!*\
  !*** ./src/router.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Router: () => (/* binding */ Router)
/* harmony export */ });
/* harmony import */ var _components_form__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./components/form */ "./src/components/form.ts");
/* harmony import */ var _components_choice__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/choice */ "./src/components/choice.ts");
/* harmony import */ var _components_test__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/test */ "./src/components/test.ts");
/* harmony import */ var _components_result__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/result */ "./src/components/result.ts");
/* harmony import */ var _components_answers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/answers */ "./src/components/answers.ts");
/* harmony import */ var _services_auth__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./services/auth */ "./src/services/auth.ts");






class Router {
    contentEl;
    stylesEl;
    titleEl;
    profileEl;
    profileUserEl;
    routes;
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
                    new _components_form__WEBPACK_IMPORTED_MODULE_0__.Form('signup');
                }
            },
            {
                route: '#/login',
                title: 'Вход в систему',
                template: 'templates/login.html',
                styles: 'styles/form.css',
                load: () => {
                    new _components_form__WEBPACK_IMPORTED_MODULE_0__.Form('login');
                }
            },
            {
                route: '#/choice',
                title: 'Выбор теста',
                template: 'templates/choice.html',
                styles: 'styles/choice.css',
                load: () => {
                    new _components_choice__WEBPACK_IMPORTED_MODULE_1__.Choice();
                }
            },
            {
                route: '#/test',
                title: 'Прохождение теста',
                template: 'templates/test.html',
                styles: 'styles/test.css',
                load: () => {
                    new _components_test__WEBPACK_IMPORTED_MODULE_2__.Test();
                }
            },
            {
                route: '#/result',
                title: 'Результат',
                template: 'templates/result.html',
                styles: 'styles/result.css',
                load: () => {
                    new _components_result__WEBPACK_IMPORTED_MODULE_3__.Result();
                }
            },
            {
                route: '#/answers',
                title: 'Ответы',
                template: 'templates/answers.html',
                styles: 'styles/answers.css',
                load: () => {
                    new _components_answers__WEBPACK_IMPORTED_MODULE_4__.Answers();
                }
            },
        ];
    }
    ;
    async openRoute() {
        if (location.hash === '#/logout') {
            const result = await _services_auth__WEBPACK_IMPORTED_MODULE_5__.Auth.logout();
            if (result) {
                location.href = '#/';
                return;
            }
            return;
        }
        ;
        const newRoute = this.routes.find(item => { return item.route === location.hash; });
        if (!newRoute) {
            location.href = '#/';
            return;
        }
        ;
        if (!this.contentEl || !this.stylesEl || !this.titleEl || !this.profileEl || !this.profileUserEl)
            return;
        this.contentEl.innerHTML = await fetch(newRoute.template).then(response => response.text());
        this.stylesEl.setAttribute('href', newRoute.styles);
        this.titleEl.innerText = newRoute.title;
        const userInfo = _services_auth__WEBPACK_IMPORTED_MODULE_5__.Auth.getUserInfo();
        const accessToken = localStorage.getItem('accessToken');
        if (userInfo && accessToken) {
            this.profileEl.style.display = 'flex';
            this.profileUserEl.innerText = userInfo.fullName;
        }
        else {
            this.profileEl.style.display = 'none';
        }
        newRoute.load();
    }
    ;
}


/***/ }),

/***/ "./src/services/auth.ts":
/*!******************************!*\
  !*** ./src/services/auth.ts ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Auth: () => (/* binding */ Auth)
/* harmony export */ });
/* harmony import */ var _config_config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../config/config */ "./config/config.ts");

class Auth {
    static accessTokenKey = 'accessToken';
    static refreshTokenKey = 'refreshToken';
    static userInfoKey = 'userInfo';
    static async processUnauthorizedResponse() {
        const refreshToken = localStorage.getItem(this.refreshTokenKey);
        if (refreshToken) {
            const response = await fetch(_config_config__WEBPACK_IMPORTED_MODULE_0__["default"].host + '/refresh', {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({ refreshToken: refreshToken })
            });
            if (response && response.status === 200) {
                const result = await response.json();
                if (result && !result.error && result.accessToken && result.refreshToken) {
                    this.setTokens(result.accessToken, result.refreshToken);
                    return true;
                }
                ;
            }
            else {
                this.removeTokens();
                location.href = '#/';
                return false;
            }
            ;
        }
        ;
        return false;
    }
    ;
    static async logout() {
        const refreshToken = localStorage.getItem(this.refreshTokenKey);
        if (refreshToken) {
            const response = await fetch(_config_config__WEBPACK_IMPORTED_MODULE_0__["default"].host + '/logout', {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({ refreshToken: refreshToken })
            });
            if (response && response.status === 200) {
                const result = await response.json();
                if (result && !result.error) {
                    this.removeTokens();
                    localStorage.removeItem(this.userInfoKey);
                    return true;
                }
                ;
            }
            ;
        }
        ;
        return false;
    }
    ;
    static setTokens(accessToken, refreshToken) {
        localStorage.setItem(this.accessTokenKey, accessToken);
        localStorage.setItem(this.refreshTokenKey, refreshToken);
    }
    ;
    static removeTokens() {
        localStorage.removeItem(this.accessTokenKey);
        localStorage.removeItem(this.refreshTokenKey);
    }
    ;
    static setUserInfo(info) {
        localStorage.setItem(this.userInfoKey, JSON.stringify(info));
    }
    ;
    static getUserInfo() {
        const userInfo = localStorage.getItem(this.userInfoKey);
        if (userInfo) {
            return JSON.parse(userInfo);
        }
        ;
        return null;
    }
    ;
}


/***/ }),

/***/ "./src/services/custom-http.ts":
/*!*************************************!*\
  !*** ./src/services/custom-http.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CustomHttp: () => (/* binding */ CustomHttp)
/* harmony export */ });
/* harmony import */ var _auth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth */ "./src/services/auth.ts");

class CustomHttp {
    static async request(url, method = 'GET', body = null) {
        const params = {
            method: method,
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
            }
        };
        let token = localStorage.getItem('accessToken');
        if (token) {
            params.headers['x-access-token'] = token;
        }
        ;
        if (body) {
            params.body = JSON.stringify(body);
        }
        ;
        const response = await fetch(url, params);
        if (response.status < 200 || response.status >= 300) {
            if (response.status === 401) {
                const result = await _auth__WEBPACK_IMPORTED_MODULE_0__.Auth.processUnauthorizedResponse();
                if (result) {
                    return await this.request(url, method, body);
                }
                else {
                    return null;
                }
            }
            throw new Error(response.statusText);
        }
        ;
        return await response.json();
    }
}


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!********************!*\
  !*** ./src/app.ts ***!
  \********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./router */ "./src/router.ts");

class App {
    router;
    constructor() {
        this.router = new _router__WEBPACK_IMPORTED_MODULE_0__.Router();
        window.addEventListener('DOMContentLoaded', this.handleRouteChanging.bind(this));
        window.addEventListener('popstate', this.handleRouteChanging.bind(this));
    }
    ;
    handleRouteChanging() {
        this.router.openRoute();
    }
    ;
}
(new App());

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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M0IsTUFBTSxDQUFDLGdCQUFnQixDQUFDLGtCQUFrQixFQUFFLElBQUksQ0FBQyxtQkFBbUIsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQztRQUNqRixNQUFNLENBQUMsZ0JBQWdCLENBQUMsVUFBVSxFQUFFLElBQUksQ0FBQyxtQkFBbUIsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQztJQUM3RSxDQUFDO0lBQUEsQ0FBQztJQUNNLG1CQUFtQjtRQUN2QixJQUFJLENBQUMsTUFBTSxDQUFDLFNBQVMsRUFBRSxDQUFDO0lBQzVCLENBQUM7SUFBQSxDQUFDO0NBQ0w7QUFFRCxDQUFDLElBQUksR0FBRyxFQUFFLENBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3F1aXovLi9jb25maWcvY29uZmlnLnRzIiwid2VicGFjazovL3F1aXovLi9zcmMvY29tcG9uZW50cy9hbnN3ZXJzLnRzIiwid2VicGFjazovL3F1aXovLi9zcmMvY29tcG9uZW50cy9jaG9pY2UudHMiLCJ3ZWJwYWNrOi8vcXVpei8uL3NyYy9jb21wb25lbnRzL2Zvcm0udHMiLCJ3ZWJwYWNrOi8vcXVpei8uL3NyYy9jb21wb25lbnRzL3Jlc3VsdC50cyIsIndlYnBhY2s6Ly9xdWl6Ly4vc3JjL2NvbXBvbmVudHMvdGVzdC50cyIsIndlYnBhY2s6Ly9xdWl6Ly4vc3JjL3JvdXRlci50cyIsIndlYnBhY2s6Ly9xdWl6Ly4vc3JjL3NlcnZpY2VzL2F1dGgudHMiLCJ3ZWJwYWNrOi8vcXVpei8uL3NyYy9zZXJ2aWNlcy9jdXN0b20taHR0cC50cyIsIndlYnBhY2s6Ly9xdWl6L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL3F1aXovd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL3F1aXovd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9xdWl6L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vcXVpei8uL3NyYy9hcHAudHMiXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGRlZmF1bHQge1xyXG4gICAgaG9zdDogJ2h0dHA6Ly9sb2NhbGhvc3Q6MzAwMC9hcGknXHJcbn0iLCJpbXBvcnQgY29uZmlnIGZyb20gXCIuLi8uLi9jb25maWcvY29uZmlnXCI7XHJcbmltcG9ydCB7IEF1dGggfSBmcm9tIFwiLi4vc2VydmljZXMvYXV0aFwiO1xyXG5pbXBvcnQgeyBDdXN0b21IdHRwIH0gZnJvbSBcIi4uL3NlcnZpY2VzL2N1c3RvbS1odHRwXCI7XHJcbmltcG9ydCB7IERlZmF1bHRSZXNwb25zZVR5cGUgfSBmcm9tIFwiLi4vdHlwZXMvZGVmYXVsdC1yZXNwb25zZS50eXBlXCI7XHJcbmltcG9ydCB7IFJlc3VsdFF1aXpUeXBlIH0gZnJvbSBcIi4uL3R5cGVzL3Jlc3VsdC1xdWl6LnR5cGVcIjtcclxuaW1wb3J0IHsgVXNlckluZm9UeXBlIH0gZnJvbSBcIi4uL3R5cGVzL3VzZXItaW5mby50eXBlXCI7XHJcblxyXG5leHBvcnQgY2xhc3MgQW5zd2VycyB7XHJcbiAgICBwcml2YXRlIGFuc3dlckJveEVsOiBIVE1MRWxlbWVudCB8IG51bGw7XHJcbiAgICBwcml2YXRlIHF1aXo6IFJlc3VsdFF1aXpUeXBlIHwgbnVsbDtcclxuICAgIHByaXZhdGUgdXNlcjogVXNlckluZm9UeXBlIHwgbnVsbDtcclxuXHJcbiAgICBjb25zdHJ1Y3RvcigpIHtcclxuICAgICAgICB0aGlzLnF1aXogPSBudWxsO1xyXG4gICAgICAgIHRoaXMuYW5zd2VyQm94RWwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuYW5zd2Vycy1ib3gnKTtcclxuICAgICAgICB0aGlzLnVzZXIgPSBBdXRoLmdldFVzZXJJbmZvKCk7XHJcbiAgICAgICAgdGhpcy5pbml0KCk7XHJcbiAgICB9O1xyXG5cclxuICAgIGFzeW5jIGluaXQoKSB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnVzZXIpIHJldHVybjtcclxuICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICBjb25zdCByZXN1bHQ6IFJlc3VsdFF1aXpUeXBlIHwgRGVmYXVsdFJlc3BvbnNlVHlwZSA9XHJcbiAgICAgICAgICAgICAgICBhd2FpdCBDdXN0b21IdHRwLnJlcXVlc3QoY29uZmlnLmhvc3QgKyAnL3Rlc3RzLycgKyB0aGlzLnVzZXIuZGF0YUlkICsgJy9yZXN1bHQvZGV0YWlscz91c2VySWQ9JyArIHRoaXMudXNlci51c2VySWQpO1xyXG4gICAgICAgICAgICBpZiAocmVzdWx0KSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoKHJlc3VsdCBhcyBEZWZhdWx0UmVzcG9uc2VUeXBlKS5lcnJvciAhPT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKChyZXN1bHQgYXMgRGVmYXVsdFJlc3BvbnNlVHlwZSkubWVzc2FnZSk7XHJcbiAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgdGhpcy5xdWl6ID0gcmVzdWx0IGFzIFJlc3VsdFF1aXpUeXBlO1xyXG4gICAgICAgICAgICAgICAgY29uc3QgYnJlYWRDcnVtYnNFbDogSFRNTEVsZW1lbnQgfCBudWxsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmFuc3dlcnMtYnJlYWQtY3J1bWJzLWN1cnJlbnQnKTtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHVzZXJFbDogSFRNTEVsZW1lbnQgfCBudWxsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmFuc3dlcnMtdXNlcicpO1xyXG4gICAgICAgICAgICAgICAgaWYgKGJyZWFkQ3J1bWJzRWwgJiYgdXNlckVsKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgYnJlYWRDcnVtYnNFbC5pbm5lclRleHQgPSB0aGlzLnF1aXoudGVzdC5uYW1lO1xyXG4gICAgICAgICAgICAgICAgICAgIHVzZXJFbC5pbm5lclRleHQgPSBgJHt0aGlzLnVzZXIuZnVsbE5hbWV9LCAke3RoaXMudXNlci5lbWFpbH1gO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgdGhpcy5zaG93QW5zd2VycygpO1xyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGVycm9yKTtcclxuICAgICAgICB9O1xyXG4gICAgfTtcclxuICAgIHNob3dBbnN3ZXJzKCkge1xyXG4gICAgICAgIGlmICh0aGlzLnF1aXogJiYgdGhpcy5hbnN3ZXJCb3hFbCkge1xyXG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMucXVpei50ZXN0LnF1ZXN0aW9ucy5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcXVlc3Rpb25UaXRsZUVsOiBIVE1MRWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xyXG4gICAgICAgICAgICAgICAgcXVlc3Rpb25UaXRsZUVsLmNsYXNzTmFtZSA9ICdhbnN3ZXJzLWFuc3dlcic7XHJcbiAgICAgICAgICAgICAgICBxdWVzdGlvblRpdGxlRWwuaW5uZXJIVE1MID0gYDxzcGFuPtCS0L7Qv9GA0L7RgSAke2kgKyAxfTo8L3NwYW4+ICR7dGhpcy5xdWl6LnRlc3QucXVlc3Rpb25zW2ldIS5xdWVzdGlvbn1gO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5hbnN3ZXJCb3hFbC5hcHBlbmRDaGlsZChxdWVzdGlvblRpdGxlRWwpO1xyXG4gICAgICAgICAgICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCB0aGlzLnF1aXoudGVzdC5xdWVzdGlvbnNbaV0hLmFuc3dlcnMubGVuZ3RoOyBqKyspIHtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCBhbnN3ZXJFbDogSFRNTEVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgICAgICAgICAgICAgICBhbnN3ZXJFbC5jbGFzc05hbWUgPSAnYW5zd2Vycy11c2VyLWFuc3dlcic7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMucXVpei50ZXN0LnF1ZXN0aW9uc1tpXSEuYW5zd2Vyc1tqXSEuY29ycmVjdCAhPT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmICh0aGlzLnF1aXoudGVzdC5xdWVzdGlvbnNbaV0hLmFuc3dlcnNbal0hLmNvcnJlY3QpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFuc3dlckVsLmNsYXNzTGlzdC5hZGQoJ2NvcnJlY3QnKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFuc3dlckVsLmNsYXNzTGlzdC5hZGQoJ3VuY29ycmVjdCcpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICAgICAgYW5zd2VyRWwuaW5uZXJUZXh0ID0gdGhpcy5xdWl6LnRlc3QucXVlc3Rpb25zW2ldIS5hbnN3ZXJzW2pdIS5hbnN3ZXI7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5hbnN3ZXJCb3hFbC5hcHBlbmRDaGlsZChhbnN3ZXJFbCk7XHJcbiAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgIH07XHJcbiAgICB9O1xyXG59O1xyXG4iLCJpbXBvcnQgY29uZmlnIGZyb20gXCIuLi8uLi9jb25maWcvY29uZmlnXCI7XHJcbmltcG9ydCB7IEF1dGggfSBmcm9tIFwiLi4vc2VydmljZXMvYXV0aFwiO1xyXG5pbXBvcnQgeyBDdXN0b21IdHRwIH0gZnJvbSBcIi4uL3NlcnZpY2VzL2N1c3RvbS1odHRwXCI7XHJcbmltcG9ydCB7IERlZmF1bHRSZXNwb25zZVR5cGUgfSBmcm9tIFwiLi4vdHlwZXMvZGVmYXVsdC1yZXNwb25zZS50eXBlXCI7XHJcbmltcG9ydCB7IFF1aXpMaXN0VHlwZSB9IGZyb20gXCIuLi90eXBlcy9xdWl6LWxpc3QudHlwZVwiO1xyXG5pbXBvcnQgeyBUZXN0UmVzdWx0c1R5cGUgfSBmcm9tIFwiLi4vdHlwZXMvdGVzdC1yZXN1bHRzLnR5cGVcIjtcclxuaW1wb3J0IHsgVXNlckluZm9UeXBlIH0gZnJvbSBcIi4uL3R5cGVzL3VzZXItaW5mby50eXBlXCI7XHJcblxyXG5leHBvcnQgY2xhc3MgQ2hvaWNlIHtcclxuICAgIHByaXZhdGUgcXVpenplczogUXVpekxpc3RUeXBlW10gPSBbXTtcclxuICAgIHByaXZhdGUgdGVzdFJlc3VsdHM6IFRlc3RSZXN1bHRzVHlwZVtdIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIHVzZXI6IFVzZXJJbmZvVHlwZSB8IG51bGwgPSBudWxsO1xyXG5cclxuICAgIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgICAgIHRoaXMudXNlciA9IEF1dGguZ2V0VXNlckluZm8oKTtcclxuICAgICAgICB0aGlzLmluaXQoKTtcclxuICAgIH07XHJcblxyXG4gICAgcHJpdmF0ZSBhc3luYyBpbml0KCk6IFByb21pc2U8dm9pZD4ge1xyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgIHRoaXMucXVpenplcyA9IGF3YWl0IEN1c3RvbUh0dHAucmVxdWVzdChjb25maWcuaG9zdCArICcvdGVzdHMnKTtcclxuICAgICAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhlcnJvcik7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9O1xyXG4gICAgICAgIGlmICh0aGlzLnVzZXIpIHtcclxuICAgICAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHJlc3VsdDogVGVzdFJlc3VsdHNUeXBlW10gfCBEZWZhdWx0UmVzcG9uc2VUeXBlID1cclxuICAgICAgICAgICAgICAgICAgICBhd2FpdCBDdXN0b21IdHRwLnJlcXVlc3QoY29uZmlnLmhvc3QgKyAnL3Rlc3RzL3Jlc3VsdHM/dXNlcklkPScgKyB0aGlzLnVzZXIudXNlcklkKTtcclxuICAgICAgICAgICAgICAgIGlmIChyZXN1bHQpIHtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoKHJlc3VsdCBhcyBEZWZhdWx0UmVzcG9uc2VUeXBlKS5lcnJvciAhPT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcigocmVzdWx0IGFzIERlZmF1bHRSZXNwb25zZVR5cGUpLm1lc3NhZ2UpO1xyXG4gICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy50ZXN0UmVzdWx0cyA9IHJlc3VsdCBhcyBUZXN0UmVzdWx0c1R5cGVbXTtcclxuICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhlcnJvcik7XHJcbiAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgIH07XHJcbiAgICAgICAgfTtcclxuICAgICAgICB0aGlzLnByb2Nlc3NRdWl6emVzKCk7XHJcbiAgICB9O1xyXG5cclxuICAgIHByaXZhdGUgcHJvY2Vzc1F1aXp6ZXMoKTogdm9pZCB7XHJcbiAgICAgICAgY29uc3QgY29udGVudEVsOiBIVE1MRWxlbWVudCB8IG51bGwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuY2hvaWNlLWNvbnRlbnQnKTtcclxuICAgICAgICBpZiAodGhpcy5xdWl6emVzICYmIHRoaXMucXVpenplcy5sZW5ndGggPiAwICYmIGNvbnRlbnRFbCkge1xyXG4gICAgICAgICAgICBjb25zdCB0aGF0OiBDaG9pY2UgPSB0aGlzO1xyXG4gICAgICAgICAgICB0aGlzLnF1aXp6ZXMuZm9yRWFjaCgocXVpejogUXVpekxpc3RUeXBlKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBjaG9pc2VFbDogSFRNTEVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgICAgICAgICAgIGNob2lzZUVsLmNsYXNzTmFtZSA9ICdjaG9pY2Utb3B0aW9uJztcclxuICAgICAgICAgICAgICAgIGNob2lzZUVsLnNldEF0dHJpYnV0ZSgnZGF0YS1pZCcsIHF1aXouaWQudG9TdHJpbmcoKSk7XHJcbiAgICAgICAgICAgICAgICBjaG9pc2VFbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGZ1bmN0aW9uICgpIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGF0LmNob29zZVF1aXoodGhpcyk7XHJcbiAgICAgICAgICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgICAgICAgICBjb25zdCBjaG9pY2VUZXh0RWw6IEhUTUxFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XHJcbiAgICAgICAgICAgICAgICBjaG9pY2VUZXh0RWwuY2xhc3NOYW1lID0gJ2Nob2ljZS1vcHRpb24tdGV4dCc7XHJcbiAgICAgICAgICAgICAgICBjaG9pY2VUZXh0RWwuaW5uZXJUZXh0ID0gcXVpei5uYW1lO1xyXG5cclxuICAgICAgICAgICAgICAgIGNvbnN0IGNob2lzZUFycm93RWw6IEhUTUxFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XHJcbiAgICAgICAgICAgICAgICBjaG9pc2VBcnJvd0VsLmNsYXNzTmFtZSA9ICdjaG9pY2Utb3B0aW9uLWFycm93JztcclxuXHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy50ZXN0UmVzdWx0cykge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHJlc3VsdDogVGVzdFJlc3VsdHNUeXBlIHwgdW5kZWZpbmVkID0gdGhpcy50ZXN0UmVzdWx0cy5maW5kKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAoaXRlbTogVGVzdFJlc3VsdHNUeXBlKSA9PiBpdGVtLnRlc3RJZCA9PT0gcXVpei5pZCk7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKHJlc3VsdCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBjaG9pY2VSZXN1bHRFbDogSFRNTEVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY2hvaWNlUmVzdWx0RWwuY2xhc3NOYW1lID0gJ2Nob2ljZS1vcHRpb24tcmVzdWx0JztcclxuICAgICAgICAgICAgICAgICAgICAgICAgY2hvaWNlUmVzdWx0RWwuaW5uZXJIVE1MID0gYDxkaXY+0KDQtdC30YPQu9GM0YLQsNGCPC9kaXY+PGRpdj4ke3Jlc3VsdC5zY29yZX0vJHtyZXN1bHQudG90YWx9PC9kaXY+YDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY2hvaXNlRWwuYXBwZW5kQ2hpbGQoY2hvaWNlUmVzdWx0RWwpO1xyXG4gICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICB9O1xyXG5cclxuICAgICAgICAgICAgICAgIGNvbnN0IGNob2lzZUFycm93SW1nRWw6IEhUTUxFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJyk7XHJcbiAgICAgICAgICAgICAgICBjaG9pc2VBcnJvd0ltZ0VsLnNldEF0dHJpYnV0ZSgnc3JjJywgJy4vaW1hZ2VzL2Fycm93LnN2ZycpO1xyXG4gICAgICAgICAgICAgICAgY2hvaXNlQXJyb3dJbWdFbC5zZXRBdHRyaWJ1dGUoJ2FsdCcsICdBcnJvdyB0byByaWdodCcpO1xyXG5cclxuICAgICAgICAgICAgICAgIGNob2lzZUFycm93RWwuYXBwZW5kQ2hpbGQoY2hvaXNlQXJyb3dJbWdFbCk7XHJcbiAgICAgICAgICAgICAgICBjaG9pc2VFbC5hcHBlbmRDaGlsZChjaG9pY2VUZXh0RWwpO1xyXG4gICAgICAgICAgICAgICAgY2hvaXNlRWwuYXBwZW5kQ2hpbGQoY2hvaXNlQXJyb3dFbCk7XHJcbiAgICAgICAgICAgICAgICBjb250ZW50RWwuYXBwZW5kQ2hpbGQoY2hvaXNlRWwpO1xyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICB9O1xyXG4gICAgfTtcclxuXHJcbiAgICBwcml2YXRlIGNob29zZVF1aXooZWxlbWVudDogSFRNTEVsZW1lbnQpOiB2b2lkIHtcclxuICAgICAgICBjb25zdCBkYXRhSWQ6IHN0cmluZyB8IG51bGwgPSBlbGVtZW50LmdldEF0dHJpYnV0ZSgnZGF0YS1pZCcpO1xyXG4gICAgICAgIGlmIChkYXRhSWQpIHtcclxuICAgICAgICAgICAgY29uc3QgdXNlcjogVXNlckluZm9UeXBlIHwgbnVsbCA9IEF1dGguZ2V0VXNlckluZm8oKTtcclxuICAgICAgICAgICAgaWYgKHVzZXIpIHtcclxuICAgICAgICAgICAgICAgIHVzZXIuZGF0YUlkID0gK2RhdGFJZDtcclxuICAgICAgICAgICAgICAgIEF1dGguc2V0VXNlckluZm8odXNlcik7XHJcbiAgICAgICAgICAgICAgICBsb2NhdGlvbi5ocmVmID0gJyMvdGVzdCc7XHJcbiAgICAgICAgICAgIH07XHJcbiAgICAgICAgfTtcclxuICAgIH07XHJcbn07XHJcbiIsImltcG9ydCBjb25maWcgZnJvbSBcIi4uLy4uL2NvbmZpZy9jb25maWdcIjtcclxuaW1wb3J0IHsgQXV0aCB9IGZyb20gXCIuLi9zZXJ2aWNlcy9hdXRoXCI7XHJcbmltcG9ydCB7IEN1c3RvbUh0dHAgfSBmcm9tIFwiLi4vc2VydmljZXMvY3VzdG9tLWh0dHBcIjtcclxuaW1wb3J0IHsgRm9ybUZpZWxkVHlwZSB9IGZyb20gXCIuLi90eXBlcy9mb3JtLWZpZWxkLnR5cGVcIjtcclxuaW1wb3J0IHsgTG9naW5SZXNwb25zZVR5cGUgfSBmcm9tIFwiLi4vdHlwZXMvbG9naW4tcmVzcG9uc2UudHlwZVwiO1xyXG5pbXBvcnQgeyBTaWdudXBSZXNwb25zZVR5cGUgfSBmcm9tIFwiLi4vdHlwZXMvc2lnbnVwLXJlc3BvbnNlLnR5cGVcIjtcclxuXHJcbmV4cG9ydCBjbGFzcyBGb3JtIHtcclxuICAgIHByaXZhdGUgYWdyZWVFbGVtZW50OiBIVE1MSW5wdXRFbGVtZW50IHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIHByb2Nlc3NFbGVtZW50OiBIVE1MRWxlbWVudCB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBmb3JtRWxlbWVudDogSFRNTEVsZW1lbnQgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgcGFnZTogJ3NpZ251cCcgfCAnbG9naW4nID0gJ3NpZ251cCc7XHJcbiAgICBwcml2YXRlIGZpZWxkczogRm9ybUZpZWxkVHlwZVtdID0gW107XHJcblxyXG4gICAgY29uc3RydWN0b3IocGFnZTogJ3NpZ251cCcgfCAnbG9naW4nKSB7XHJcbiAgICAgICAgY29uc3QgYWNjZXNzVG9rZW46IHN0cmluZyB8IG51bGwgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbShBdXRoLmFjY2Vzc1Rva2VuS2V5KTtcclxuICAgICAgICBpZiAoYWNjZXNzVG9rZW4pIHtcclxuICAgICAgICAgICAgbG9jYXRpb24uaHJlZiA9ICcjL2Nob2ljZSc7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9O1xyXG4gICAgICAgIHRoaXMucGFnZSA9IHBhZ2U7XHJcbiAgICAgICAgY29uc3QgdGhhdDogRm9ybSA9IHRoaXM7XHJcbiAgICAgICAgdGhpcy5maWVsZHMgPSBbXHJcbiAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgIG5hbWU6ICdlbWFpbCcsXHJcbiAgICAgICAgICAgICAgICBlbGVtZW50OiBudWxsLFxyXG4gICAgICAgICAgICAgICAgcmVnZXg6IC9eKChbXjw+KClbXFxdXFxcXC4sOzpcXHNAXFxcIl0rKFxcLltePD4oKVtcXF1cXFxcLiw7Olxcc0BcXFwiXSspKil8KFxcXCIuK1xcXCIpKUAoKFxcW1swLTldezEsM31cXC5bMC05XXsxLDN9XFwuWzAtOV17MSwzfVxcLlswLTldezEsM31cXF0pfCgoW2EtekEtWlxcLTAtOV0rXFwuKStbYS16QS1aXXsyLH0pKSQvLFxyXG4gICAgICAgICAgICAgICAgdmFsaWQ6IGZhbHNlXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgIG5hbWU6ICdwYXNzd29yZCcsXHJcbiAgICAgICAgICAgICAgICBlbGVtZW50OiBudWxsLFxyXG4gICAgICAgICAgICAgICAgcmVnZXg6IC9eKD89LipcXGQpKD89LipbYS16XSkoPz0uKltBLVpdKVthLXpBLVowLTldezYsfSQvLFxyXG4gICAgICAgICAgICAgICAgdmFsaWQ6IGZhbHNlXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICBdO1xyXG4gICAgICAgIGlmICh0aGlzLnBhZ2UgPT09ICdzaWdudXAnKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZmllbGRzLnVuc2hpZnQoXHJcbiAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgbmFtZTogJ2ZpcnN0TmFtZScsXHJcbiAgICAgICAgICAgICAgICAgICAgZWxlbWVudDogbnVsbCxcclxuICAgICAgICAgICAgICAgICAgICByZWdleDogL15b0JAt0K9dW9CwLdGPXStcXHMqJC8sXHJcbiAgICAgICAgICAgICAgICAgICAgdmFsaWQ6IGZhbHNlXHJcbiAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgIG5hbWU6ICdsYXN0TmFtZScsXHJcbiAgICAgICAgICAgICAgICAgICAgZWxlbWVudDogbnVsbCxcclxuICAgICAgICAgICAgICAgICAgICByZWdleDogL15b0JAt0K9dW9CwLdGPXStcXHMqJC8sXHJcbiAgICAgICAgICAgICAgICAgICAgdmFsaWQ6IGZhbHNlXHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIHRoaXMuYWdyZWVFbGVtZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FncmVlJykgYXMgSFRNTElucHV0RWxlbWVudDtcclxuICAgICAgICAgICAgaWYgKHRoaXMuYWdyZWVFbGVtZW50KVxyXG4gICAgICAgICAgICAgICAgdGhpcy5hZ3JlZUVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgZnVuY3Rpb24gKCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoYXQudmFsaWRhdGVGb3JtKCk7XHJcbiAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICB9O1xyXG4gICAgICAgIHRoaXMuZmllbGRzLmZvckVhY2goKGl0ZW06IEZvcm1GaWVsZFR5cGUpID0+IHtcclxuICAgICAgICAgICAgaXRlbS5lbGVtZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaXRlbS5uYW1lKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xyXG4gICAgICAgICAgICBpZiAoaXRlbS5lbGVtZW50KVxyXG4gICAgICAgICAgICAgICAgaXRlbS5lbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIGZ1bmN0aW9uICgpIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGF0LnZhbGlkYXRlRmllbGQoaXRlbSwgdGhpcyk7XHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIHRoaXMuZm9ybUVsZW1lbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuZm9ybScpO1xyXG4gICAgICAgIGlmICh0aGlzLmZvcm1FbGVtZW50KVxyXG4gICAgICAgICAgICB0aGlzLmZvcm1FbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3N1Ym1pdCcsIGZ1bmN0aW9uIChlKSB7XHJcbiAgICAgICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgICAgICAgICAgICB0aGF0LnByb2Nlc3NGb3JtKCk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIHRoaXMucHJvY2Vzc0VsZW1lbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuZm9ybS1idG4nKTtcclxuICAgIH07XHJcblxyXG4gICAgcHJpdmF0ZSB2YWxpZGF0ZUZpZWxkKGZpZWxkOiBGb3JtRmllbGRUeXBlLCBlbGVtZW50OiBIVE1MSW5wdXRFbGVtZW50KTogdm9pZCB7XHJcbiAgICAgICAgaWYgKGVsZW1lbnQucGFyZW50Tm9kZSkge1xyXG4gICAgICAgICAgICBpZiAoIWVsZW1lbnQudmFsdWUgfHwgIWVsZW1lbnQudmFsdWUubWF0Y2goZmllbGQucmVnZXgpKSB7XHJcbiAgICAgICAgICAgICAgICAoZWxlbWVudC5wYXJlbnROb2RlIGFzIEhUTUxFbGVtZW50KS5zdHlsZS5ib3JkZXJDb2xvciA9ICdyZWQnO1xyXG4gICAgICAgICAgICAgICAgZmllbGQudmFsaWQgPSBmYWxzZTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIChlbGVtZW50LnBhcmVudE5vZGUgYXMgSFRNTEVsZW1lbnQpLnJlbW92ZUF0dHJpYnV0ZSgnc3R5bGUnKTtcclxuICAgICAgICAgICAgICAgIGZpZWxkLnZhbGlkID0gdHJ1ZTtcclxuICAgICAgICAgICAgfTtcclxuICAgICAgICB9O1xyXG4gICAgICAgIHRoaXMudmFsaWRhdGVGb3JtKCk7XHJcbiAgICB9O1xyXG5cclxuICAgIHByaXZhdGUgdmFsaWRhdGVGb3JtKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIGlmICh0aGlzLmFncmVlRWxlbWVudCAmJiB0aGlzLnByb2Nlc3NFbGVtZW50KSB7XHJcbiAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgIHRoaXMuYWdyZWVFbGVtZW50XHJcbiAgICAgICAgICAgICAgICAgICAgPyB0aGlzLmZpZWxkcy5ldmVyeShpdGVtID0+IGl0ZW0udmFsaWQpXHJcbiAgICAgICAgICAgICAgICAgICAgJiYgdGhpcy5hZ3JlZUVsZW1lbnQuY2hlY2tlZFxyXG4gICAgICAgICAgICAgICAgICAgIDogdGhpcy5maWVsZHMuZXZlcnkoaXRlbSA9PiBpdGVtLnZhbGlkKVxyXG4gICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgIHRoaXMucHJvY2Vzc0VsZW1lbnQucmVtb3ZlQXR0cmlidXRlKCdkaXNhYmxlZCcpO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnByb2Nlc3NFbGVtZW50LnNldEF0dHJpYnV0ZSgnZGlzYWJsZWQnLCAnZGlzYWJsZWQnKTtcclxuICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICAgICAgfTtcclxuICAgICAgICB9O1xyXG4gICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgIH07XHJcbiAgICBwcml2YXRlIGFzeW5jIHByb2Nlc3NGb3JtKCk6IFByb21pc2U8dm9pZD4ge1xyXG4gICAgICAgIGlmICh0aGlzLnZhbGlkYXRlRm9ybSgpKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGVtYWlsOiBzdHJpbmcgfCB1bmRlZmluZWQgPSB0aGlzLmZpZWxkcy5maW5kKGl0ZW0gPT4gaXRlbS5uYW1lID09PSAnZW1haWwnKT8uZWxlbWVudD8udmFsdWU7XHJcbiAgICAgICAgICAgIGNvbnN0IHBhc3N3b3JkOiBzdHJpbmcgfCB1bmRlZmluZWQgPSB0aGlzLmZpZWxkcy5maW5kKGl0ZW0gPT4gaXRlbS5uYW1lID09PSAncGFzc3dvcmQnKT8uZWxlbWVudD8udmFsdWU7XHJcbiAgICAgICAgICAgIGlmICh0aGlzLnBhZ2UgPT09ICdzaWdudXAnKSB7XHJcbiAgICAgICAgICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHJlc3VsdDogU2lnbnVwUmVzcG9uc2VUeXBlID0gYXdhaXQgQ3VzdG9tSHR0cC5yZXF1ZXN0KGNvbmZpZy5ob3N0ICsgJy9zaWdudXAnLCAnUE9TVCcsIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgJ25hbWUnOiB0aGlzLmZpZWxkcy5maW5kKGl0ZW0gPT4gaXRlbS5uYW1lID09PSAnZmlyc3ROYW1lJyk/LmVsZW1lbnQ/LnZhbHVlLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAnbGFzdE5hbWUnOiB0aGlzLmZpZWxkcy5maW5kKGl0ZW0gPT4gaXRlbS5uYW1lID09PSAnbGFzdE5hbWUnKT8uZWxlbWVudD8udmFsdWUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICdlbWFpbCc6IGVtYWlsLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAncGFzc3dvcmQnOiBwYXNzd29yZFxyXG4gICAgICAgICAgICAgICAgICAgIH0pO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICBpZiAocmVzdWx0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXN1bHQuZXJyb3IgfHwgIXJlc3VsdC51c2VyKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IocmVzdWx0Lm1lc3NhZ2UpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGVycm9yKTtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcmVzdWx0OiBMb2dpblJlc3BvbnNlVHlwZSA9IGF3YWl0IEN1c3RvbUh0dHAucmVxdWVzdChjb25maWcuaG9zdCArICcvbG9naW4nLCAnUE9TVCcsIHtcclxuICAgICAgICAgICAgICAgICAgICAnZW1haWwnOiBlbWFpbCxcclxuICAgICAgICAgICAgICAgICAgICAncGFzc3dvcmQnOiBwYXNzd29yZFxyXG4gICAgICAgICAgICAgICAgfSk7XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKHJlc3VsdCkge1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChyZXN1bHQuZXJyb3IgfHwgIXJlc3VsdC5hY2Nlc3NUb2tlbiB8fCAhcmVzdWx0LnJlZnJlc2hUb2tlbiB8fCAhcmVzdWx0LmZ1bGxOYW1lIHx8ICFyZXN1bHQudXNlcklkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihyZXN1bHQubWVzc2FnZSk7XHJcbiAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgICAgICBBdXRoLnNldFRva2VucyhyZXN1bHQuYWNjZXNzVG9rZW4sIHJlc3VsdC5yZWZyZXNoVG9rZW4pO1xyXG4gICAgICAgICAgICAgICAgICAgIEF1dGguc2V0VXNlckluZm8oe1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBmdWxsTmFtZTogcmVzdWx0LmZ1bGxOYW1lLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICB1c2VySWQ6IHJlc3VsdC51c2VySWQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGVtYWlsOiBlbWFpbCBhcyBzdHJpbmdcclxuICAgICAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgICAgICAgICBsb2NhdGlvbi5ocmVmID0gJyMvY2hvaWNlJztcclxuICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhlcnJvcik7XHJcbiAgICAgICAgICAgIH07XHJcblxyXG4gICAgICAgIH07XHJcbiAgICB9O1xyXG59O1xyXG4iLCJpbXBvcnQgeyBBdXRoIH0gZnJvbSBcIi4uL3NlcnZpY2VzL2F1dGhcIjtcclxuaW1wb3J0IHsgVXNlckluZm9UeXBlIH0gZnJvbSBcIi4uL3R5cGVzL3VzZXItaW5mby50eXBlXCI7XHJcblxyXG5leHBvcnQgY2xhc3MgUmVzdWx0IHtcclxuICAgIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgICAgIGNvbnN0IHVzZXI6IFVzZXJJbmZvVHlwZSB8IG51bGwgPSBBdXRoLmdldFVzZXJJbmZvKCk7XHJcbiAgICAgICAgaWYgKHVzZXIpIHtcclxuICAgICAgICAgICAgY29uc3Qgc2NvcmVFbDogSFRNTEVsZW1lbnQgfCBudWxsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnJlc3VsdC1zY29yZScpO1xyXG4gICAgICAgICAgICBpZiAoc2NvcmVFbCkgc2NvcmVFbC5pbm5lclRleHQgPSBgJHt1c2VyLnNjb3JlfS8ke3VzZXIudG90YWx9YDtcclxuICAgICAgICB9O1xyXG4gICAgfTtcclxufTtcclxuIiwiaW1wb3J0IGNvbmZpZyBmcm9tIFwiLi4vLi4vY29uZmlnL2NvbmZpZ1wiO1xyXG5pbXBvcnQgeyBBdXRoIH0gZnJvbSBcIi4uL3NlcnZpY2VzL2F1dGhcIjtcclxuaW1wb3J0IHsgQ3VzdG9tSHR0cCB9IGZyb20gXCIuLi9zZXJ2aWNlcy9jdXN0b20taHR0cFwiO1xyXG5pbXBvcnQgeyBEZWZhdWx0UmVzcG9uc2VUeXBlIH0gZnJvbSBcIi4uL3R5cGVzL2RlZmF1bHQtcmVzcG9uc2UudHlwZVwiO1xyXG5pbXBvcnQgeyBQYXNzVGVzdFJlc3BvbnNlVHlwZSB9IGZyb20gXCIuLi90eXBlcy9wYXNzLXRlc3QtcmVzcG9uc2UudHlwZVwiO1xyXG5pbXBvcnQgeyBRdWl6QW5zd2VyVHlwZSwgUXVpelF1ZXN0aW9uVHlwZSwgUXVpelR5cGUgfSBmcm9tIFwiLi4vdHlwZXMvcXVpei50eXBlXCI7XHJcbmltcG9ydCB7IFVzZXJJbmZvVHlwZSB9IGZyb20gXCIuLi90eXBlcy91c2VyLWluZm8udHlwZVwiO1xyXG5pbXBvcnQgeyBVc2VyUmVzdWx0VHlwZSB9IGZyb20gXCIuLi90eXBlcy91c2VyLXJlc3VsdC50eXBlXCI7XHJcblxyXG5leHBvcnQgY2xhc3MgVGVzdCB7XHJcbiAgICBwcml2YXRlIHRpdGxlRWw6IEhUTUxFbGVtZW50IHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIG9wdGlvbnNFbDogSFRNTEVsZW1lbnQgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgcHJvZ3Jlc3NCYXI6IEhUTUxFbGVtZW50IHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIHByZXZCdG5FbDogSFRNTEVsZW1lbnQgfCBudWxsID0gbnVsbDtcclxuICAgIHByaXZhdGUgbmV4dEJ0bkVsOiBIVE1MRWxlbWVudCB8IG51bGwgPSBudWxsO1xyXG4gICAgcHJpdmF0ZSBza2lwRWw6IEhUTUxFbGVtZW50IHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIHF1aXo6IFF1aXpUeXBlIHwgbnVsbCA9IG51bGw7XHJcbiAgICBwcml2YXRlIGN1cnJlbnRRdWVzdGlvbkluZGV4OiBudW1iZXI7XHJcbiAgICBwcml2YXRlIHVzZXJSZXN1bHQ6IFVzZXJSZXN1bHRUeXBlW107XHJcbiAgICBwcml2YXRlIHVzZXI6IFVzZXJJbmZvVHlwZSB8IG51bGw7XHJcbiAgICBwcml2YXRlIGludGVydmFsOiBudW1iZXIgPSAwO1xyXG5cclxuICAgIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgICAgIHRoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXggPSAxO1xyXG4gICAgICAgIHRoaXMudXNlclJlc3VsdCA9IFtdO1xyXG4gICAgICAgIHRoaXMudXNlciA9IEF1dGguZ2V0VXNlckluZm8oKTtcclxuICAgICAgICB0aGlzLmluaXQoKTtcclxuICAgIH07XHJcbiAgICBwcml2YXRlIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XHJcbiAgICAgICAgaWYgKHRoaXMudXNlcikge1xyXG4gICAgICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgcmVzdWx0OiBEZWZhdWx0UmVzcG9uc2VUeXBlIHwgUXVpelR5cGUgPSBhd2FpdCBDdXN0b21IdHRwLnJlcXVlc3QoY29uZmlnLmhvc3QgKyAnL3Rlc3RzLycgKyB0aGlzLnVzZXIuZGF0YUlkKTtcclxuICAgICAgICAgICAgICAgIGlmIChyZXN1bHQpIHtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoKHJlc3VsdCBhcyBEZWZhdWx0UmVzcG9uc2VUeXBlKS5lcnJvcikge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoKHJlc3VsdCBhcyBEZWZhdWx0UmVzcG9uc2VUeXBlKS5tZXNzYWdlKTtcclxuICAgICAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMucXVpeiA9IHJlc3VsdCBhcyBRdWl6VHlwZTtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnN0YXJ0UXVpeigpO1xyXG4gICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKGVycm9yKTtcclxuICAgICAgICAgICAgfTtcclxuICAgICAgICB9O1xyXG4gICAgfTtcclxuICAgIHByaXZhdGUgc3RhcnRRdWl6KCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5xdWl6KSByZXR1cm47XHJcbiAgICAgICAgY29uc3QgcHJlVGl0bGVFbDogSFRNTEVsZW1lbnQgfCBudWxsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnRlc3QtcHJlLXRpdGxlJyk7XHJcbiAgICAgICAgdGhpcy5wcm9ncmVzc0JhciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy50ZXN0LXByb2dyZXNzLWJhcicpO1xyXG4gICAgICAgIHRoaXMudGl0bGVFbCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy50ZXN0LXF1ZXN0aW9uJyk7XHJcbiAgICAgICAgdGhpcy5vcHRpb25zRWwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcudGVzdC1xdWVzdGlvbi1vcHRpb25zJyk7XHJcbiAgICAgICAgdGhpcy5za2lwRWwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcudGVzdC1hY3Rpb24tc2tpcCcpO1xyXG4gICAgICAgIHRoaXMucHJldkJ0bkVsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnRlc3QtYWN0aW9ucy1wcmV2Jyk7XHJcbiAgICAgICAgdGhpcy5uZXh0QnRuRWwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcudGVzdC1hY3Rpb25zLW5leHQnKTtcclxuICAgICAgICBpZiAocHJlVGl0bGVFbCAmJiB0aGlzLnNraXBFbCAmJiB0aGlzLnByZXZCdG5FbCAmJiB0aGlzLm5leHRCdG5FbCkge1xyXG4gICAgICAgICAgICBwcmVUaXRsZUVsLmlubmVyVGV4dCA9IHRoaXMucXVpei5uYW1lO1xyXG4gICAgICAgICAgICB0aGlzLnByZXZCdG5FbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcclxuICAgICAgICAgICAgICAgIHRoaXMubW92ZSgncHJldicpO1xyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgdGhpcy5uZXh0QnRuRWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLm1vdmUoJ25leHQnKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgIHRoaXMuc2tpcEVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5tb3ZlKCdza2lwJyk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH07XHJcbiAgICAgICAgdGhpcy5wcmVwYXJlUHJvZ3Jlc3NCYXIoKTtcclxuICAgICAgICB0aGlzLnNob3dRdWVzdGlvbigpO1xyXG5cclxuICAgICAgICBjb25zdCB0aW1lcjogSFRNTEVsZW1lbnQgfCBudWxsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnRlc3QtYWN0aW9ucy10aW1lLWNsb2NrJyk7XHJcbiAgICAgICAgaWYgKHRpbWVyKSB7XHJcbiAgICAgICAgICAgIGxldCBzZWNvbmRzID0gNTk7XHJcbiAgICAgICAgICAgIHRoaXMuaW50ZXJ2YWwgPSB3aW5kb3cuc2V0SW50ZXJ2YWwoKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgdGltZXIuaW5uZXJUZXh0ID0gc2Vjb25kcy50b1N0cmluZygpO1xyXG4gICAgICAgICAgICAgICAgc2Vjb25kcy0tO1xyXG4gICAgICAgICAgICAgICAgaWYgKHNlY29uZHMgPT09IDApIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmNvbXBsZXRlKCk7XHJcbiAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICB9LCAxMDAwKVxyXG4gICAgICAgIH1cclxuICAgIH07XHJcbiAgICBwcml2YXRlIHByZXBhcmVQcm9ncmVzc0JhcigpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIXRoaXMucXVpeikgcmV0dXJuO1xyXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5xdWl6LnF1ZXN0aW9ucy5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgICAgICBjb25zdCBwcm9ncmVzc0VsOiBIVE1MRWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xyXG4gICAgICAgICAgICBwcm9ncmVzc0VsLmNsYXNzTmFtZSA9ICdwcm9ncmVzcy1iYXItaXRlbScgKyAoaSA9PT0gMCA/ICcgYWN0aXZlJyA6ICcnKTtcclxuXHJcbiAgICAgICAgICAgIGNvbnN0IHByb2dyZXNzQ2lyY2xlRWw6IEhUTUxFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XHJcbiAgICAgICAgICAgIHByb2dyZXNzQ2lyY2xlRWwuY2xhc3NOYW1lID0gJ3Byb2dyZXNzLWJhci1pdGVtLWNpcmNsZSc7XHJcblxyXG4gICAgICAgICAgICBjb25zdCBwcm9ncmVzc1RleHRFbDogSFRNTEVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgICAgICAgcHJvZ3Jlc3NUZXh0RWwuY2xhc3NOYW1lID0gJ3Byb2dyZXNzLWJhci1pdGVtLXRleHQnO1xyXG4gICAgICAgICAgICBwcm9ncmVzc1RleHRFbC5pbm5lclRleHQgPSBg0JLQvtC/0YDQvtGBICR7aSArIDF9YDtcclxuXHJcbiAgICAgICAgICAgIHByb2dyZXNzRWwuYXBwZW5kQ2hpbGQocHJvZ3Jlc3NDaXJjbGVFbCk7XHJcbiAgICAgICAgICAgIHByb2dyZXNzRWwuYXBwZW5kQ2hpbGQocHJvZ3Jlc3NUZXh0RWwpO1xyXG4gICAgICAgICAgICBpZiAodGhpcy5wcm9ncmVzc0JhcikgdGhpcy5wcm9ncmVzc0Jhci5hcHBlbmRDaGlsZChwcm9ncmVzc0VsKTtcclxuICAgICAgICB9O1xyXG4gICAgfTtcclxuICAgIHByaXZhdGUgc2hvd1F1ZXN0aW9uKCk6IHZvaWQge1xyXG4gICAgICAgIGlmICghdGhpcy5xdWl6KSByZXR1cm47XHJcbiAgICAgICAgY29uc3QgdGhhdDogVGVzdCA9IHRoaXM7XHJcbiAgICAgICAgY29uc3QgYWN0aXZlUXVlc3Rpb246IFF1aXpRdWVzdGlvblR5cGUgfCB1bmRlZmluZWQgPSB0aGlzLnF1aXoucXVlc3Rpb25zW3RoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXggLSAxXTtcclxuICAgICAgICBpZiAoIWFjdGl2ZVF1ZXN0aW9uKSByZXR1cm47XHJcbiAgICAgICAgY29uc3QgY2hvc2VuT3B0aW9uOiBVc2VyUmVzdWx0VHlwZSB8IHVuZGVmaW5lZCA9IHRoaXMudXNlclJlc3VsdC5maW5kKGVsID0+IHtcclxuICAgICAgICAgICAgcmV0dXJuIGVsLnF1ZXN0aW9uSWQgPT09IGFjdGl2ZVF1ZXN0aW9uLmlkXHJcbiAgICAgICAgfSk7XHJcbiAgICAgICAgaWYgKHRoaXMudGl0bGVFbCAmJiB0aGlzLm9wdGlvbnNFbCAmJiB0aGlzLnByZXZCdG5FbCAmJiB0aGlzLm5leHRCdG5FbCAmJiB0aGlzLnNraXBFbCkge1xyXG4gICAgICAgICAgICB0aGlzLnRpdGxlRWwuaW5uZXJIVE1MID0gYDxzcGFuPtCS0L7Qv9GA0L7RgSAke3RoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXh9Ojwvc3Bhbj4gJHthY3RpdmVRdWVzdGlvbi5xdWVzdGlvbn1gO1xyXG4gICAgICAgICAgICB0aGlzLm9wdGlvbnNFbC5pbm5lckhUTUwgPSAnJztcclxuICAgICAgICAgICAgYWN0aXZlUXVlc3Rpb24uYW5zd2Vycy5mb3JFYWNoKChhbnN3ZXI6IFF1aXpBbnN3ZXJUeXBlKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBvcHRpb25FbDogSFRNTEVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgICAgICAgICAgICAgIG9wdGlvbkVsLmNsYXNzTmFtZSA9ICd0ZXN0LXF1ZXN0aW9uLW9wdGlvbic7XHJcblxyXG4gICAgICAgICAgICAgICAgY29uc3QgaW5wdXRFbDogSFRNTElucHV0RWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jyk7XHJcbiAgICAgICAgICAgICAgICBpbnB1dEVsLmNsYXNzTmFtZSA9ICdvcHRpb24tYW5zd2VyJztcclxuICAgICAgICAgICAgICAgIGlucHV0RWwuc2V0QXR0cmlidXRlKCdpZCcsICdhbnN3ZXItJyArIGFuc3dlci5pZCk7XHJcbiAgICAgICAgICAgICAgICBpbnB1dEVsLnNldEF0dHJpYnV0ZSgndHlwZScsICdyYWRpbycpO1xyXG4gICAgICAgICAgICAgICAgaW5wdXRFbC5zZXRBdHRyaWJ1dGUoJ25hbWUnLCAnYW5zd2VyJyk7XHJcbiAgICAgICAgICAgICAgICBpbnB1dEVsLnNldEF0dHJpYnV0ZSgndmFsdWUnLCBhbnN3ZXIuaWQudG9TdHJpbmcoKSk7XHJcbiAgICAgICAgICAgICAgICBpZiAoY2hvc2VuT3B0aW9uICYmIGNob3Nlbk9wdGlvbi5jaG9zZW5BbnN3ZXJJZCA9PT0gYW5zd2VyLmlkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgaW5wdXRFbC5zZXRBdHRyaWJ1dGUoJ2NoZWNrZWQnLCAnY2hlY2tlZCcpO1xyXG4gICAgICAgICAgICAgICAgICAgIGlmICh0aGF0LnNraXBFbCkgdGhhdC5za2lwRWwuY2xhc3NMaXN0LmFkZCgnZGlzYWJsZWQnKTtcclxuICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICBpbnB1dEVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIGZ1bmN0aW9uICgpIHtcclxuICAgICAgICAgICAgICAgICAgICB0aGF0LmNob3NlQW5zd2VyKCk7XHJcbiAgICAgICAgICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgICAgICAgICBjb25zdCBsYWJlbEVsOiBIVE1MTGFiZWxFbGVtZW50ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnbGFiZWwnKTtcclxuICAgICAgICAgICAgICAgIGxhYmVsRWwuc2V0QXR0cmlidXRlKCdmb3InLCAnYW5zd2VyLScgKyBhbnN3ZXIuaWQpO1xyXG4gICAgICAgICAgICAgICAgbGFiZWxFbC5pbm5lclRleHQgPSBhbnN3ZXIuYW5zd2VyO1xyXG5cclxuICAgICAgICAgICAgICAgIG9wdGlvbkVsLmFwcGVuZENoaWxkKGlucHV0RWwpO1xyXG4gICAgICAgICAgICAgICAgb3B0aW9uRWwuYXBwZW5kQ2hpbGQobGFiZWxFbCk7XHJcbiAgICAgICAgICAgICAgICBpZiAodGhhdC5vcHRpb25zRWwpIHRoYXQub3B0aW9uc0VsLmFwcGVuZENoaWxkKG9wdGlvbkVsKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgIGlmIChjaG9zZW5PcHRpb24gJiYgY2hvc2VuT3B0aW9uLmNob3NlbkFuc3dlcklkKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLm5leHRCdG5FbC5yZW1vdmVBdHRyaWJ1dGUoJ2Rpc2FibGVkJyk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLm5leHRCdG5FbC5zZXRBdHRyaWJ1dGUoJ2Rpc2FibGVkJywgJ2Rpc2FibGVkJyk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnNraXBFbC5jbGFzc0xpc3QucmVtb3ZlKCdkaXNhYmxlZCcpO1xyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICBpZiAodGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCA9PT0gdGhpcy5xdWl6LnF1ZXN0aW9ucy5sZW5ndGgpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMubmV4dEJ0bkVsLmlubmVyVGV4dCA9ICfQl9Cw0LLQtdGA0YjQuNGC0YwnO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5za2lwRWwuY2xhc3NMaXN0LmFkZCgnZGlzYWJsZWQnKTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHRoaXMubmV4dEJ0bkVsLmlubmVyVGV4dCA9ICfQlNCw0LvRjNGI0LUnO1xyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICBpZiAodGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCA+IDEpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMucHJldkJ0bkVsLnJlbW92ZUF0dHJpYnV0ZSgnZGlzYWJsZWQnKTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHRoaXMucHJldkJ0bkVsLnNldEF0dHJpYnV0ZSgnZGlzYWJsZWQnLCAnZGlzYWJsZWQnKTtcclxuICAgICAgICAgICAgfTtcclxuICAgICAgICB9O1xyXG4gICAgfTtcclxuICAgIHByaXZhdGUgY2hvc2VBbnN3ZXIoKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKHRoaXMubmV4dEJ0bkVsICYmIHRoaXMuc2tpcEVsKSB7XHJcbiAgICAgICAgICAgIHRoaXMubmV4dEJ0bkVsLnJlbW92ZUF0dHJpYnV0ZSgnZGlzYWJsZWQnKTtcclxuICAgICAgICAgICAgdGhpcy5za2lwRWwuY2xhc3NMaXN0LmFkZCgnZGlzYWJsZWQnKTtcclxuICAgICAgICB9XHJcbiAgICB9O1xyXG4gICAgcHJpdmF0ZSBtb3ZlKGFjdGlvbjogc3RyaW5nKTogdm9pZCB7XHJcbiAgICAgICAgaWYgKCF0aGlzLnF1aXopIHJldHVybjtcclxuICAgICAgICBjb25zdCBjaG9zZW5BbnN3ZXI6IEhUTUxJbnB1dEVsZW1lbnQgfCB1bmRlZmluZWQgPSBBcnJheS5mcm9tKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5vcHRpb24tYW5zd2VyJykpLmZpbmQoZWwgPT4ge1xyXG4gICAgICAgICAgICByZXR1cm4gKGVsIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQ7XHJcbiAgICAgICAgfSkgYXMgSFRNTElucHV0RWxlbWVudDtcclxuICAgICAgICBjb25zdCBhY3RpdmVRdWVzdGlvbjogUXVpelF1ZXN0aW9uVHlwZSB8IHVuZGVmaW5lZCA9IHRoaXMucXVpei5xdWVzdGlvbnNbdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleCAtIDFdO1xyXG4gICAgICAgIGlmICghYWN0aXZlUXVlc3Rpb24pIHJldHVybjtcclxuICAgICAgICBsZXQgY2hvc2VuQW5zd2VySWQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xyXG4gICAgICAgIGlmIChjaG9zZW5BbnN3ZXIgJiYgY2hvc2VuQW5zd2VyLnZhbHVlKSB7XHJcbiAgICAgICAgICAgIGNob3NlbkFuc3dlcklkID0gTnVtYmVyKGNob3NlbkFuc3dlci52YWx1ZSk7XHJcbiAgICAgICAgfTtcclxuXHJcbiAgICAgICAgY29uc3QgZXhpc3RpbmdSZXN1bHQ6IFVzZXJSZXN1bHRUeXBlIHwgdW5kZWZpbmVkID0gdGhpcy51c2VyUmVzdWx0LmZpbmQoZWwgPT4ge1xyXG4gICAgICAgICAgICByZXR1cm4gZWwucXVlc3Rpb25JZCA9PT0gYWN0aXZlUXVlc3Rpb24uaWQ7XHJcbiAgICAgICAgfSk7XHJcbiAgICAgICAgaWYgKGNob3NlbkFuc3dlcklkKSB7XHJcbiAgICAgICAgICAgIGlmIChleGlzdGluZ1Jlc3VsdCkge1xyXG4gICAgICAgICAgICAgICAgZXhpc3RpbmdSZXN1bHQuY2hvc2VuQW5zd2VySWQgPSBjaG9zZW5BbnN3ZXJJZDtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHRoaXMudXNlclJlc3VsdC5wdXNoKHtcclxuICAgICAgICAgICAgICAgICAgICBxdWVzdGlvbklkOiBhY3RpdmVRdWVzdGlvbi5pZCxcclxuICAgICAgICAgICAgICAgICAgICBjaG9zZW5BbnN3ZXJJZDogY2hvc2VuQW5zd2VySWRcclxuICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgIH07XHJcblxyXG4gICAgICAgIGlmIChhY3Rpb24gPT09ICduZXh0JyB8fCBhY3Rpb24gPT09ICdza2lwJykge1xyXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4Kys7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5jdXJyZW50UXVlc3Rpb25JbmRleC0tO1xyXG4gICAgICAgIH07XHJcblxyXG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4ID4gdGhpcy5xdWl6LnF1ZXN0aW9ucy5sZW5ndGgpIHtcclxuICAgICAgICAgICAgdGhpcy5jb21wbGV0ZSgpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMucHJvZ3Jlc3NCYXIpIHtcclxuICAgICAgICAgICAgQXJyYXkuZnJvbSh0aGlzLnByb2dyZXNzQmFyLmNoaWxkcmVuKS5mb3JFYWNoKChpdGVtOiBFbGVtZW50LCBpbmRleDogbnVtYmVyKSA9PiB7XHJcbiAgICAgICAgICAgICAgICBpdGVtLmNsYXNzTGlzdC5yZW1vdmUoJ2NvbXBsZXRlJyk7XHJcbiAgICAgICAgICAgICAgICBpdGVtLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpO1xyXG5cclxuICAgICAgICAgICAgICAgIGlmIChpbmRleCArIDEgPT09IHRoaXMuY3VycmVudFF1ZXN0aW9uSW5kZXgpIHtcclxuICAgICAgICAgICAgICAgICAgICBpdGVtLmNsYXNzTGlzdC5hZGQoJ2FjdGl2ZScpO1xyXG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChpbmRleCArIDEgPCB0aGlzLmN1cnJlbnRRdWVzdGlvbkluZGV4KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgaXRlbS5jbGFzc0xpc3QuYWRkKCdjb21wbGV0ZScpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICB0aGlzLnNob3dRdWVzdGlvbigpO1xyXG4gICAgfTtcclxuXHJcbiAgICBwcml2YXRlIGFzeW5jIGNvbXBsZXRlKCk6IFByb21pc2U8dm9pZD4ge1xyXG4gICAgICAgIGNsZWFySW50ZXJ2YWwodGhpcy5pbnRlcnZhbCk7XHJcbiAgICAgICAgaWYgKCF0aGlzLnVzZXIpIHJldHVybjtcclxuICAgICAgICB0cnkge1xyXG4gICAgICAgICAgICBjb25zdCByZXN1bHQ6IERlZmF1bHRSZXNwb25zZVR5cGUgfCBQYXNzVGVzdFJlc3BvbnNlVHlwZSA9IGF3YWl0IEN1c3RvbUh0dHAucmVxdWVzdChjb25maWcuaG9zdCArICcvdGVzdHMvJyArIHRoaXMudXNlci5kYXRhSWQgKyAnL3Bhc3MnLCAnUE9TVCcsIHtcclxuICAgICAgICAgICAgICAgIHVzZXJJZDogdGhpcy51c2VyLnVzZXJJZCxcclxuICAgICAgICAgICAgICAgIHJlc3VsdHM6IHRoaXMudXNlclJlc3VsdFxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgaWYgKHJlc3VsdCkge1xyXG4gICAgICAgICAgICAgICAgaWYgKChyZXN1bHQgYXMgRGVmYXVsdFJlc3BvbnNlVHlwZSkuZXJyb3IgIT09IHVuZGVmaW5lZCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcigocmVzdWx0IGFzIERlZmF1bHRSZXNwb25zZVR5cGUpLm1lc3NhZ2UpO1xyXG4gICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgIHRoaXMudXNlci5zY29yZSA9IChyZXN1bHQgYXMgUGFzc1Rlc3RSZXNwb25zZVR5cGUpLnNjb3JlO1xyXG4gICAgICAgICAgICAgICAgdGhpcy51c2VyLnRvdGFsID0gKHJlc3VsdCBhcyBQYXNzVGVzdFJlc3BvbnNlVHlwZSkudG90YWw7XHJcbiAgICAgICAgICAgICAgICBBdXRoLnNldFVzZXJJbmZvKHRoaXMudXNlcik7XHJcbiAgICAgICAgICAgICAgICBsb2NhdGlvbi5ocmVmID0gJyMvcmVzdWx0JztcclxuICAgICAgICAgICAgfTtcclxuICAgICAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhlcnJvcik7XHJcbiAgICAgICAgfTtcclxuICAgIH07XHJcbn07IiwiaW1wb3J0IHsgRm9ybSB9IGZyb20gXCIuL2NvbXBvbmVudHMvZm9ybVwiO1xyXG5pbXBvcnQgeyBDaG9pY2UgfSBmcm9tIFwiLi9jb21wb25lbnRzL2Nob2ljZVwiO1xyXG5pbXBvcnQgeyBUZXN0IH0gZnJvbSBcIi4vY29tcG9uZW50cy90ZXN0XCI7XHJcbmltcG9ydCB7IFJlc3VsdCB9IGZyb20gXCIuL2NvbXBvbmVudHMvcmVzdWx0XCI7XHJcbmltcG9ydCB7IEFuc3dlcnMgfSBmcm9tIFwiLi9jb21wb25lbnRzL2Fuc3dlcnNcIjtcclxuaW1wb3J0IHsgQXV0aCB9IGZyb20gXCIuL3NlcnZpY2VzL2F1dGhcIjtcclxuaW1wb3J0IHsgUm91dGVUeXBlIH0gZnJvbSBcIi4vdHlwZXMvcm91dGUudHlwZVwiO1xyXG5pbXBvcnQgeyBVc2VySW5mb1R5cGUgfSBmcm9tIFwiLi90eXBlcy91c2VyLWluZm8udHlwZVwiO1xyXG5cclxuZXhwb3J0IGNsYXNzIFJvdXRlciB7XHJcbiAgICByZWFkb25seSBjb250ZW50RWw6IEhUTUxFbGVtZW50IHwgbnVsbDtcclxuICAgIHJlYWRvbmx5IHN0eWxlc0VsOiBIVE1MRWxlbWVudCB8IG51bGw7XHJcbiAgICByZWFkb25seSB0aXRsZUVsOiBIVE1MRWxlbWVudCB8IG51bGw7XHJcbiAgICByZWFkb25seSBwcm9maWxlRWw6IEhUTUxFbGVtZW50IHwgbnVsbDtcclxuICAgIHJlYWRvbmx5IHByb2ZpbGVVc2VyRWw6IEhUTUxFbGVtZW50IHwgbnVsbDtcclxuXHJcbiAgICBwcml2YXRlIHJvdXRlczogUm91dGVUeXBlW107XHJcblxyXG4gICAgY29uc3RydWN0b3IoKSB7XHJcbiAgICAgICAgdGhpcy5jb250ZW50RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udGVudCcpO1xyXG4gICAgICAgIHRoaXMuc3R5bGVzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3R5bGVzJyk7XHJcbiAgICAgICAgdGhpcy50aXRsZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BhZ2UtdGl0bGUnKTtcclxuICAgICAgICB0aGlzLnByb2ZpbGVFbCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5wcm9maWxlJyk7XHJcbiAgICAgICAgdGhpcy5wcm9maWxlVXNlckVsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnByb2ZpbGUtdXNlcicpO1xyXG4gICAgICAgIHRoaXMucm91dGVzID0gW1xyXG4gICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICByb3V0ZTogJyMvJyxcclxuICAgICAgICAgICAgICAgIHRpdGxlOiAn0JPQu9Cw0LLQvdCw0Y8nLFxyXG4gICAgICAgICAgICAgICAgdGVtcGxhdGU6ICd0ZW1wbGF0ZXMvaW5kZXguaHRtbCcsXHJcbiAgICAgICAgICAgICAgICBzdHlsZXM6ICdzdHlsZXMvaW5kZXguY3NzJyxcclxuICAgICAgICAgICAgICAgIGxvYWQ6ICgpID0+IHtcclxuXHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgIHJvdXRlOiAnIy9zaWdudXAnLFxyXG4gICAgICAgICAgICAgICAgdGl0bGU6ICfQoNC10LPQuNGB0YLRgNCw0YbQuNGPJyxcclxuICAgICAgICAgICAgICAgIHRlbXBsYXRlOiAndGVtcGxhdGVzL3NpZ251cC5odG1sJyxcclxuICAgICAgICAgICAgICAgIHN0eWxlczogJ3N0eWxlcy9mb3JtLmNzcycsXHJcbiAgICAgICAgICAgICAgICBsb2FkOiAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgbmV3IEZvcm0oJ3NpZ251cCcpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICByb3V0ZTogJyMvbG9naW4nLFxyXG4gICAgICAgICAgICAgICAgdGl0bGU6ICfQktGF0L7QtCDQsiDRgdC40YHRgtC10LzRgycsXHJcbiAgICAgICAgICAgICAgICB0ZW1wbGF0ZTogJ3RlbXBsYXRlcy9sb2dpbi5odG1sJyxcclxuICAgICAgICAgICAgICAgIHN0eWxlczogJ3N0eWxlcy9mb3JtLmNzcycsXHJcbiAgICAgICAgICAgICAgICBsb2FkOiAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgbmV3IEZvcm0oJ2xvZ2luJyk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgIHJvdXRlOiAnIy9jaG9pY2UnLFxyXG4gICAgICAgICAgICAgICAgdGl0bGU6ICfQktGL0LHQvtGAINGC0LXRgdGC0LAnLFxyXG4gICAgICAgICAgICAgICAgdGVtcGxhdGU6ICd0ZW1wbGF0ZXMvY2hvaWNlLmh0bWwnLFxyXG4gICAgICAgICAgICAgICAgc3R5bGVzOiAnc3R5bGVzL2Nob2ljZS5jc3MnLFxyXG4gICAgICAgICAgICAgICAgbG9hZDogKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIG5ldyBDaG9pY2UoKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgcm91dGU6ICcjL3Rlc3QnLFxyXG4gICAgICAgICAgICAgICAgdGl0bGU6ICfQn9GA0L7RhdC+0LbQtNC10L3QuNC1INGC0LXRgdGC0LAnLFxyXG4gICAgICAgICAgICAgICAgdGVtcGxhdGU6ICd0ZW1wbGF0ZXMvdGVzdC5odG1sJyxcclxuICAgICAgICAgICAgICAgIHN0eWxlczogJ3N0eWxlcy90ZXN0LmNzcycsXHJcbiAgICAgICAgICAgICAgICBsb2FkOiAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgbmV3IFRlc3QoKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgcm91dGU6ICcjL3Jlc3VsdCcsXHJcbiAgICAgICAgICAgICAgICB0aXRsZTogJ9Cg0LXQt9GD0LvRjNGC0LDRgicsXHJcbiAgICAgICAgICAgICAgICB0ZW1wbGF0ZTogJ3RlbXBsYXRlcy9yZXN1bHQuaHRtbCcsXHJcbiAgICAgICAgICAgICAgICBzdHlsZXM6ICdzdHlsZXMvcmVzdWx0LmNzcycsXHJcbiAgICAgICAgICAgICAgICBsb2FkOiAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgbmV3IFJlc3VsdCgpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICByb3V0ZTogJyMvYW5zd2VycycsXHJcbiAgICAgICAgICAgICAgICB0aXRsZTogJ9Ce0YLQstC10YLRiycsXHJcbiAgICAgICAgICAgICAgICB0ZW1wbGF0ZTogJ3RlbXBsYXRlcy9hbnN3ZXJzLmh0bWwnLFxyXG4gICAgICAgICAgICAgICAgc3R5bGVzOiAnc3R5bGVzL2Fuc3dlcnMuY3NzJyxcclxuICAgICAgICAgICAgICAgIGxvYWQ6ICgpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICBuZXcgQW5zd2VycygpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgIF1cclxuICAgIH07XHJcbiAgICBwdWJsaWMgYXN5bmMgb3BlblJvdXRlKCk6IFByb21pc2U8dm9pZD4ge1xyXG4gICAgICAgIGlmIChsb2NhdGlvbi5oYXNoID09PSAnIy9sb2dvdXQnKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHJlc3VsdDogYm9vbGVhbiA9IGF3YWl0IEF1dGgubG9nb3V0KCk7XHJcbiAgICAgICAgICAgIGlmIChyZXN1bHQpIHtcclxuICAgICAgICAgICAgICAgIGxvY2F0aW9uLmhyZWYgPSAnIy8nO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9O1xyXG4gICAgICAgIGNvbnN0IG5ld1JvdXRlOiBSb3V0ZVR5cGUgfCB1bmRlZmluZWQgPSB0aGlzLnJvdXRlcy5maW5kKGl0ZW0gPT4geyByZXR1cm4gaXRlbS5yb3V0ZSA9PT0gbG9jYXRpb24uaGFzaCB9KTtcclxuICAgICAgICBpZiAoIW5ld1JvdXRlKSB7XHJcbiAgICAgICAgICAgIGxvY2F0aW9uLmhyZWYgPSAnIy8nO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfTtcclxuICAgICAgICBpZiAoIXRoaXMuY29udGVudEVsIHx8ICF0aGlzLnN0eWxlc0VsIHx8ICF0aGlzLnRpdGxlRWwgfHwgIXRoaXMucHJvZmlsZUVsIHx8ICF0aGlzLnByb2ZpbGVVc2VyRWwpIHJldHVybjtcclxuICAgICAgICB0aGlzLmNvbnRlbnRFbC5pbm5lckhUTUwgPSBhd2FpdCBmZXRjaChuZXdSb3V0ZS50ZW1wbGF0ZSkudGhlbihyZXNwb25zZSA9PiByZXNwb25zZS50ZXh0KCkpO1xyXG4gICAgICAgIHRoaXMuc3R5bGVzRWwuc2V0QXR0cmlidXRlKCdocmVmJywgbmV3Um91dGUuc3R5bGVzKTtcclxuICAgICAgICB0aGlzLnRpdGxlRWwuaW5uZXJUZXh0ID0gbmV3Um91dGUudGl0bGU7XHJcbiAgICAgICAgY29uc3QgdXNlckluZm86IFVzZXJJbmZvVHlwZSB8IG51bGwgPSBBdXRoLmdldFVzZXJJbmZvKCk7XHJcbiAgICAgICAgY29uc3QgYWNjZXNzVG9rZW46IHN0cmluZyB8IG51bGwgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnYWNjZXNzVG9rZW4nKTtcclxuICAgICAgICBpZiAodXNlckluZm8gJiYgYWNjZXNzVG9rZW4pIHtcclxuICAgICAgICAgICAgdGhpcy5wcm9maWxlRWwuc3R5bGUuZGlzcGxheSA9ICdmbGV4JztcclxuICAgICAgICAgICAgdGhpcy5wcm9maWxlVXNlckVsLmlubmVyVGV4dCA9IHVzZXJJbmZvLmZ1bGxOYW1lO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMucHJvZmlsZUVsLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIG5ld1JvdXRlLmxvYWQoKTtcclxuICAgIH07XHJcbn0iLCJpbXBvcnQgY29uZmlnIGZyb20gXCIuLi8uLi9jb25maWcvY29uZmlnXCI7XHJcbmltcG9ydCB7IExvZ291dFJlc3BvbnNlVHlwZSB9IGZyb20gXCIuLi90eXBlcy9sb2dvdXQtcmVzcG9uc2UudHlwZVwiO1xyXG5pbXBvcnQgeyBSZWZyZXNoUmVzcG9uc2VUeXBlIH0gZnJvbSBcIi4uL3R5cGVzL3JlZnJlc2gtcmVzcG9uc2UudHlwZVwiO1xyXG5pbXBvcnQgeyBVc2VySW5mb1R5cGUgfSBmcm9tIFwiLi4vdHlwZXMvdXNlci1pbmZvLnR5cGVcIjtcclxuXHJcbmV4cG9ydCBjbGFzcyBBdXRoIHtcclxuICAgIHB1YmxpYyBzdGF0aWMgYWNjZXNzVG9rZW5LZXk6IHN0cmluZyA9ICdhY2Nlc3NUb2tlbic7XHJcbiAgICBwcml2YXRlIHN0YXRpYyByZWZyZXNoVG9rZW5LZXk6IHN0cmluZyA9ICdyZWZyZXNoVG9rZW4nO1xyXG4gICAgcHJpdmF0ZSBzdGF0aWMgdXNlckluZm9LZXk6IHN0cmluZyA9ICd1c2VySW5mbyc7XHJcblxyXG4gICAgcHVibGljIHN0YXRpYyBhc3luYyBwcm9jZXNzVW5hdXRob3JpemVkUmVzcG9uc2UoKTogUHJvbWlzZTxib29sZWFuPiB7XHJcbiAgICAgICAgY29uc3QgcmVmcmVzaFRva2VuOiBzdHJpbmcgfCBudWxsID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5yZWZyZXNoVG9rZW5LZXkpO1xyXG4gICAgICAgIGlmIChyZWZyZXNoVG9rZW4pIHtcclxuICAgICAgICAgICAgY29uc3QgcmVzcG9uc2U6IFJlc3BvbnNlID0gYXdhaXQgZmV0Y2goY29uZmlnLmhvc3QgKyAnL3JlZnJlc2gnLCB7XHJcbiAgICAgICAgICAgICAgICBtZXRob2Q6ICdQT1NUJyxcclxuICAgICAgICAgICAgICAgIGhlYWRlcnM6IHtcclxuICAgICAgICAgICAgICAgICAgICAnQ29udGVudC10eXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nLFxyXG4gICAgICAgICAgICAgICAgICAgICdBY2NlcHQnOiAnYXBwbGljYXRpb24vanNvbicsXHJcbiAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyByZWZyZXNoVG9rZW46IHJlZnJlc2hUb2tlbiB9KVxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgaWYgKHJlc3BvbnNlICYmIHJlc3BvbnNlLnN0YXR1cyA9PT0gMjAwKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCByZXN1bHQ6IFJlZnJlc2hSZXNwb25zZVR5cGUgfCBudWxsID0gYXdhaXQgcmVzcG9uc2UuanNvbigpO1xyXG4gICAgICAgICAgICAgICAgaWYgKHJlc3VsdCAmJiAhcmVzdWx0LmVycm9yICYmIHJlc3VsdC5hY2Nlc3NUb2tlbiAmJiByZXN1bHQucmVmcmVzaFRva2VuKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zZXRUb2tlbnMocmVzdWx0LmFjY2Vzc1Rva2VuLCByZXN1bHQucmVmcmVzaFRva2VuKTtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcclxuICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnJlbW92ZVRva2VucygpO1xyXG4gICAgICAgICAgICAgICAgbG9jYXRpb24uaHJlZiA9ICcjLyc7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgICAgIH07XHJcbiAgICAgICAgfTtcclxuICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICB9O1xyXG4gICAgcHVibGljIHN0YXRpYyBhc3luYyBsb2dvdXQoKTogUHJvbWlzZTxib29sZWFuPiB7XHJcbiAgICAgICAgY29uc3QgcmVmcmVzaFRva2VuOiBzdHJpbmcgfCBudWxsID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0odGhpcy5yZWZyZXNoVG9rZW5LZXkpO1xyXG4gICAgICAgIGlmIChyZWZyZXNoVG9rZW4pIHtcclxuICAgICAgICAgICAgY29uc3QgcmVzcG9uc2U6IFJlc3BvbnNlID0gYXdhaXQgZmV0Y2goY29uZmlnLmhvc3QgKyAnL2xvZ291dCcsIHtcclxuICAgICAgICAgICAgICAgIG1ldGhvZDogJ1BPU1QnLFxyXG4gICAgICAgICAgICAgICAgaGVhZGVyczoge1xyXG4gICAgICAgICAgICAgICAgICAgICdDb250ZW50LXR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXHJcbiAgICAgICAgICAgICAgICAgICAgJ0FjY2VwdCc6ICdhcHBsaWNhdGlvbi9qc29uJyxcclxuICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7IHJlZnJlc2hUb2tlbjogcmVmcmVzaFRva2VuIH0pXHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICBpZiAocmVzcG9uc2UgJiYgcmVzcG9uc2Uuc3RhdHVzID09PSAyMDApIHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHJlc3VsdDogTG9nb3V0UmVzcG9uc2VUeXBlIHwgbnVsbCA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTtcclxuICAgICAgICAgICAgICAgIGlmIChyZXN1bHQgJiYgIXJlc3VsdC5lcnJvcikge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMucmVtb3ZlVG9rZW5zKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0odGhpcy51c2VySW5mb0tleSk7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICB9O1xyXG4gICAgICAgIH07XHJcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgfTtcclxuICAgIHB1YmxpYyBzdGF0aWMgc2V0VG9rZW5zKGFjY2Vzc1Rva2VuOiBzdHJpbmcsIHJlZnJlc2hUb2tlbjogc3RyaW5nKTogdm9pZCB7XHJcbiAgICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0odGhpcy5hY2Nlc3NUb2tlbktleSwgYWNjZXNzVG9rZW4pO1xyXG4gICAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKHRoaXMucmVmcmVzaFRva2VuS2V5LCByZWZyZXNoVG9rZW4pO1xyXG4gICAgfTtcclxuICAgIHByaXZhdGUgc3RhdGljIHJlbW92ZVRva2VucygpOiB2b2lkIHtcclxuICAgICAgICBsb2NhbFN0b3JhZ2UucmVtb3ZlSXRlbSh0aGlzLmFjY2Vzc1Rva2VuS2V5KTtcclxuICAgICAgICBsb2NhbFN0b3JhZ2UucmVtb3ZlSXRlbSh0aGlzLnJlZnJlc2hUb2tlbktleSk7XHJcbiAgICB9O1xyXG4gICAgcHVibGljIHN0YXRpYyBzZXRVc2VySW5mbyhpbmZvOiBVc2VySW5mb1R5cGUpOiB2b2lkIHtcclxuICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSh0aGlzLnVzZXJJbmZvS2V5LCBKU09OLnN0cmluZ2lmeShpbmZvKSk7XHJcbiAgICB9O1xyXG4gICAgcHVibGljIHN0YXRpYyBnZXRVc2VySW5mbygpOiBVc2VySW5mb1R5cGUgfCBudWxsIHtcclxuICAgICAgICBjb25zdCB1c2VySW5mbzogc3RyaW5nIHwgbnVsbCA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKHRoaXMudXNlckluZm9LZXkpO1xyXG4gICAgICAgIGlmICh1c2VySW5mbykge1xyXG4gICAgICAgICAgICByZXR1cm4gSlNPTi5wYXJzZSh1c2VySW5mbyk7XHJcbiAgICAgICAgfTtcclxuICAgICAgICByZXR1cm4gbnVsbDtcclxuICAgIH07XHJcbn0iLCJpbXBvcnQgeyBBdXRoIH0gZnJvbSBcIi4vYXV0aFwiO1xyXG5cclxuZXhwb3J0IGNsYXNzIEN1c3RvbUh0dHAge1xyXG4gICAgcHVibGljIHN0YXRpYyBhc3luYyByZXF1ZXN0KHVybDogc3RyaW5nLCBtZXRob2Q6IHN0cmluZyA9ICdHRVQnLCBib2R5OiBhbnkgPSBudWxsKTogUHJvbWlzZTxhbnk+IHtcclxuICAgICAgICBjb25zdCBwYXJhbXM6IGFueSA9IHtcclxuICAgICAgICAgICAgbWV0aG9kOiBtZXRob2QsXHJcbiAgICAgICAgICAgIGhlYWRlcnM6IHtcclxuICAgICAgICAgICAgICAgICdDb250ZW50LXR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXHJcbiAgICAgICAgICAgICAgICAnQWNjZXB0JzogJ2FwcGxpY2F0aW9uL2pzb24nLFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfTtcclxuICAgICAgICBsZXQgdG9rZW46IHN0cmluZyB8IG51bGwgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnYWNjZXNzVG9rZW4nKTtcclxuICAgICAgICBpZiAodG9rZW4pIHtcclxuICAgICAgICAgICAgcGFyYW1zLmhlYWRlcnNbJ3gtYWNjZXNzLXRva2VuJ10gPSB0b2tlbjtcclxuICAgICAgICB9O1xyXG4gICAgICAgIGlmIChib2R5KSB7XHJcbiAgICAgICAgICAgIHBhcmFtcy5ib2R5ID0gSlNPTi5zdHJpbmdpZnkoYm9keSk7XHJcbiAgICAgICAgfTtcclxuICAgICAgICBjb25zdCByZXNwb25zZTpSZXNwb25zZSA9IGF3YWl0IGZldGNoKHVybCwgcGFyYW1zKTtcclxuICAgICAgICBpZiAocmVzcG9uc2Uuc3RhdHVzIDwgMjAwIHx8IHJlc3BvbnNlLnN0YXR1cyA+PSAzMDApIHtcclxuICAgICAgICAgICAgaWYgKHJlc3BvbnNlLnN0YXR1cyA9PT0gNDAxKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCByZXN1bHQ6Ym9vbGVhbiA9IGF3YWl0IEF1dGgucHJvY2Vzc1VuYXV0aG9yaXplZFJlc3BvbnNlKCk7XHJcbiAgICAgICAgICAgICAgICBpZiAocmVzdWx0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGF3YWl0IHRoaXMucmVxdWVzdCh1cmwsIG1ldGhvZCwgYm9keSk7XHJcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihyZXNwb25zZS5zdGF0dXNUZXh0KTtcclxuICAgICAgICB9O1xyXG4gICAgICAgIHJldHVybiBhd2FpdCByZXNwb25zZS5qc29uKCk7XHJcbiAgICB9XHJcbn0iLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsImltcG9ydCB7IFJvdXRlciB9IGZyb20gXCIuL3JvdXRlclwiO1xyXG5jbGFzcyBBcHAge1xyXG4gICAgcHJpdmF0ZSByb3V0ZXI6IFJvdXRlcjtcclxuICAgIGNvbnN0cnVjdG9yKCkge1xyXG4gICAgICAgIHRoaXMucm91dGVyID0gbmV3IFJvdXRlcigpO1xyXG4gICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJywgdGhpcy5oYW5kbGVSb3V0ZUNoYW5naW5nLmJpbmQodGhpcykpO1xyXG4gICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb3BzdGF0ZScsIHRoaXMuaGFuZGxlUm91dGVDaGFuZ2luZy5iaW5kKHRoaXMpKTtcclxuICAgIH07XHJcbiAgICBwcml2YXRlIGhhbmRsZVJvdXRlQ2hhbmdpbmcoKTogdm9pZCB7XHJcbiAgICAgICAgdGhpcy5yb3V0ZXIub3BlblJvdXRlKCk7XHJcbiAgICB9O1xyXG59XHJcblxyXG4obmV3IEFwcCgpKTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=