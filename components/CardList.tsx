
import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const popularContent = [
    {
        id: "p1",
        title: "Top 10 UI Design Trends",
        badge: "Sophia Anderson",
        image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg",
        count: 1240,
    },
    {
        id: "p2",
        title: "Mastering React Patterns",
        badge: "James Wilson",
        image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
        count: 980,
    },
    {
        id: "p3",
        title: "Photography Essentials",
        badge: "Isabella Thomas",
        image: "https://images.pexels.com/photos/225157/pexels-photo-225157.jpeg",
        count: 870,
    },
    {
        id: "p4",
        title: "Remote Work Productivity",
        badge: "Benjamin Taylor",
        image: "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg",
        count: 765,
    },
    {
        id: "p5",
        title: "Healthy Lifestyle Habits",
        badge: "Mia Harris",
        image: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg",
        count: 690,
    },
]

const latestTransactions = [
    {
        id: "t1",
        title: "Premium Subscription",
        badge: "Lucas Martin",
        image: "https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg",
        count: 1,
    },
    {
        id: "t2",
        title: "E-commerce Purchase",
        badge: "Amelia Rodriguez",
        image: "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg",
        count: 3,
    },
    {
        id: "t3",
        title: "Online Course Payment",
        badge: "Henry Clark",
        image: "https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg",
        count: 2,
    },
    {
        id: "t4",
        title: "Cloud Hosting Renewal",
        badge: "Charlotte Lewis",
        image: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg",
        count: 1,
    },
    {
        id: "t5",
        title: "Digital Asset Purchase",
        badge: "Elijah Walker",
        image: "https://images.pexels.com/photos/6770609/pexels-photo-6770609.jpeg",
        count: 4,
    },
]

const CardList = ({title}: {title: string}) => {
    const list = title === "Popular Content" ? popularContent : latestTransactions;
    return (
        <div className="">
            <h1 className="text-lg font-medium mb-6 ">{title}</h1>
            <div className="flex flex-col gap-2 ">
                {list.map((item) => (
                    <Card key={item.id} className="flex-row items-center justify-between gap-4 p-4 ">
                        <div className="w-12 h-12 mb-4 rounded-sm relative overflow-hidden">
                            <Image 
                            src={item.image} 
                            alt={item.title} 
                            fill 
                            className="object-cover" 
                            />
                        </div>
                        <CardContent className="flex-1 p-0">
                            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                            <Badge variant="secondary">{item.badge}</Badge>
                        </CardContent>
                        <CardFooter className="p-0">{item.count/1000}k</CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default CardList;