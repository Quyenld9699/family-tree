import type { Edge, Node } from '@xyflow/react';

interface TreeNodeData {
    id?: string;
    participantIds?: string[];
    childIds?: string[];
}

export interface TreeBranchHighlight {
    nodeIds: Set<string>;
    edgeIds: Set<string>;
}

/** Builds reusable graph indexes so each hover only traverses the affected branch. */
export function createTreeBranchHighlighter(nodes: Node[], edges: Edge[]) {
    const nodeById = new Map(nodes.map((node) => [node.id, node]));
    const personNodeIdsByPersonId = new Map<string, string[]>();
    const relationshipNodesByPersonId = new Map<string, Node[]>();
    const edgeById = new Map(edges.map((edge) => [edge.id, edge]));
    const edgeIdsByNodeId = new Map<string, string[]>();

    for (const node of nodes) {
        const data = node.data as TreeNodeData;
        if (node.type === 'person' && typeof data.id === 'string') {
            const matchingNodeIds = personNodeIdsByPersonId.get(data.id) || [];
            matchingNodeIds.push(node.id);
            personNodeIdsByPersonId.set(data.id, matchingNodeIds);
        }
        if (node.type !== 'relationship') continue;

        for (const personId of data.participantIds || []) {
            const relationships = relationshipNodesByPersonId.get(personId) || [];
            relationships.push(node);
            relationshipNodesByPersonId.set(personId, relationships);
        }
    }

    for (const edge of edges) {
        for (const nodeId of [edge.source, edge.target]) {
            const connectedEdges = edgeIdsByNodeId.get(nodeId) || [];
            connectedEdges.push(edge.id);
            edgeIdsByNodeId.set(nodeId, connectedEdges);
        }
    }

    return (hoveredNodeId: string): TreeBranchHighlight => {
        const nodeIds = new Set<string>();
        const edgeIds = new Set<string>();
        const startNode = nodeById.get(hoveredNodeId);
        if (!startNode || (startNode.type !== 'person' && startNode.type !== 'relationship')) return { nodeIds, edgeIds };

        const pendingPersonIds: string[] = [];
        const visitedPersonIds = new Set<string>();
        const visitedRelationshipIds = new Set<string>();

        const includePersonNodes = (personId: string) => {
            for (const personNodeId of personNodeIdsByPersonId.get(personId) || []) nodeIds.add(personNodeId);
        };

        const includeRelationship = (relationshipNode: Node) => {
            if (visitedRelationshipIds.has(relationshipNode.id)) return;
            visitedRelationshipIds.add(relationshipNode.id);
            nodeIds.add(relationshipNode.id);

            const data = relationshipNode.data as TreeNodeData;
            for (const participantId of data.participantIds || []) includePersonNodes(participantId);
            pendingPersonIds.push(...(data.childIds || []));
        };

        if (startNode.type === 'relationship') {
            includeRelationship(startNode);
        } else {
            const personId = (startNode.data as TreeNodeData).id || startNode.id;
            pendingPersonIds.push(personId);
        }

        while (pendingPersonIds.length > 0) {
            const personId = pendingPersonIds.pop()!;
            if (visitedPersonIds.has(personId)) continue;
            visitedPersonIds.add(personId);
            includePersonNodes(personId);
            for (const relationshipNode of relationshipNodesByPersonId.get(personId) || []) {
                includeRelationship(relationshipNode);
            }
        }

        const checkedEdgeIds = new Set<string>();
        for (const nodeId of nodeIds) {
            for (const edgeId of edgeIdsByNodeId.get(nodeId) || []) {
                if (checkedEdgeIds.has(edgeId)) continue;
                checkedEdgeIds.add(edgeId);
                const edge = edgeById.get(edgeId);
                if (edge && nodeIds.has(edge.source) && nodeIds.has(edge.target)) edgeIds.add(edgeId);
            }
        }

        return { nodeIds, edgeIds };
    };
}
