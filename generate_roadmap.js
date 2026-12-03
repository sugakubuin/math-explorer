const fs = require('fs');
const mdContent = fs.readFileSync('references/roadmap_overview_detail.md', 'utf8');

const lines = mdContent.split('\n');

const stagesMap = {
    '1': { id: 'stage-1', title: 'Stage-1：教養としての数学', topics: [] },
    '2': { id: 'stage-2', title: 'Stage-2：基本的な数学', topics: [] },
    '3': { id: 'stage-3', title: 'Stage-3：広がる数学', topics: [] },
    '4': { id: 'stage-4', title: 'Stage-4：より高度な数学', topics: [] },
    '5': { id: 'stage-5', title: 'Stage-5：より専門的な数学', topics: [] },
    'A': { id: 'stage-applied', title: '応用数学系分野', topics: [] }
};

let currentTopic = null;
let currentChapter = null;
let inChapterSection = false;

const topicMatch = /^### ([\w-]+): (.+)/;
const prereqMatch = /^前提: (.+)/;
const chapterMatch = /^- \*\*第(\d+)章: (.+)\*\*/;
const sectionLineMatch = /^  - (\d+\.\d+): (.+)$/;
const chapDescMatch = /^  - (.+)/;

/**
 * Split "title (description)" while ignoring parentheses inside $...$.
 * A description is the trailing " ( ... )" whose opening " (" is outside math.
 */
function splitTitleDesc(rest) {
    const masked = rest.replace(/\$.*?\$/g, (m) => 'x'.repeat(m.length));
    if (!masked.endsWith(')')) {
        return { title: rest.trim(), description: '' };
    }
    const idx = masked.lastIndexOf(' (');
    if (idx === -1) {
        return { title: rest.trim(), description: '' };
    }
    return {
        title: rest.slice(0, idx).trim(),
        description: rest.slice(idx + 2, -1).trim()
    };
}

for (let i = 0; i < lines.length; i++) {
    const line = lines[i].replace(/\s+$/, '');

    if (line === '## 各トピックの章構成') {
        inChapterSection = true;
        continue;
    }
    if (!inChapterSection) continue;

    const tm = line.match(topicMatch);
    if (tm) {
        currentTopic = {
            id: tm[1],
            title: tm[2].trim(),
            chapters: [],
            prerequisites: []
        };
        const stagePrefix = currentTopic.id.split('-')[0];
        if (stagesMap[stagePrefix]) {
            stagesMap[stagePrefix].topics.push(currentTopic);
        } else {
            console.warn(`Unknown stage prefix for topic ${currentTopic.id}`);
        }
        currentChapter = null;
        continue;
    }

    if (!currentTopic) continue;

    const pm = line.match(prereqMatch);
    if (pm) {
        currentTopic.prerequisites = pm[1].split('、').map(s => s.trim()).filter(Boolean);
        continue;
    }

    const cm = line.match(chapterMatch);
    if (cm) {
        currentChapter = {
            id: cm[1],
            title: cm[2],
            description: '',
            sections: []
        };
        currentTopic.chapters.push(currentChapter);
        continue;
    }

    if (!currentChapter) continue;

    const secM = line.match(sectionLineMatch);
    if (secM) {
        const { title, description } = splitTitleDesc(secM[2]);
        currentChapter.sections.push({
            id: secM[1],
            title,
            description
        });
        continue;
    }

    const cdm = line.match(chapDescMatch);
    if (cdm) {
        if (!currentChapter.description) {
            currentChapter.description = cdm[1].trim();
        } else {
            currentChapter.description += ' ' + cdm[1].trim();
        }
        continue;
    }
}

const stages = [
    stagesMap['1'], stagesMap['2'], stagesMap['3'], stagesMap['4'], stagesMap['5'], stagesMap['A']
];

function emitSection(sec, comma) {
    const parts = [
        `id: ${JSON.stringify(sec.id)}`,
        `title: ${JSON.stringify(sec.title)}`
    ];
    if (sec.description) {
        parts.push(`description: ${JSON.stringify(sec.description)}`);
    }
    return `                            { ${parts.join(', ')} }${comma}\n`;
}

let tsOutput = `export interface Section {
    id: string; // e.g. "1.1"
    title: string;
    description?: string;
}

export interface Chapter {
    id: string;
    title: string;
    description?: string;
    sections: Section[];
}

export interface Topic {
    id: string; // e.g. "1-1"
    title: string; // e.g. "線形代数学I"
    chapters: Chapter[];
    prerequisites: string[];
}

export interface Stage {
    id: string; // e.g. "stage-1"
    title: string; // e.g. "Stage-1：教養としての数学"
    topics: Topic[];
}

export const roadmapData: Stage[] = [
`;

stages.forEach((stage, sIdx) => {
    tsOutput += `    {
        id: ${JSON.stringify(stage.id)},
        title: ${JSON.stringify(stage.title)},
        topics: [
`;
    stage.topics.forEach((topic, tIdx) => {
        tsOutput += `            {
                id: ${JSON.stringify(topic.id)},
                title: ${JSON.stringify(topic.title)},
                chapters: [\n`;

        topic.chapters.forEach((chapter, cIdx) => {
            const descStr = chapter.description
                ? `, description: ${JSON.stringify(chapter.description)}`
                : '';
            tsOutput += `                    {\n`;
            tsOutput += `                        id: ${JSON.stringify(chapter.id)}, title: ${JSON.stringify(chapter.title)}${descStr},\n`;
            if (chapter.sections.length === 0) {
                tsOutput += `                        sections: []\n`;
            } else {
                tsOutput += `                        sections: [\n`;
                chapter.sections.forEach((sec, secIdx) => {
                    const comma = secIdx < chapter.sections.length - 1 ? ',' : '';
                    tsOutput += emitSection(sec, comma);
                });
                tsOutput += `                        ]\n`;
            }
            const cComma = cIdx < topic.chapters.length - 1 ? ',' : '';
            tsOutput += `                    }${cComma}\n`;
        });

        const prereqsStr = JSON.stringify(topic.prerequisites);
        const tComma = tIdx < stage.topics.length - 1 ? ',' : '';
        tsOutput += `                ],
                prerequisites: ${prereqsStr}
            }${tComma}\n`;
    });
    const sComma = sIdx < stages.length - 1 ? ',' : '';
    tsOutput += `        ]
    }${sComma}\n`;
});

tsOutput += `];

export const getAllTopics = (): Topic[] => {
    return roadmapData.flatMap(stage => stage.topics);
};

export const getTopicById = (id: string): Topic | undefined => {
    return getAllTopics().find(topic => topic.id === id);
};

export const getStageByTopicId = (topicId: string): Stage | undefined => {
    return roadmapData.find(stage => stage.topics.some(topic => topic.id === topicId));
};
`;

fs.writeFileSync('app/src/data/roadmapData.ts', tsOutput, 'utf8');

function stageSummaryName(stage) {
    return stage.id === 'stage-applied' ? '応用系' : (stage.title.split('：')[0] || stage.title);
}

function stageHeading(stage) {
    return stage.id === 'stage-applied' ? '## 応用数学系分野' : `## ${stage.title}`;
}

let simpleContent = '# 大学数学 全分野学習ロードマップ\n\n';
let totalTopics = 0;
const summaryRows = [];

for (const stage of stages) {
    simpleContent += `${stageHeading(stage)}\n\n`;
    simpleContent += '| ID | タイトル | 前提 |\n|---|---|---|\n';
    for (const topic of stage.topics) {
        const preReq = topic.prerequisites.join('、');
        simpleContent += `| ${topic.id} | ${topic.title} | ${preReq} |\n`;
    }
    simpleContent += '\n';
    summaryRows.push({ name: stageSummaryName(stage), count: stage.topics.length });
    totalTopics += stage.topics.length;
}

simpleContent += '---\n\n';
simpleContent += '## トピック数まとめ\n\n';
simpleContent += '| ステージ | トピック数 |\n|---|---|\n';
for (const row of summaryRows) {
    simpleContent += `| ${row.name} | ${row.count} |\n`;
}
simpleContent += `| **合計** | **${totalTopics}** |\n`;
simpleContent += '\n---\n';

fs.writeFileSync('references/roadmap_overview_simple.md', simpleContent, 'utf8');

const chapterCount = stages.reduce((n, s) => n + s.topics.reduce((m, t) => m + t.chapters.length, 0), 0);
const sectionCount = stages.reduce(
    (n, s) => n + s.topics.reduce((m, t) => m + t.chapters.reduce((k, c) => k + c.sections.length, 0), 0),
    0
);
const emptyChapters = [];
for (const stage of stages) {
    for (const topic of stage.topics) {
        for (const ch of topic.chapters) {
            if (ch.sections.length === 0) emptyChapters.push(`${topic.id} ch.${ch.id}`);
        }
    }
}

console.log('Successfully generated roadmapData.ts and roadmap_overview_simple.md');
console.log(`Topics: ${totalTopics}  Chapters: ${chapterCount}  Sections: ${sectionCount}`);
for (const row of summaryRows) {
    console.log(`  ${row.name}: ${row.count}`);
}
if (emptyChapters.length) {
    console.warn(`Chapters with no sections: ${emptyChapters.join(', ')}`);
}
