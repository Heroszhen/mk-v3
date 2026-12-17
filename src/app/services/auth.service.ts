import { inject, Service } from "@angular/core";
import { BaseService } from "./base.service";
import { Observable } from "rxjs";
import { Login } from "../models/Login";
import { User } from "../models/blog";
import { StoreService } from "./store.service";

export interface LoginResponse {
    token: string
}

@Service()
export class AuthService extends BaseService {
    private readonly storeService = inject(StoreService);

    doLogin(login: Login): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(this.baseUrl + "/login_check", login);
    }

    getProfile() {
        this.http.get<User>(this.baseUrl + "/users/profile", this.refreshHttpOptions(true)).subscribe({
            next: (data: User) => {
                this.storeService.user$.next([data]);
            },
        });
    }

    doLogout() {
        localStorage.clear();
        this.storeService.user$.next([null]);
    }

    isLogined(): boolean {
        const token = localStorage.getItem("token");
        return (this.storeService.user$.getValue()[0] !== null) || (!!token && token.trim() !== "");
    }
}