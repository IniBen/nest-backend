import { Body, Controller, HttpException, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { createUnSuccessfulResponse } from 'src/shared/utilities/apiResponse';
import { JwtAuthGuard } from './jwt-auth.guard';
import { ApiProperty } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }
    @ApiProperty()
    @UseGuards(JwtAuthGuard)
    @Post('register')
    register(@Body() dto: RegisterDto) {
        const { email, password, confirmpassword } = dto;
        if (!email || !password) {
            const apiResponse = createUnSuccessfulResponse(
                "Email or password cannot be empty"
            );
            throw new HttpException(apiResponse, HttpStatus.NOT_FOUND);
        }
        if (
            email.trim() === "" ||
            password.trim() === "" ||
            confirmpassword.trim() === ""
        ) {
            const apiResponse = createUnSuccessfulResponse("Empty field");
            throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
        }
        if (!email.includes("@")) {
            const apiResponse = createUnSuccessfulResponse(
                "Please provide a valid email address"
            );
            throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
        }
        if (password !== confirmpassword) {
            const apiResponse = createUnSuccessfulResponse(
                "Passwords do not match. please check password and confirm password fields"
            );
            throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
        }

        if (password.length < 8) {
            const apiResponse = createUnSuccessfulResponse(
                "Password must be at least 8 characters long"
            );
            throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
        }
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])/;
        if (!regex.test(password)) {
            const apiResponse = createUnSuccessfulResponse(
                "Password must include lowercase, uppercase, number, and special character."
            );
            throw new HttpException(apiResponse, HttpStatus.BAD_REQUEST);
        }

        try {
            // Change email to lowercase
            dto.email = this.authService.set_email_to_lowercase(
                dto.email
            );

            return this.authService.register(email, password);

        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            const apiResponse = createUnSuccessfulResponse("Internal server error");
            throw new HttpException(apiResponse, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @ApiProperty()
    @UseGuards(JwtAuthGuard)
    @Post('login')
    login(@Body() dto: LoginDto) {
        const { email, password } = dto;
        if (!email || !password) {
            const apiResponse = createUnSuccessfulResponse(
                "Email or password cannot be empty"
            );
            throw new HttpException(apiResponse, HttpStatus.NOT_FOUND);
        }
        try {
            dto.email = this.authService.set_email_to_lowercase(
                email
            );

            return this.authService.login(email, password);
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            const apiResponse = createUnSuccessfulResponse("Internal server error");
            throw new HttpException(apiResponse, HttpStatus.INTERNAL_SERVER_ERROR);
        }

    }
}
