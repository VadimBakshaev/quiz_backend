import { Auth } from "../services/auth";
import { UserInfoType } from "../types/user-info.type";

export class Result {
    constructor() {
        const user: UserInfoType | null = Auth.getUserInfo();
        if (user) {
            const scoreEl: HTMLElement | null = document.querySelector('.result-score');
            if (scoreEl) scoreEl.innerText = `${user.score}/${user.total}`;
        };
    };
};
