import axios, { type AxiosInstance } from 'axios';

export interface ApiRequest<T> {
  path: string;
  method: 'get' | 'post' | 'put' | 'patch' | 'delete';
  data?: T;
}

export class ApiClient {
  private readonly client: AxiosInstance;

  constructor(baseUrl: string) {
    this.client = axios.create({
      baseURL: baseUrl,
      timeout: 10000
    });
  }

  public async request<T, R>({ path, method, data }: ApiRequest<T>): Promise<R> {
    const response = await this.client.request<R>({ url: path, method, data });
    return response.data;
  }
}
