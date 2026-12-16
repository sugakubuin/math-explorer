import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ArrowRight } from 'lucide-react';
import {
    ReactFlow,
    ReactFlowProvider,
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    useNodesInitialized,
    useReactFlow,
    Position,
    type Node,
    type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';
import { roadmapData, getTopicById, type Topic } from '../data/roadmapData';
import RoadmapNode from '../components/roadmap/RoadmapNode';
import MathText from '../components/math/MathText';
import SEO from '../components/seo/SEO';
import { topicSlug, topicIdFromSlug } from '../site';

const nodeTypes = {
    custom: RoadmapNode,
};

const fallbackWidth = 200;
const fallbackHeight = 80;

const rootLabels = new Set(['高校数学', 'なし', '基礎的な数学的思考力']);

const nodeWidthOf = (node: Node) => node.measured?.width || fallbackWidth;
const nodeHeightOf = (node: Node) => node.measured?.height || fallbackHeight;

const centerOf = (node: Node) => ({
    x: node.position.x + nodeWidthOf(node) / 2,
    y: node.position.y + nodeHeightOf(node) / 2,
});

const placeCenter = (node: Node, cx: number, cy: number) => {
    node.position = {
        x: cx - nodeWidthOf(node) / 2,
        y: cy - nodeHeightOf(node) / 2,
    };
};

const median = (values: number[]) => {
    if (values.length === 0) return null;
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

const orient = (p: { x: number; y: number }, q: { x: number; y: number }, r: { x: number; y: number }) => {
    return Math.sign((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x));
};

const segmentsCross = (
    p: { x: number; y: number },
    q: { x: number; y: number },
    r: { x: number; y: number },
    s: { x: number; y: number },
) => {
    const o1 = orient(p, q, r);
    const o2 = orient(p, q, s);
    const o3 = orient(r, s, p);
    const o4 = orient(r, s, q);
    return o1 !== o2 && o3 !== o4 && o1 !== 0 && o2 !== 0 && o3 !== 0 && o4 !== 0;
};

// dagre leaves nodes in the order it first saw them when that does not cut its own straight-edge count.
// The page draws horizontal-tangent curves, and a curve that runs through another node looks worse than a crossing in the gap.
const orderColumnsByCrossings = (nodes: Node[], edges: Edge[]) => {
    if (nodes.length < 2 || edges.length < 2) return;

    const byId = new Map(nodes.map((node) => [node.id, node]));
    const predecessors = new Map<string, string[]>();
    const successors = new Map<string, string[]>();
    nodes.forEach((node) => {
        predecessors.set(node.id, []);
        successors.set(node.id, []);
    });
    const graphEdges = edges.filter((edge) => byId.has(edge.source) && byId.has(edge.target));
    graphEdges.forEach((edge) => {
        successors.get(edge.source)?.push(edge.target);
        predecessors.get(edge.target)?.push(edge.source);
    });

    const columns = new Map<number, Node[]>();
    nodes.forEach((node) => {
        const key = Math.round(centerOf(node).x);
        const column = columns.get(key) ?? [];
        column.push(node);
        columns.set(key, column);
    });
    const columnKeys = [...columns.keys()].sort((a, b) => a - b);
    columnKeys.forEach((key) => {
        columns.get(key)?.sort((a, b) => centerOf(a).y - centerOf(b).y);
    });

    const endpoint = (id: string, side: 'source' | 'target') => {
        const node = byId.get(id);
        if (!node) return null;
        const center = centerOf(node);
        return {
            x: side === 'source' ? node.position.x + nodeWidthOf(node) : node.position.x,
            y: center.y,
        };
    };

    const curveOf = (edge: Edge) => {
        const p0 = endpoint(edge.source, 'source');
        const p3 = endpoint(edge.target, 'target');
        if (!p0 || !p3) return [];
        const midX = (p0.x + p3.x) / 2;
        const p1 = { x: midX, y: p0.y };
        const p2 = { x: midX, y: p3.y };
        const points: { x: number; y: number }[] = [];
        const steps = 16;
        for (let step = 0; step <= steps; step++) {
            const t = step / steps;
            const u = 1 - t;
            points.push({
                x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
                y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
            });
        }
        return points;
    };

    const layoutScore = () => {
        const curves = graphEdges.map(curveOf);
        let crosses = 0;
        for (let i = 0; i < graphEdges.length; i++) {
            for (let j = i + 1; j < graphEdges.length; j++) {
                const a = graphEdges[i];
                const b = graphEdges[j];
                if (a.source === b.source || a.target === b.target || a.source === b.target || a.target === b.source) continue;
                let hit = false;
                for (let ia = 0; ia < curves[i].length - 1 && !hit; ia++) {
                    for (let ib = 0; ib < curves[j].length - 1; ib++) {
                        if (segmentsCross(curves[i][ia], curves[i][ia + 1], curves[j][ib], curves[j][ib + 1])) {
                            hit = true;
                            break;
                        }
                    }
                }
                if (hit) crosses++;
            }
        }
        let throughNodes = 0;
        graphEdges.forEach((edge, index) => {
            nodes.forEach((node) => {
                if (node.id === edge.source || node.id === edge.target) return;
                const left = node.position.x + 4;
                const right = node.position.x + nodeWidthOf(node) - 4;
                const top = node.position.y + 4;
                const bottom = node.position.y + nodeHeightOf(node) - 4;
                for (let step = 1; step < curves[index].length - 1; step++) {
                    const point = curves[index][step];
                    if (point.x > left && point.x < right && point.y > top && point.y < bottom) {
                        throughNodes++;
                        break;
                    }
                }
            });
        });
        let bend = 0;
        graphEdges.forEach((edge) => {
            const source = endpoint(edge.source, 'source');
            const target = endpoint(edge.target, 'target');
            if (!source || !target) return;
            const dy = source.y - target.y;
            const dx = Math.max(Math.abs(target.x - source.x), 1);
            bend += (dy * dy) / dx;
        });
        return { throughNodes, crosses, bend };
    };

    const better = (next: { throughNodes: number; crosses: number; bend: number }, prev: { throughNodes: number; crosses: number; bend: number }) => {
        const nextWeight = next.throughNodes * 2 + next.crosses;
        const prevWeight = prev.throughNodes * 2 + prev.crosses;
        if (nextWeight !== prevWeight) return nextWeight < prevWeight;
        return next.bend < prev.bend;
    };

    const snapshot = () => nodes.map((node) => ({ id: node.id, position: { ...node.position } }));
    const restore = (shot: { id: string; position: { x: number; y: number } }[]) => {
        const positions = new Map(shot.map((item) => [item.id, item.position]));
        nodes.forEach((node) => {
            const position = positions.get(node.id);
            if (position) node.position = { ...position };
        });
    };

    let bestScore = layoutScore();
    let best = snapshot();
    const consider = () => {
        const score = layoutScore();
        if (better(score, bestScore)) {
            bestScore = score;
            best = snapshot();
        }
    };

    const neighborMedian = (ids: string[]) => median(ids.map((id) => centerOf(byId.get(id)!).y));

    for (let pass = 0; pass < 4; pass++) {
        const useSuccessors = pass % 2 === 0;
        const keys = useSuccessors ? [...columnKeys].reverse() : columnKeys;
        keys.forEach((key) => {
            const column = columns.get(key);
            if (!column || column.length < 2) return;
            const slots = column.map((node) => centerOf(node).y).sort((a, b) => a - b);
            column.sort((a, b) => {
                const ma = neighborMedian((useSuccessors ? successors : predecessors).get(a.id) ?? []);
                const mb = neighborMedian((useSuccessors ? successors : predecessors).get(b.id) ?? []);
                if (ma === null && mb === null) return 0;
                if (ma === null) return 1;
                if (mb === null) return -1;
                return ma - mb;
            });
            column.forEach((node, index) => {
                placeCenter(node, centerOf(node).x, slots[index]);
            });
        });
        consider();
    }

    for (let guard = 0; guard < 20; guard++) {
        let changed = false;
        columnKeys.forEach((key) => {
            const column = columns.get(key);
            if (!column) return;
            for (let index = 0; index < column.length - 1; index++) {
                const before = layoutScore();
                const upper = column[index];
                const lower = column[index + 1];
                const upperCenter = centerOf(upper);
                const lowerCenter = centerOf(lower);
                placeCenter(upper, upperCenter.x, lowerCenter.y);
                placeCenter(lower, lowerCenter.x, upperCenter.y);
                if (better(layoutScore(), before)) {
                    column[index] = lower;
                    column[index + 1] = upper;
                    changed = true;
                    consider();
                } else {
                    placeCenter(upper, upperCenter.x, upperCenter.y);
                    placeCenter(lower, lowerCenter.x, lowerCenter.y);
                }
            }
        });
        if (!changed) break;
    }

    restore(best);

    // Keep the column order, then slide nodes vertically so short edges sit nearer to horizontal.
    const nodeSep = 40;
    const gapBetween = (upper: Node, lower: Node) => nodeSep + nodeHeightOf(upper) / 2 + nodeHeightOf(lower) / 2;
    const enforceGaps = (column: Node[], index: number) => {
        for (let lowerIndex = index + 1; lowerIndex < column.length; lowerIndex++) {
            const minY = centerOf(column[lowerIndex - 1]).y + gapBetween(column[lowerIndex - 1], column[lowerIndex]);
            const lower = column[lowerIndex];
            if (centerOf(lower).y < minY) placeCenter(lower, centerOf(lower).x, minY);
        }
        for (let upperIndex = index - 1; upperIndex >= 0; upperIndex--) {
            const maxY = centerOf(column[upperIndex + 1]).y - gapBetween(column[upperIndex], column[upperIndex + 1]);
            const upper = column[upperIndex];
            if (centerOf(upper).y > maxY) placeCenter(upper, centerOf(upper).x, maxY);
        }
    };

    const shifts = [0, -40, 40, -80, 80, -120, 120, -180, 180, -240, 240];
    for (let sweep = 0; sweep < 4; sweep++) {
        let changed = false;
        columnKeys.forEach((key) => {
            const column = columns.get(key);
            if (!column) return;
            column.sort((a, b) => centerOf(a).y - centerOf(b).y);
            column.forEach((node, index) => {
                const neighborIds = [...(predecessors.get(node.id) ?? []), ...(successors.get(node.id) ?? [])];
                const baseY = centerOf(node).y;
                const candidates = [
                    ...neighborIds.map((id) => centerOf(byId.get(id)!).y),
                    ...shifts.map((shift) => baseY + shift),
                ];
                candidates.forEach((y) => {
                    if (Math.abs(y - centerOf(node).y) < 1) return;
                    const saved = snapshot();
                    placeCenter(node, centerOf(node).x, y);
                    enforceGaps(column, index);
                    if (better(layoutScore(), bestScore)) {
                        bestScore = layoutScore();
                        best = snapshot();
                        changed = true;
                    } else {
                        restore(saved);
                    }
                });
            });
        });
        if (!changed) break;
    }

    restore(best);
};

const getLayoutedElements = (nodes: Node[], edges: Edge[]) => {
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));
    dagreGraph.setGraph({
        rankdir: 'LR',
        ranksep: 70,
        nodesep: 40,
        edgesep: 10,
    });

    nodes.forEach((node) => {
        dagreGraph.setNode(node.id, {
            width: node.measured?.width || fallbackWidth,
            height: node.measured?.height || fallbackHeight,
        });
    });

    edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    const layoutedNodes = nodes.map((node) => {
        const layout = dagreGraph.node(node.id);
        return {
            ...node,
            targetPosition: Position.Left,
            sourcePosition: Position.Right,
            position: {
                x: layout.x - layout.width / 2,
                y: layout.y - layout.height / 2,
            },
        };
    });

    orderColumnsByCrossings(layoutedNodes, edges);

    return { nodes: layoutedNodes, edges };
};

const buildGraph = (targetTopic: Topic) => {
    const prerequisiteIds = new Set<string>();
    const edgesList: { source: string; target: string }[] = [];

    const traverse = (currentId: string) => {
        prerequisiteIds.add(currentId);
        const topic = getTopicById(currentId);
        if (!topic) return;

        topic.prerequisites?.forEach((preReq) => {
            if (rootLabels.has(preReq)) {
                prerequisiteIds.add(preReq);
                edgesList.push({ source: preReq, target: currentId });
            } else if (preReq.match(/^[A-Z0-9]+-[0-9]+$/)) {
                edgesList.push({ source: preReq, target: currentId });
                if (!prerequisiteIds.has(preReq)) {
                    traverse(preReq);
                }
            }
        });
    };

    traverse(targetTopic.id);

    const nodes: Node[] = [];
    prerequisiteIds.forEach((id) => {
        if (rootLabels.has(id)) {
            nodes.push({
                id,
                type: 'custom',
                data: { label: id, id: 'root', stage: 'root' },
                position: { x: 0, y: 0 },
                targetPosition: Position.Left,
                sourcePosition: Position.Right,
            });
            return;
        }

        const topic = getTopicById(id);
        if (!topic) return;
        const stage = roadmapData.find((item) => item.topics.some((entry) => entry.id === topic.id));
        nodes.push({
            id,
            type: 'custom',
            data: { label: topic.title, id: topic.id, stage: stage ? stage.id : 'stage-1' },
            position: { x: 0, y: 0 },
            targetPosition: Position.Left,
            sourcePosition: Position.Right,
        });
    });

    const edges: Edge[] = edgesList.map((edge) => ({
        id: `e-${edge.source}-${edge.target}`,
        source: edge.source,
        target: edge.target,
        sourceHandle: 's-right',
        targetHandle: 't-left',
        type: 'bezier',
        animated: true,
        style: { stroke: '#94a3b8', strokeWidth: 1.5 },
        interactionWidth: 0,
    }));

    return { nodes, edges };
};

function FlowCanvas({ targetTopic }: { targetTopic: Topic }) {
    const navigate = useNavigate();
    const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
    const [readyTopicId, setReadyTopicId] = useState<string | null>(null);
    const nodesInitialized = useNodesInitialized();
    const { fitView } = useReactFlow();
    const elementsRef = useRef({ nodes, edges });
    const fitViewRef = useRef(fitView);
    const laidOutKey = useRef('');
    const layoutToken = useRef(0);
    const fittedToken = useRef(0);
    elementsRef.current = { nodes, edges };
    fitViewRef.current = fitView;

    useEffect(() => {
        const graph = buildGraph(targetTopic);
        setNodes(graph.nodes);
        setEdges(graph.edges);
    }, [targetTopic, setNodes, setEdges]);

    const measureKey = nodesInitialized
        ? nodes
            .map((node) => `${node.id}:${Math.round(node.measured?.width ?? 0)}x${Math.round(node.measured?.height ?? 0)}`)
            .sort()
            .join('|')
        : '';

    useEffect(() => {
        if (!measureKey || laidOutKey.current === measureKey) return;
        const current = elementsRef.current;
        if (!current.nodes.some((node) => node.id === targetTopic.id)) return;

        laidOutKey.current = measureKey;
        layoutToken.current += 1;
        const layouted = getLayoutedElements(current.nodes, current.edges);
        setNodes(layouted.nodes);
        setEdges(layouted.edges);
    }, [measureKey, targetTopic.id, setNodes, setEdges]);

    useLayoutEffect(() => {
        if (layoutToken.current === 0 || fittedToken.current === layoutToken.current) return;
        fittedToken.current = layoutToken.current;
        fitViewRef.current({ padding: 0.2, duration: 0 });
        setReadyTopicId(targetTopic.id);
    }, [nodes, edges, targetTopic.id]);

    const onNodeClick = (_: React.MouseEvent, node: Node) => {
        if (rootLabels.has(node.id)) return;
        navigate(`/roadmap/${topicSlug(node.id)}`);
    };

    const ready = readyTopicId === targetTopic.id;

    return (
        <div className={`flex-1 relative w-full h-full transition-opacity duration-150 ${ready ? 'opacity-100' : 'opacity-0'}`}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onNodeClick={onNodeClick}
                nodeTypes={nodeTypes}
                minZoom={0.1}
                nodesDraggable={false}
                nodesConnectable={false}
                elementsSelectable={false}
            >
                <Controls className="bg-white shadow-xl border-gray-100 rounded-lg overflow-hidden mb-8 md:mb-4" />
                <Background color="#cbd5e1" gap={16} />
            </ReactFlow>
        </div>
    );
}

export default function PrerequisiteFlowPage() {
    const { topicId: slug } = useParams();
    const topicId = topicIdFromSlug(slug);
    const targetTopic = getTopicById(topicId || '');

    if (!targetTopic) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                <SEO title="Topic not found | Math Explorer" noindex />
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Topic not found</h1>
                    <Link to="/roadmap" className="text-primary hover:underline mt-4 inline-block">
                        Return to Roadmap
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-[calc(100dvh-4rem)] md:h-[calc(100dvh-5rem)] bg-slate-50 dark:bg-slate-950">
            <SEO
                title={`前提フロー | ${targetTopic.title} | Math Explorer`}
                description={`${targetTopic.title}の前提科目の関係を図で示します。`}
                url={`/roadmap/${topicSlug(targetTopic.id)}/flow`}
            />
            <div className="bg-white border-b border-blue-100 shadow-sm z-30 dark:bg-slate-900 dark:border-slate-800 shrink-0 relative">
                <div className="container mx-auto px-6 md:px-8 py-4">
                    <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-2">
                        <Link to={`/roadmap/${topicSlug(targetTopic.id)}`} className="hover:text-primary transition-colors flex items-center shrink-0">
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            {targetTopic.id} <MathText text={targetTopic.title} />
                        </Link>
                        <ArrowRight className="h-4 w-4 mx-2 shrink-0" />
                        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">前提フロー</span>
                    </div>
                </div>
            </div>

            <ReactFlowProvider>
                <FlowCanvas key={targetTopic.id} targetTopic={targetTopic} />
            </ReactFlowProvider>
        </div>
    );
}
