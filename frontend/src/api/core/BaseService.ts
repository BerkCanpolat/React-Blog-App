import { HTTPClient } from "./HTTPClients";

export abstract class BaseService {
    protected http: HTTPClient;

    constructor(baseUrl: string) {
        this.http = new HTTPClient(baseUrl);
    }
}