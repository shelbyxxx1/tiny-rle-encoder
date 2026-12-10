import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, } from 'node:fs';
for (const _ of readdirSync('/input')) writeFileSync('/output/'+_.replace(/..$/,'out'), readFileSync('/input/'+_, 'utf8').replace(/.+\n/,'').replace(/(.)\1*/g, $ => $.length + $[0]));
