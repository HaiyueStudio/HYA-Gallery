import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const tsc=fileURLToPath(new URL('../../Engine/node_modules/typescript/bin/tsc',import.meta.url));
const result=spawnSync(process.execPath,[tsc,'-p','tsconfig.json'],{stdio:'inherit'});process.exitCode=result.status??1;
