import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
for (const name of readdirSync('/input')) writeFileSync('/output/'+name.replace(/..$/,'out'), readFileSync('/input/'+name, 'utf8').replace(/.+\n/,'').replace(/(.)\1*/g, line => line.length + line[0]));
