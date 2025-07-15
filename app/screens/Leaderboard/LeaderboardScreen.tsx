import Tabs from "@/app/components/Tabs";
import TimeFilterComponent, { TimeFilter } from "@/app/components/TimeFilter";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { getAllUsers, getCurrentUserCollege } from "@/services/userService";
import { User } from "@/types/User";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CollegeLeaderboard from "./HouseLeaderboard";
import UserLeaderBoard from "./UserLeaderboard";

const LeaderboardScreen = () => {
    const [userCollege, setUserCollege] = useState<string>('');
    const [users, setUsers] = useState<User[]>([]);
    const [timeFilter, setTimeFilter] = useState<TimeFilter>('All-Time');

    useEffect(() => {
        const fetchUserCollege = async () => {
            try {
                const college = await getCurrentUserCollege();
                if (college) {
                    setUserCollege(college);
                }
            } catch (error) {
                console.error('Error fetching user college:', error);
            }
        };

        const fetchUsers = async () => {
            try {
                const allUsers = await getAllUsers();
                setUsers(allUsers.sort((a, b) => b.points - a.points));
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };

        fetchUserCollege();
        fetchUsers();
    }, []);

    const handleFilterChange = (filter: TimeFilter) => {
        setTimeFilter(filter);
        // TODO: Implement your filter logic here
        console.log('Filter changed to:', filter);
    };

    const tabs = [
        {
            title: userCollege,
            content: <UserLeaderBoard users={users.filter(user => user.college === userCollege)} />
        },
        {
            title: "Overall",
            content: <UserLeaderBoard users={[]} />
        },
        {
            title: "Colleges",
            content: <CollegeLeaderboard />
        }
    ];

    return (
        <LinearGradient colors={["#FFFFFF", "#FEF9C3"]} style={{ flex: 1 }}>
            <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
                <VStack className="flex-1 p-4">
                <HStack className="justify-between items-center mb-4">
                    <Heading>Leaderboard</Heading>
                </HStack>

                <TimeFilterComponent 
                    selectedFilter={timeFilter}
                    onFilterChange={handleFilterChange}
                    showLabel={false}
                />

                <Tabs tabs={tabs} defaultTab="Overall" />
                
                </VStack>
            </SafeAreaView>
        </LinearGradient>
    );
};

export default LeaderboardScreen;
