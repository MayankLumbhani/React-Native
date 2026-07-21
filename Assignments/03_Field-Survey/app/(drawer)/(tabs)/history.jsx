import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    FlatList,
    TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import AppHeader from '../../../components/AppHeader';
import SurveyCard from '../../../components/SurveyCard';
import EmptyState from '../../../components/EmptyState';
import { useSurvey } from '../../../context/SurveyContext';
import { showConfirmDialog } from '../../../components/ConfirmDialog';

export default function History() {
    const { surveys, deleteSurvey } = useSurvey();

    const [searchQuery, setSearchQuery] = useState('');
    const [filterPriority, setFilterPriority] = useState('All');

    // Newest first automatically handled by context addSurvey (prepends), but lets ensure sort just in case
    const sortedSurveys = [...surveys].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const filteredSurveys = useMemo(() => {
        let result = sortedSurveys;

        // Priority filter
        if (filterPriority !== 'All') {
            result = result.filter(s => s.priority === filterPriority);
        }

        // Search filter (by site or client)
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(
                s =>
                    s.siteName.toLowerCase().includes(q) ||
                    s.clientName.toLowerCase().includes(q)
            );
        }

        return result;
    }, [sortedSurveys, searchQuery, filterPriority]);

    const handleDelete = (id) => {
        showConfirmDialog({
            title: 'Delete Survey',
            message: 'Are you sure you want to delete this survey from history?',
            destructive: true,
            onConfirm: async () => {
                await deleteSurvey(id);
            }
        });
    };

    const renderFilterChip = (label) => {
        const isActive = filterPriority === label;
        return (
            <Pressable
                key={label}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setFilterPriority(label)}
            >
                <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                    {label}
                </Text>
            </Pressable>
        );
    };

    return (
        <View style={styles.container}>
            <AppHeader title="Survey History" showDrawer />

            {/* Filters & Search */}
            <View style={styles.filterSection}>
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={20} color="#9CA3AF" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search site or client..."
                        placeholderTextColor="#9CA3AF"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <Pressable onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-circle" size={20} color="#9CA3AF" />
                        </Pressable>
                    )}
                </View>

                <View style={styles.chipRow}>
                    {['All', 'High', 'Medium', 'Low'].map(renderFilterChip)}
                </View>
            </View>

            <FlatList
                data={filteredSurveys}
                keyExtractor={item => item.id}
                style={{ flex: 1 }}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <SurveyCard
                        survey={item}
                        onPress={() => router.push(`/survey/${item.id}`)}
                        onDelete={() => handleDelete(item.id)}
                    />
                )}
                ListEmptyComponent={
                    <EmptyState
                        icon="document-text-outline"
                        message={
                            surveys.length === 0
                                ? "No surveys submitted yet."
                                : "No surveys match filters."
                        }
                        ctaLabel={surveys.length === 0 ? "Create New Survey" : undefined}
                        onCtaPress={() => router.push('/(drawer)/(tabs)/new-survey')}
                    />
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6'
    },
    filterSection: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 46,
        marginBottom: 16,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: '#111827',
    },
    chipRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
    },
    chipActive: {
        backgroundColor: '#2563EB',
    },
    chipText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#4B5563',
    },
    chipTextActive: {
        color: '#FFFFFF',
    },
    listContent: {
        padding: 20,
        paddingBottom: 40,
        flexGrow: 1,
    },
});
