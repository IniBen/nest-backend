import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    BadRequestException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const status =
            exception instanceof HttpException
                ? exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR;

        // Default message
        let message = 'Internal server error';

        // Handle BadRequestException (validation errors)
        if (exception instanceof BadRequestException) {
            const res: any = exception.getResponse();
            if (Array.isArray(res.message)) {
                // Join multiple validation messages into one string or keep array
                message = res.message.join(', ');
            } else if (typeof res.message === 'string') {
                message = res.message;
            }
        } else if (exception instanceof HttpException) {
            message = exception.message || message;
        }

        response.status(status).json({
            data: null,
            message: message,
            successful: false,
        });
    }
}
