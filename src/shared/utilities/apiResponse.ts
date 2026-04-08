import { aResponse } from "../interfaces/aResponse";

export function createResponse<T>(
  successful: boolean,
  message: string,
  data: T,
): aResponse<T> {
  return { successful, message, data };
}

export function createUnSuccessfulResponse(message: string): aResponse<null> {
  return {
    data: null,
    message,
    successful: false,
  };
}
