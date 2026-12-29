import * as fs from 'node:fs';
import * as path from 'node:path';

const RECIPE = 'Butter two 1/2-inch sourdough slices externally, sandwich 3 oz shredded medium cheddar, and cook on medium-low heat for 6 minutes total, flipping every minute to ensure an even, crisp crust.';

const outputDir = path.resolve('/output');
fs.mkdirSync(outputDir, { recursive: true });

fs.writeFileSync(path.join(outputDir, 'entry.txt'), RECIPE + '\n', 'utf-8');
