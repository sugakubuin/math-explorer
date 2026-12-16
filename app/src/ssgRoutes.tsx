import type { RouteRecord } from 'vite-react-ssg';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Roadmap from './pages/Roadmap';
import TopicPage from './pages/TopicPage';
import ChapterPage from './pages/ChapterPage';
import SectionPage from './pages/SectionPage';
import ExercisePage from './pages/ExercisePage';
import PrerequisiteFlowPage from './pages/PrerequisiteFlowPage';
import AboutPage from './pages/AboutPage';
import BasicsPage from './pages/BasicsPage';
import DefinitionListPage from './pages/DefinitionListPage';
import PropositionListPage from './pages/PropositionListPage';
import ContentQuizPage from './pages/ContentQuizPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import ContactPage from './pages/ContactPage';
import MathematicianTimelinePage from './pages/MathematicianTimelinePage';
import NotFoundPage from './pages/NotFoundPage';
import { roadmapData } from './data/roadmapData';
import { hasTopicContent } from './data/contentAvailability';
import { topicSlug } from './site';

/**
 * roadmapData と contentAvailability から、静的生成するパスを作る。
 * フロー、定義一覧、命題一覧、クイズはクライアント側で描画し、HTML は生成しない。
 */

function getTopicPaths(): string[] {
    return roadmapData
        .flatMap(stage => stage.topics)
        .filter(topic => hasTopicContent(topic.id))
        .map(topic => `roadmap/${topicSlug(topic.id)}`);
}

function getChapterPaths(): string[] {
    return roadmapData
        .flatMap(stage => stage.topics)
        .filter(topic => hasTopicContent(topic.id))
        .flatMap(topic =>
            topic.chapters.map(chapter => `roadmap/${topicSlug(topic.id)}/${chapter.id}`)
        );
}

function getExercisePaths(): string[] {
    return roadmapData
        .flatMap(stage => stage.topics)
        .filter(topic => hasTopicContent(topic.id))
        .flatMap(topic =>
            topic.chapters.map(chapter => `roadmap/${topicSlug(topic.id)}/${chapter.id}/exercises`)
        );
}

function getSectionPaths(): string[] {
    return roadmapData
        .flatMap(stage => stage.topics)
        .filter(topic => hasTopicContent(topic.id))
        .flatMap(topic =>
            topic.chapters.flatMap(chapter =>
                chapter.sections.map(section =>
                    `roadmap/${topicSlug(topic.id)}/${chapter.id}/${section.id}`
                )
            )
        );
}

export const routes: RouteRecord[] = [
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'roadmap',
                element: <Roadmap />,
            },
            {
                path: 'roadmap/:topicId',
                element: <TopicPage />,
                getStaticPaths: getTopicPaths,
            },
            {
                path: 'roadmap/:topicId/flow',
                element: <PrerequisiteFlowPage />,
            },
            {
                path: 'roadmap/:topicId/definitions',
                element: <DefinitionListPage />,
            },
            {
                path: 'roadmap/:topicId/definitions/quiz',
                element: <ContentQuizPage mode="definitions" />,
            },
            {
                path: 'roadmap/:topicId/propositions',
                element: <PropositionListPage />,
            },
            {
                path: 'roadmap/:topicId/propositions/quiz',
                element: <ContentQuizPage mode="propositions" />,
            },
            {
                path: 'roadmap/:topicId/:chapterId',
                element: <ChapterPage />,
                getStaticPaths: getChapterPaths,
            },
            {
                path: 'roadmap/:topicId/:chapterId/exercises',
                element: <ExercisePage />,
                getStaticPaths: getExercisePaths,
            },
            {
                path: 'roadmap/:topicId/:chapterId/:sectionId',
                element: <SectionPage />,
                getStaticPaths: getSectionPaths,
            },
            {
                path: 'mathematician-timeline',
                element: <MathematicianTimelinePage />,
            },
            {
                path: 'basics',
                element: <BasicsPage />,
            },
            {
                path: 'about',
                element: <AboutPage />,
            },
            {
                path: 'privacy',
                element: <PrivacyPolicyPage />,
            },
            {
                path: 'contact',
                element: <ContactPage />,
            },
            {
                path: '*',
                element: <NotFoundPage />,
            },
        ],
    },
];

