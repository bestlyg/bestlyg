import { execSync } from 'child_process';
import dotenv from 'dotenv';
import {
    ConfigurationSchema,
    getConfiguration,
    getDirname,
    getResolveFunction,
    Logger,
} from '@bestlyg/server-shared';

const logger = new Logger({ prefix: 'DEPLOY' });
const envFileName = '.env';
const resolve = getResolveFunction(getDirname(import.meta.url), 1);

dotenv.config({ path: resolve('node_modules', '@bestlyg', 'server-shared', envFileName) });
dotenv.config({ path: resolve(envFileName) });

const config = ConfigurationSchema.parse(getConfiguration());

const run = async (cmd: string) => {
    logger.info(cmd);
    execSync(cmd, { stdio: 'inherit' });
    // await $`${cmd}`.stdio('inherit', 'inherit', 'inherit');
};
const homePath = process.env.HOME;

const dbName = 'best_data';
const envDistPath = resolve(
    config.ssh.projectPath,
    'packages',
    'shared',
    'server-shared',
    envFileName,
);
const sqlDistPath = `/root/${dbName}.sql`;
const dumpPath = resolve('dist', dbName + '.sql');

// backup
// await run(`cp -rf ${resolve(homePath, '.zshrc')} ${resolve('packages', 'static', '.zshrc')}`);
// db
await run(`PGPASSWORD=root pg_dump -h localhost -p 5432 -U root -f ${dumpPath} ${dbName} -c`);
// await run('pnpm --filter @bestlyg/client run deploy');
// await run(`scp -r ${dumpPath} ${config.ssh.username}@${config.ssh.ip}:${sqlDistPath}`);
// await run(
//     `scp -r ${resolve('node_modules', '@bestlyg', 'server-shared', envFileName)} ${config.ssh.username}@${config.ssh.ip}:${envDistPath}`,
// );

// const serverName = `bestlyg-server`;

// const commands = [
//     'source /root/.bashrc',
//     `cd ${config.ssh.projectPath}`,
//     `PGPASSWORD=root psql -d best_data -U root -h localhost -p 5432 < ${sqlDistPath}`,
//     `pm2 del ${serverName}`,
//     `git reset --hard`,
//     `git clean -fd`,
//     `git pull`,
//     // 'pnpm i --frozen-lockfile',
//     `pnpm --filter @xidl/core run build`,
//     `pnpm --filter @xidl/typescript-core run build`,
//     `pnpm --filter @xidl/typescript-client run build`,
//     `pnpm --filter @xidl/typescript-server run build`,
//     `pnpm --filter @bestlyg/core-shared run build`,
//     `pnpm --filter @bestlyg/client-shared run build`,
//     `pnpm --filter @bestlyg/server-shared run build`,
//     `pnpm --filter @bestlyg/cli run build`,
//     `pnpm --filter @bestlyg/leetcode run build`,
//     `pnpm --filter @bestlyg/server run build`,
//     `pm2 start ${config.ssh.projectPath}/packages/server/ecosystem.config.cjs`,
// ];
// console.log(
//     '===[SERVER COMMAND]===\n',
//     `ssh -T ${config.ssh.username}@${config.ssh.ip} "${commands.join('; ')}"`,
//     commands.join('\n'),
// );
// execSync(`ssh -T ${config.ssh.username}@${config.ssh.ip} "${commands.join('; ')}"`, {
//     stdio: 'inherit',
// });

// // echo Deploy Project
// // docker-compose up -d --force-recreate --build
// // echo(`pm2 delete ${serverName}`);
// // try {
// //     await $`pm2 delete ${serverName}`;
// // } catch (e) {
// //     echo(e);
// // }

// // echo(`git reset --hard`);
// // await $`git reset --hard`;
// // echo(`git clean -fd`);
// // await $`git clean -fd`;
// // echo(`git pull`);
// // await $`git pull`;
// // echo(`pnpm i --frozen-lockfile --ignore-scripts`);
// // await $`pnpm i --frozen-lockfile --ignore-scripts`;

// // pnpm run build
// // echo(`pnpm --filter leetcode build`)
// // pnpm --filter leetcode build
// // echo(`rm -rf ./packages/site/docs/leetcode`)
// // rm -rf ./packages/site/docs/leetcode
// // echo(`cp -rf ./packages/leetcode/dist ./packages/site/docs/leetcode`)
// // cp -rf ./packages/leetcode/dist ./packages/site/docs/leetcode
// // echo(`pnpm --filter site build`)
// // pnpm --filter site build

// // echo(`pnpm --filter @bestlyg/server build`);
// // await $`pnpm --filter @bestlyg/server build`;

// // echo(`pnpm --filter @bestlyg/server deploy:pm2`);
// // await $`pnpm --filter @bestlyg/server deploy:pm2`;

// // 强制重新编译容器
// // docker-compose down
// // docker rmi bestlyg-api
// // nginx
// // rm -rf /etc/nginx/conf.d
// // cp -r nginx/server /etc/nginx/conf.d
// // nginx -s reload
// // echo(`sudo pm2 start packages/server/dist/main.mjs --name ${serverName}`);
// // await $`sudo pm2 start packages/server/dist/main.mjs --name ${serverName}`;

// // docker-compose up -d --force-recreate --build

// // 定制镜像
// // docker build -t myapp:pm2 ./backend

// // 重启启动容器
// // docker stop myapp
// // docker rm myapp
// // docker run --name myapp -p 3000:3000  -d myapp:pm2
// // zip -vr ./packages/site/build/site.zip ./packages/site/build
// // scp -r ./packages/site/build/site.zip ubuntu@101.34.26.179:~/site.zip
