import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'surveys';

// Generate a simple UUID-like id
function generateId() {
    return (
        Date.now().toString(36) +
        '-' +
        Math.random().toString(36).substring(2, 9)
    );
}

const SurveyContext = createContext(undefined);

export function SurveyProvider({ children }) {
    const [surveys, setSurveys] = useState([]);
    const [draftSurvey, setDraftSurvey] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load surveys from AsyncStorage on mount
    useEffect(() => {
        (async () => {
            try {
                const raw = await AsyncStorage.getItem(STORAGE_KEY);
                if (raw) {
                    setSurveys(JSON.parse(raw));
                }
            } catch (e) {
                console.error('Failed to load surveys:', e);
            } finally {
                setIsLoading(false);
            }
        })();
    }, []);

    // Persist helper
    const persist = useCallback(async (data) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.error('Failed to persist surveys:', e);
        }
    }, []);

    const addSurvey = useCallback(
        async (survey) => {
            const newSurvey = {
                ...survey,
                id: generateId(),
                createdAt: new Date().toISOString(),
            };
            const updated = [newSurvey, ...surveys];
            setSurveys(updated);
            await persist(updated);
            return newSurvey;
        },
        [surveys, persist],
    );

    const updateSurvey = useCallback(
        async (id, updates) => {
            const updated = surveys.map((s) =>
                s.id === id ? { ...s, ...updates } : s,
            );
            setSurveys(updated);
            await persist(updated);
        },
        [surveys, persist],
    );

    const deleteSurvey = useCallback(
        async (id) => {
            const updated = surveys.filter((s) => s.id !== id);
            setSurveys(updated);
            await persist(updated);
        },
        [surveys, persist],
    );

    const getSurveyById = useCallback(
        (id) => surveys.find((s) => s.id === id),
        [surveys],
    );

    return (
        <SurveyContext.Provider
            value={{
                surveys,
                draftSurvey,
                setDraftSurvey,
                addSurvey,
                updateSurvey,
                deleteSurvey,
                getSurveyById,
                isLoading,
            }}
        >
            {children}
        </SurveyContext.Provider>
    );
}

export function useSurvey() {
    const context = useContext(SurveyContext);
    if (!context) {
        throw new Error('useSurvey must be used within a SurveyProvider');
    }
    return context;
}
