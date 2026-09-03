import fs from 'fs';
const basePath = 'D:/faunatv_jop/faunatv-wep/scripts/blog-engine/content';
const files = ['huia.mjs', 'falkland-islands-wolf.mjs', 'javan-tiger.mjs', 'golden-toad.mjs'];

for (const file of files) {
    const content = fs.readFileSync(basePath + '/' + file, 'utf8');
    
    const enMatch = content.match(/en:\s*\{[\s\S]*?markdown:\s*\x60([\s\S]*?)\x60/);
    const arMatch = content.match(/ar:\s*\{[\s\S]*?markdown:\s*\x60([\s\S]*?)\x60/);
    
    const enWords = enMatch ? enMatch[1].split(/\s+/).filter(w => w.length > 0).length : 0;
    const arWords = arMatch ? arMatch[1].split(/\s+/).filter(w => w.length > 0).length : 0;
    
    const enH2s = enMatch ? (enMatch[1].match(/##\s/g) || []).length : 0;
    const arH2s = arMatch ? (arMatch[1].match(/##\s/g) || []).length : 0;
    
    console.log(file + ':');
    console.log('  EN words: ' + enWords + (enWords >= 850 ? ' OK' : ' TOO LOW'));
    console.log('  AR words: ' + arWords + (arWords >= 700 ? ' OK' : ' TOO LOW'));
    console.log('  EN H2s: ' + enH2s + (enH2s >= 3 ? ' OK' : ' TOO LOW'));
    console.log('  AR H2s: ' + arH2s + (arH2s >= 3 ? ' OK' : ' TOO LOW'));
    console.log('');
}
