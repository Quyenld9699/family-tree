'use client';
import { useState, useCallback, useMemo, useEffect } from 'react';
import { Person } from 'src/services/personService';
import { SpouseWithDetails } from 'src/services/spouseService';
import { useAuth } from 'src/context/AuthContext';
import { useFamilyData } from 'src/hooks/useFamilyData';
import FamilyTreeFlow from 'src/components/FamilyTree/FamilyTreeFlow';
import TopBar from './components/TopBar';
import FloatingControls from './components/FloatingControls';
import RootModals from './components/RootModals';
import { useRootModals } from './hooks/useRootModals';
import AddPersonButton from 'src/components/AddPersonButton/AddPersonButton';
import { useWorkspaceHeaderSlots } from 'src/components/WorkspaceShell/WorkspaceHeaderContext';

export default function Root() {
    const { isAdmin, isEditor } = useAuth();
    const setHeaderSlots = useWorkspaceHeaderSlots();
    const { persons, spouses, parentChilds, isLoading, refetchAll } = useFamilyData();

    // Search state
    const [searchRootPersonId, setSearchRootPersonId] = useState<string | null>(null);
    const [searchGenerations, setSearchGenerations] = useState<number | null>(null);
    const [searchOpen, setSearchOpen] = useState(false);

    // Index maps for O(1) lookups
    const personById = useMemo(() => {
        const map = new Map<string, Person>();
        persons.forEach((p) => {
            if (p._id) map.set(p._id, p);
        });
        return map;
    }, [persons]);

    const spouseById = useMemo(() => {
        const map = new Map<string, SpouseWithDetails>();
        spouses.forEach((s) => {
            if (s._id) map.set(s._id, s);
        });
        return map;
    }, [spouses]);

    // All modal + selection state in one reducer
    const modals = useRootModals(personById, spouseById, refetchAll);

    // Tree click handlers — stable because personById/spouseById refs change only on data refresh
    const handlePersonNodeClick = useCallback(
        (personData: any) => {
            const person = personById.get(personData.id);
            if (person) modals.openPersonDetail(person);
        },
        [personById, modals.openPersonDetail],
    );

    const handleRelationshipNodeClick = useCallback(
        (spouseData: any) => {
            const spouse = spouseById.get(spouseData.id);
            if (spouse) modals.openRelationshipDetail(spouse);
        },
        [spouseById, modals.openRelationshipDetail],
    );

    // Search handlers
    const handleSearch = useCallback((personId: string, generations: number) => {
        setSearchRootPersonId(personId);
        setSearchGenerations(generations);
        setSearchOpen(false);
    }, []);

    const handleResetSearch = useCallback(() => {
        setSearchRootPersonId(null);
        setSearchGenerations(null);
    }, []);

    const isSearchActive = searchRootPersonId !== null || searchGenerations !== null;

    useEffect(() => {
        setHeaderSlots({
            leading: <AddPersonButton onClick={modals.openAddPerson} disabled={!isAdmin && !isEditor} />,
            trailing: (
                <TopBar
                    onOpenSearch={() => setSearchOpen(true)}
                    isSearchActive={isSearchActive}
                />
            ),
        });
        return () => setHeaderSlots(null);
    }, [isAdmin, isEditor, modals.openAddPerson, isSearchActive, setHeaderSlots]);

    return (
        <div className="relative h-full w-full">
            <FloatingControls
                isLoading={isLoading}
                onSearch={handleSearch}
                isSearchActive={isSearchActive}
                onResetSearch={handleResetSearch}
                searchOpen={searchOpen}
                onCloseSearch={() => setSearchOpen(false)}
            />

            <FamilyTreeFlow
                persons={persons}
                spouses={spouses}
                parentChilds={parentChilds}
                searchRootPersonId={searchRootPersonId}
                searchGenerations={searchGenerations}
                onPersonNodeClick={handlePersonNodeClick}
                onRelationshipNodeClick={handleRelationshipNodeClick}
            />

            <RootModals
                personDetailModalOpen={modals.state.personDetailOpen}
                setPersonDetailModalOpen={(open) => (open ? undefined : modals.closePersonDetail())}
                addSpouseModalOpen={modals.state.addSpouseOpen}
                setAddSpouseModalOpen={(open) => (open ? undefined : modals.closeAddSpouse())}
                addChildModalOpen={modals.state.addChildOpen}
                setAddChildModalOpen={(open) => (open ? undefined : modals.closeAddChild())}
                addPersonModalOpen={modals.state.addPersonOpen}
                setAddPersonModalOpen={(open) => (open ? undefined : modals.closeAddPerson())}
                relationshipDetailModalOpen={modals.state.relationshipDetailOpen}
                setRelationshipDetailModalOpen={(open) => (open ? undefined : modals.closeRelationshipDetail())}
                selectedPerson={modals.state.selectedPerson}
                selectedSpouse={modals.state.selectedSpouse}
                selectedSpouseIdForChild={modals.state.selectedSpouseIdForChild}
                onAddSpouseFromPerson={modals.openAddSpouse}
                onAddChildFromSpouse={modals.openAddChild}
                onSpouseSuccess={modals.onSpouseSuccess}
                onChildSuccess={modals.onChildSuccess}
                onPersonSuccess={modals.onPersonSuccess}
                onRefetch={refetchAll}
            />
        </div>
    );
}
