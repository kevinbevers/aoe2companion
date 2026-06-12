import React, { Fragment, useMemo } from 'react';
import { Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react';
import { TouchableOpacity, View } from 'react-native';
import { faTimes } from '@fortawesome/sharp-regular-svg-icons';
import { IMatchNew, IPlayerNew } from '@app/api/helper/api.types';
import { Icon } from '@app/components/icon';
import { Text } from '@app/components/text';
import { Image } from '@/src/components/uniwind/image';
import { getCivMatchup } from '@app/helper/matchupinfo';

interface MatchupModalProps {
    isVisible: boolean;
    onClose: () => void;
    match: IMatchNew;
    profileId: number;
}

const techtreeUrl = (civName: string) => `/aoe2/de/techtree/${civName}.png`;
const unitUrl = (unitId: number) => `/aoe2/de/units/${unitId}.png`;
const sortByColor = (a: IPlayerNew, b: IPlayerNew) => (a.color > b.color ? 1 : -1);

export function MatchupModal({ isVisible, onClose, match, profileId }: MatchupModalProps) {
    const { currentPlayer, opponents, friendly } = useMemo(() => {
        const focusTeam = match.teams.find((team) => team.players.some((p) => p.profileId === profileId));
        const currentPlayer = focusTeam?.players.find((p) => p.profileId === profileId);
        const opponents = match.teams.find((t) => t.teamId !== currentPlayer?.team)?.players ?? [];
        const friendly = focusTeam?.players ?? [];
        return { currentPlayer, opponents, friendly };
    }, [match, profileId]);

    const strongUnits = getCivMatchup(currentPlayer?.civName)?.strongUnits ?? [];

    if (!currentPlayer) return null;

    return (
        <Transition appear show={isVisible} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
                <TransitionChild
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/90" />
                </TransitionChild>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <TransitionChild
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <DialogPanel className="w-full max-w-6xl transform rounded-2xl bg-gold-50 dark:bg-blue-950 pt-2 p-6 text-left align-middle shadow-xl transition-all relative">
                                <View className="gap-4 mt-2">
                                    <View className="flex-row justify-between items-center">
                                        <View className="flex-row items-center gap-2">
                                            <Image
                                                source={{ uri: currentPlayer.civImageUrl }}
                                                className="w-8 h-8"
                                                contentFit="contain"
                                            />
                                            <Text variant="title" color="brand">
                                                {currentPlayer.name} ({currentPlayer.civName}) — Matchup info
                                            </Text>
                                        </View>

                                        <TouchableOpacity onPress={onClose}>
                                            <Icon icon={faTimes} size={32} />
                                        </TouchableOpacity>
                                    </View>

                                    <Text variant="header-lg">Opponents</Text>
                                    <View className="flex-row flex-wrap gap-4">
                                        {[...opponents].sort(sortByColor).map((p) => (
                                            <View key={p.profileId} className="items-center gap-1">
                                                <View className="flex-row items-center gap-1">
                                                    <Text style={{ color: p.colorHex }}>
                                                        {p.color} {p.civName}
                                                    </Text>
                                                    <Image
                                                        source={{ uri: p.civImageUrl }}
                                                        className="w-6 h-6"
                                                        contentFit="contain"
                                                    />
                                                </View>
                                                <Image
                                                    source={{ uri: techtreeUrl(p.civName) }}
                                                    className="w-80 h-32 bg-white"
                                                    contentFit="contain"
                                                />
                                            </View>
                                        ))}
                                    </View>

                                    <Text variant="header-lg">Your team</Text>
                                    <View className="flex-row flex-wrap gap-4">
                                        {[...friendly].sort(sortByColor).map((p) => (
                                            <View key={p.profileId} className="items-center gap-1">
                                                <Text style={{ color: p.colorHex }}>
                                                    {p.color} {p.civName}
                                                    {p.profileId === profileId ? ' (you)' : ''}
                                                </Text>
                                                <Image
                                                    source={{ uri: techtreeUrl(p.civName) }}
                                                    className="w-80 h-32 bg-white"
                                                    contentFit="contain"
                                                />
                                            </View>
                                        ))}
                                    </View>

                                    {strongUnits.length > 0 && (
                                        <>
                                            <Text variant="header-lg">Strong units ({currentPlayer.civName})</Text>
                                            <View className="flex-row flex-wrap gap-2">
                                                {strongUnits.map((unitId) => (
                                                    <Image
                                                        key={unitId}
                                                        source={{ uri: unitUrl(unitId) }}
                                                        className="w-12 h-12"
                                                        contentFit="contain"
                                                    />
                                                ))}
                                            </View>
                                        </>
                                    )}
                                </View>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
