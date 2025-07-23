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
import { getUserDailyPoints, getUserTermPoints, getUserWeeklyPoints } from "@/services/leaderboardService";

const LeaderboardScreen = () => {
    const [userCollege, setUserCollege] = useState<string>('');
    const [users, setUsers] = useState<User[]>([]);
    const [timeFilter, setTimeFilter] = useState<TimeFilter>('All-Time');

    const fetchUsers = async () => {
        try {
            const allUsers = await getAllUsers();
            setUsers(allUsers.sort((a, b) => b.points - a.points));
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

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

        

        fetchUserCollege();
        fetchUsers();
    }, []);

    const handleFilterChange = async (filter: TimeFilter) => {
        setTimeFilter(filter);
        if (filter === 'All-Time') {
            // This should reset to the original users list
            await fetchUsers();
        } else {
            let getNewPoints: (uid: string) => any;
            if (filter === 'Daily') {
                getNewPoints = getUserDailyPoints;
            } else if (filter === 'Weekly') {
                getNewPoints = getUserWeeklyPoints;
            } else if (filter === 'Term') {
                getNewPoints = getUserTermPoints;
            }

            const newUsers = await Promise.all(users.map(async user => ({
                ...user,
                points: await getNewPoints(user.id)
            })));
            setUsers(newUsers);
        }
    };

    const tabs = [
        {
            title: userCollege,
            content: <UserLeaderBoard users={users.filter(user => user.college === userCollege)} displayCollege={false}/>
        },
        {
            title: "Overall",
            content: <UserLeaderBoard users={users} displayCollege={true}/>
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
