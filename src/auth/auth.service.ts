import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './admin.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { generateToken } from "../shared/utilities/generateToken";
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(Admin)
        private readonly adminRepo: Repository<Admin>,
        private readonly jwtService: JwtService,
    ) { }


    google_uri() {
        const redirectURL = `${process.env.RedirectUriLogin}/auth/verify-google`;

        // if (type === "Login") {
        //     redirectURL = process.env.RedirectUriLogin ?? null;
        // }
        // else {
        //     redirectURL = process.env.RedirectUriRegister ?? null;
        // }
        const client_id = process.env.GoogleClientId;

        const redirect_uri = redirectURL;
        const response_type = "code";
        const scope =
            "https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile";
        const state = generateToken();
        const access_type = "online";

        const uri = `https://accounts.google.com/o/oauth2/auth?client_id=${client_id}&redirect_uri=${redirect_uri}&response_type=${response_type}&scope=${scope}&state=${state}&access_type=${access_type}`;

        return uri;
    }

    async google_access_token(code: string) {
        const redirectURL = `${process.env.RedirectUriLogin}/auth/verify-google`;
        const client_id = process.env.GoogleClientId;
        const client_secret = process.env.GoogleSecret;
        const myHeaders = new Headers();

        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            client_id: client_id,
            code: code,
            client_secret: client_secret,
            redirect_uri: redirectURL,
            grant_type: "authorization_code",
        });

        const requestOptions: RequestInit = {
            method: "POST",
            headers: myHeaders,
            body: raw,
        };
        const TokenURL =
            process.env.GoogleTokenURL || "https://oauth2.googleapis.com/token";

        const response = await fetch(TokenURL, requestOptions);

        const actualResponse = await response.json();
        return actualResponse.access_token;
    }

    async google_user_details(AccessToken: string) {
        const requestOptions: RequestInit = {
            method: "GET",
            redirect: "follow",
        };

        const response = await fetch(
            `${process.env.GoogleUserDetailsURL}?access_token=${AccessToken}`,
            requestOptions,
        );

        return response.json();
    }

    async register(email: string, password: string) {
        const exists = await this.adminRepo.findOne({ where: { email } });
        if (exists) throw new BadRequestException('Admin already exists');

        const hashed = await bcrypt.hash(password, 10);

        const admin = this.adminRepo.create({ email, password: hashed });
        await this.adminRepo.save(admin);

        return { message: 'Admin created successfully' };
    }

    async login(email: string, password: string) {
        const admin = await this.adminRepo.findOne({ where: { email } });
        if (!admin) throw new BadRequestException('Invalid credentials');

        const match = await bcrypt.compare(password, admin.password);
        if (!match) throw new BadRequestException('Invalid credentials');

        const token = this.jwtService.sign({ id: admin.id, email: admin.email });

        return { token };
    }

    set_email_to_lowercase(email: string) {
        return email.toLowerCase();
    }
}
