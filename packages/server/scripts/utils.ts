import path from 'node:path';
import dotenv from 'dotenv';
import dayjs from 'dayjs';
import axios, { type AxiosInstance } from 'axios';
import { CWD, ConfigurationSchema, getConfiguration } from '@bestlyg/server-shared';
import type { Ledger, LeetcodeProblem, Xuan, LeetcodeSolution } from '@bestlyg/core-shared';

dotenv.config({ path: path.resolve('node_modules', '@bestlyg', 'server-shared', '.env') });
dotenv.config({ path: path.resolve(CWD, '.env') });

const config = ConfigurationSchema.parse(getConfiguration());

export async function login(request: AxiosInstance, username: string, password: string) {
    const resp = await request.post('/api/auth/login', {
        username,
        password,
    });

    if (resp.data.code !== 0) throw resp.data;
    return resp.data.data;
}

export async function createRequest() {
    const request = axios.create({ baseURL: 'http://localhost:10000' });
    const loginResult = await login(request, config.auth.username, config.auth.password);
    request.defaults.headers.Authorization = 'Bearer ' + loginResult.accessToken;
    return request;
}
export const getDate = (
    s: string | undefined,
    customDayjs: (v: dayjs.Dayjs) => dayjs.Dayjs = (v) => v,
) => customDayjs(dayjs(s)).format('YYYY-MM-DD');
export const nDaysAgo = (n: number) => getDate(undefined, (v) => v.subtract(n, 'day'));
export const today = nDaysAgo(0);
export const yesterday = nDaysAgo(1);

export async function createXuanData(request: AxiosInstance, dataList: Partial<Xuan>[]) {
    const res = await request.post('/api/database/xuan/batch', dataList);
    return res.data.data;
}

export async function createLedger(request: AxiosInstance, dataList: Partial<Ledger>[]) {
    const res = await request.post('/api/database/ledger/batch', dataList);
    return res.data.data;
}

export async function getLedgerList(request: AxiosInstance) {
    const res = await request.get('/api/database/ledger');
    return res.data.data;
}

export async function createProblem(request: AxiosInstance, problem: Partial<LeetcodeProblem[]>) {
    console.log('CreateProblem');
    console.log(JSON.stringify(problem, null, 4));
    const resp = await request.post('/api/database/leetcode-problem/batch', problem);
    console.log(resp.data);
    return resp.data.data;
}

export async function getProblem(request: AxiosInstance, name: string) {
    console.log('getProblem');

    const resp = await request.get(
        '/api/database/leetcode-problem/by-name/' + encodeURIComponent(name),
    );

    return resp.data.data;
}

export async function getProblemWithSlug(request: AxiosInstance, slug: string) {
    console.log('getProblem');

    const resp = await request.get(
        '/api/database/leetcode-problem/by-slug/' + encodeURIComponent(slug),
    );

    return resp.data.data;
}

export async function updateProblem(
    request: AxiosInstance,
    id: string,
    problem: Partial<LeetcodeProblem>,
) {
    console.log('updateProblem');
    console.log(JSON.stringify(problem, null, 4));

    const resp = await request.patch('/api/database/leetcode-problem/' + id, problem);

    return resp.data.data;
}

export async function createSolution(
    request: AxiosInstance,
    solution: Partial<LeetcodeSolution[]>,
) {
    console.log('createSolution');
    console.log(JSON.stringify(solution, null, 4));

    const resp = await request.post('/api/database/leetcode-solution/batch', solution);

    return resp.data.data;
}
