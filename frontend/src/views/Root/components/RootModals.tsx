'use client';
import dynamic from 'next/dynamic';
import { Person } from 'src/services/personService';
import { SpouseWithDetails } from 'src/services/spouseService';

const PersonDetailModal = dynamic(() => import('src/components/PersonDetailModal/PersonDetailModal'));
const AddSpouseModal = dynamic(() => import('src/components/AddSpouseModal/AddSpouseModal'));
const AddChildModal = dynamic(() => import('src/components/AddChildModal/AddChildModal'));
const AddPersonModal = dynamic(() => import('src/components/AddPersonModal/AddPersonModal'));
const RelationshipDetailModal = dynamic(() => import('src/components/RelationshipDetailModal/RelationshipDetailModal'));

interface RootModalsProps {
    personDetailModalOpen: boolean;
    setPersonDetailModalOpen: (open: boolean) => void;

    addSpouseModalOpen: boolean;
    setAddSpouseModalOpen: (open: boolean) => void;

    addChildModalOpen: boolean;
    setAddChildModalOpen: (open: boolean) => void;

    addPersonModalOpen: boolean;
    setAddPersonModalOpen: (open: boolean) => void;

    relationshipDetailModalOpen: boolean;
    setRelationshipDetailModalOpen: (open: boolean) => void;


    selectedPerson: Person | null;
    selectedSpouse: SpouseWithDetails | null;
    selectedSpouseIdForChild: string | null;

    onAddSpouseFromPerson: (person: Person) => void;
    onAddChildFromSpouse: (spouseId: string) => void;

    onSpouseSuccess: () => void;
    onChildSuccess: () => void;
    onPersonSuccess: () => void;
    onRefetch: () => void;
}

export default function RootModals({
    personDetailModalOpen,
    setPersonDetailModalOpen,
    addSpouseModalOpen,
    setAddSpouseModalOpen,
    addChildModalOpen,
    setAddChildModalOpen,
    addPersonModalOpen,
    setAddPersonModalOpen,
    relationshipDetailModalOpen,
    setRelationshipDetailModalOpen,
    selectedPerson,
    selectedSpouse,
    selectedSpouseIdForChild,
    onAddSpouseFromPerson,
    onAddChildFromSpouse,
    onSpouseSuccess,
    onChildSuccess,
    onPersonSuccess,
    onRefetch,
}: RootModalsProps) {
    return (
        <>
            {personDetailModalOpen && <PersonDetailModal
                isOpen={personDetailModalOpen}
                onClose={() => setPersonDetailModalOpen(false)}
                person={selectedPerson}
                onAddSpouse={onAddSpouseFromPerson}
                onAddChild={onAddChildFromSpouse}
                onUpdate={onRefetch}
            />}
            {addSpouseModalOpen && <AddSpouseModal isOpen onClose={() => setAddSpouseModalOpen(false)} onSuccess={onSpouseSuccess} person={selectedPerson} />}
            {addChildModalOpen && <AddChildModal isOpen onClose={() => setAddChildModalOpen(false)} onSuccess={onChildSuccess} spouseId={selectedSpouseIdForChild} />}
            {addPersonModalOpen && <AddPersonModal isOpen onClose={() => setAddPersonModalOpen(false)} onSuccess={onPersonSuccess} />}
            {relationshipDetailModalOpen && <RelationshipDetailModal isOpen onClose={() => setRelationshipDetailModalOpen(false)} spouse={selectedSpouse} />}
        </>
    );
}
