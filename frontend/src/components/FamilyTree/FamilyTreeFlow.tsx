import { Background, BackgroundVariant, MiniMap, ReactFlow, type Edge, type Node } from '@xyflow/react';
import { useCallback, useEffect, useMemo, memo, useRef, useSyncExternalStore } from 'react';
import React from 'react';
import PersonNode from 'src/components/PersonNode/PersonNode';
import RelationshipNode from 'src/components/RelationshipNode/RelationshipNode';
import { Person } from 'src/services/personService';
import { SpouseWithDetails } from 'src/services/spouseService';
import { ParentChildWithDetails } from 'src/services/parentChildService';
import { buildGenerations } from 'src/views/utils/generationBuilder';
import { calculateNodePositions } from 'src/views/utils/positionCalculator';
import { renderFamilyTree } from 'src/views/utils/nodeRenderer';
import { createTreeBranchHighlighter, type TreeBranchHighlight } from 'src/views/utils/treeHighlight';
import { useAuth } from 'src/context/AuthContext';
import TreePersonFinder from './TreePersonFinder';

const MAX_MINIMAP_NODES = 300;
const subscribeToDesktopViewport = (onChange: () => void) => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
};
const getIsDesktopViewport = () => window.matchMedia('(min-width: 768px)').matches;
interface TreeElementMap {
    nodes: Node[];
    edges: Edge[];
    nodeElements: Map<string, HTMLElement>;
    edgeElements: Map<string, SVGGElement>;
}

interface FamilyTreeFlowProps {
    persons: Person[];
    spouses: SpouseWithDetails[];
    parentChilds: ParentChildWithDetails[];
    searchRootPersonId: string | null;
    searchGenerations: number | null;
    onPersonNodeClick: (personData: any) => void;
    onRelationshipNodeClick: (spouseData: any) => void;
}

interface NodeClickHandlers {
    onPersonNodeClick: (personData: any) => void;
    onRelationshipNodeClick: (spouseData: any) => void;
}

const NodeClickContext = React.createContext<NodeClickHandlers | null>(null);

function PersonNodeRenderer(props: any) {
    const handlers = React.useContext(NodeClickContext);
    return <PersonNode {...props} onClick={handlers?.onPersonNodeClick} />;
}

function RelationshipNodeRenderer(props: any) {
    const handlers = React.useContext(NodeClickContext);
    return <RelationshipNode {...props} onClick={handlers?.onRelationshipNodeClick} />;
}

const nodeTypes = {
    relationship: RelationshipNodeRenderer,
    person: PersonNodeRenderer,
};

const FamilyTreeFlow: React.FC<FamilyTreeFlowProps> = ({ persons, spouses, parentChilds, searchRootPersonId, searchGenerations, onPersonNodeClick, onRelationshipNodeClick }) => {
    const { user } = useAuth();
    const clearHighlightFrame = useRef<number | null>(null);
    const activeBranch = useRef<TreeBranchHighlight | null>(null);
    const treeElementMap = useRef<TreeElementMap | null>(null);
    const isDesktopViewport = useSyncExternalStore(subscribeToDesktopViewport, getIsDesktopViewport, () => false);
    const { nodes, edges } = useMemo(() => {
        if (persons.length === 0) {
            return { nodes: [], edges: [] };
        }

        // Find ROOT_PERSON_ID
        const ROOT_PERSON_ID = searchRootPersonId || persons.find((p) => p.cccd == '0x00001')?._id || persons[0]?._id;

        // Build maps
        const personMap = new Map<string, Person>();
        const spouseMap = new Map<string, SpouseWithDetails[]>();
        const childrenMap = new Map<string, ParentChildWithDetails[]>();

        persons.forEach((p) => personMap.set(p._id!, p));

        spouses.forEach((spouse) => {
            const husbandId = typeof spouse.husband === 'string' ? spouse.husband : spouse.husband._id;
            const wifeId = typeof spouse.wife === 'string' ? spouse.wife : spouse.wife._id;

            if (husbandId) {
                if (!spouseMap.has(husbandId)) spouseMap.set(husbandId, []);
                spouseMap.get(husbandId)!.push(spouse);
            }
            if (wifeId) {
                if (!spouseMap.has(wifeId)) spouseMap.set(wifeId, []);
                spouseMap.get(wifeId)!.push(spouse);
            }
        });

        parentChilds.forEach((pc) => {
            const parentId = typeof pc.parent === 'string' ? pc.parent : pc.parent._id;
            if (parentId) {
                if (!childrenMap.has(parentId)) childrenMap.set(parentId, []);
                childrenMap.get(parentId)!.push(pc);
            }
        });

        // Build generations
        const { generations, personGeneration } = buildGenerations(ROOT_PERSON_ID!, personMap, spouseMap, childrenMap, searchGenerations || undefined);

        // Calculate positions
        const { nodeXPositions, relationshipXPositions, spouseNodeXPositions } = calculateNodePositions(generations, spouseMap, childrenMap, personGeneration, personMap);

        // Render tree
        const tree = renderFamilyTree(generations, spouseMap, childrenMap, personGeneration, nodeXPositions, relationshipXPositions, spouseNodeXPositions);

        // Public tree uses React Flow's curved Bezier edges for a softer overview.
        // Keep the established orthogonal connectors in authenticated workspaces.
        if (!user) {
            return { ...tree, edges: tree.edges.map((edge) => ({ ...edge, type: 'default' as const })) };
        }

        return tree;
    }, [persons, spouses, parentChilds, searchRootPersonId, searchGenerations, user]);

    const nodeTypesById = useMemo(() => new Map(nodes.map((node) => [node.id, node.type])), [nodes]);
    const findTreeElements = useCallback(() => {
        if (treeElementMap.current?.nodes === nodes && treeElementMap.current.edges === edges) return treeElementMap.current;

        treeElementMap.current?.nodeElements.forEach((element) => element.classList.remove('tree-branch-highlighted', 'tree-branch-dimmed'));
        treeElementMap.current?.edgeElements.forEach((element) => element.classList.remove('tree-branch-edge-highlighted', 'tree-branch-edge-dimmed'));
        activeBranch.current = null;

        const flowElement = document.querySelector('.react-flow');
        if (!flowElement) return null;

        const nodeElements = new Map<string, HTMLElement>();
        const edgeElements = new Map<string, SVGGElement>();
        flowElement.querySelectorAll<HTMLElement>('.react-flow__node[data-id]').forEach((element) => {
            const nodeId = element.dataset.id;
            const nodeType = nodeId ? nodeTypesById.get(nodeId) : undefined;
            if (nodeId && (nodeType === 'person' || nodeType === 'relationship')) nodeElements.set(nodeId, element);
        });
        flowElement.querySelectorAll<SVGGElement>('.react-flow__edge[data-id]').forEach((element) => {
            const edgeId = element.dataset.id;
            if (edgeId) edgeElements.set(edgeId, element);
        });

        treeElementMap.current = { nodes, edges, nodeElements, edgeElements };
        return treeElementMap.current;
    }, [edges, nodeTypesById, nodes]);

    const clearBranchHighlight = useCallback(() => {
        const elements = findTreeElements();
        if (!elements) return;

        elements.nodeElements.forEach((element) => element.classList.remove('tree-branch-highlighted', 'tree-branch-dimmed'));
        elements.edgeElements.forEach((element) => element.classList.remove('tree-branch-edge-highlighted', 'tree-branch-edge-dimmed'));
        activeBranch.current = null;
        clearHighlightFrame.current = null;
    }, [findTreeElements]);

    const branchHighlighter = useMemo(() => createTreeBranchHighlighter(nodes, edges), [edges, nodes]);
    const handleNodeMouseEnter = useCallback((_event: React.MouseEvent, node: Node) => {
        if (node.type !== 'person' && node.type !== 'relationship') return;

        if (clearHighlightFrame.current !== null) {
            cancelAnimationFrame(clearHighlightFrame.current);
            clearHighlightFrame.current = null;
        }

        const elements = findTreeElements();
        if (!elements) return;

        const previous = activeBranch.current;
        const next = branchHighlighter(node.id);
        if (!previous) {
            elements.nodeElements.forEach((element) => element.classList.add('tree-branch-dimmed'));
            elements.edgeElements.forEach((element) => element.classList.add('tree-branch-edge-dimmed'));
        }

        for (const id of previous?.nodeIds || []) {
            if (next.nodeIds.has(id)) continue;
            elements.nodeElements.get(id)?.classList.remove('tree-branch-highlighted');
            elements.nodeElements.get(id)?.classList.add('tree-branch-dimmed');
        }
        for (const id of next.nodeIds) {
            if (previous?.nodeIds.has(id)) continue;
            elements.nodeElements.get(id)?.classList.remove('tree-branch-dimmed');
            elements.nodeElements.get(id)?.classList.add('tree-branch-highlighted');
        }
        for (const id of previous?.edgeIds || []) {
            if (next.edgeIds.has(id)) continue;
            elements.edgeElements.get(id)?.classList.remove('tree-branch-edge-highlighted');
            elements.edgeElements.get(id)?.classList.add('tree-branch-edge-dimmed');
        }
        for (const id of next.edgeIds) {
            if (previous?.edgeIds.has(id)) continue;
            elements.edgeElements.get(id)?.classList.remove('tree-branch-edge-dimmed');
            elements.edgeElements.get(id)?.classList.add('tree-branch-edge-highlighted');
        }
        activeBranch.current = next;
    }, [branchHighlighter, findTreeElements]);

    const handleNodeMouseLeave = useCallback(() => {
        if (clearHighlightFrame.current !== null) cancelAnimationFrame(clearHighlightFrame.current);
        clearHighlightFrame.current = requestAnimationFrame(clearBranchHighlight);
    }, [clearBranchHighlight]);

    useEffect(() => () => {
        if (clearHighlightFrame.current !== null) cancelAnimationFrame(clearHighlightFrame.current);
    }, []);

    const visiblePeople = useMemo(() => {
        const peopleById = new Map<string, { id: string; name: string }>();
        for (const node of nodes) {
            if (node.type !== 'person' || typeof node.data.name !== 'string') continue;
            const personId = typeof node.data.id === 'string' ? node.data.id : node.id;
            const existing = peopleById.get(personId);
            // Prefer the actual person node if the same person also appears as an incoming spouse node.
            if (!existing || node.id === personId) peopleById.set(personId, { id: node.id, name: node.data.name });
        }
        return [...peopleById.values()];
    }, [nodes]);

    const nodeClickHandlers = useMemo(() => ({ onPersonNodeClick, onRelationshipNodeClick }), [onPersonNodeClick, onRelationshipNodeClick]);
    return (
        <NodeClickContext.Provider value={nodeClickHandlers}>
            <style>{`
                .react-flow__node[data-id^="gen_"] .react-flow__handle {
                    display: none !important;
                }
                /* Larger touch targets for ReactFlow controls on mobile */
                .react-flow__controls-button {
                    width: 32px !important;
                    height: 32px !important;
                }
            `}</style>
            <ReactFlow
                nodeTypes={nodeTypes}
                nodes={nodes}
                edges={edges}
                onNodeMouseEnter={handleNodeMouseEnter}
                onNodeMouseLeave={handleNodeMouseLeave}
                minZoom={0.05}
                panOnScroll
                zoomOnPinch
            >
                {isDesktopViewport && nodes.length <= MAX_MINIMAP_NODES && <MiniMap />}
                <TreePersonFinder people={visiblePeople} />
                <Background
                    variant={BackgroundVariant.Dots}
                    gap={20}
                    size={1.25}
                    color="var(--tree-dot-color)"
                />
            </ReactFlow>
        </NodeClickContext.Provider>
    );
};

export default memo(FamilyTreeFlow);
