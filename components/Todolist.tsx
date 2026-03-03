"use client"

import { useState } from "react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { ScrollArea } from "./ui/scroll-area";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar1 } from "lucide-react";
import { format } from "date-fns";

const Todolist = () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    const [open, setOpen] = useState(false);

    return (
        <div className="">
            <h1 className="text-lg font-medium mb-6">Todo List</h1>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full"> 
                        <Calendar1 /> 
                        {date ? format(date, "PPP") : <span>Pick a Date</span>}
                        
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0 w-auto">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(date) => {
                            setDate(date);
                            setOpen(false);
                        }}
                        className="rounded-lg border"
                        captionLayout="dropdown"
                    />
                </PopoverContent>
            </Popover>
            
            {/* LIST */}
            <ScrollArea className="max-h-100 mt-4 overflow-y-auto">
                {/* LIST ITEM */}
                <div className="flex flex-col gap-4 p-2">
                <Card className="p-4">
                    <div className="flex items-center gap-4 p-2 ">
                        <Checkbox id="item1" />
                        <Label htmlFor="item1" className="text-sm text-muted-foreground font-medium">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates, culpa adipisci similique repellat ad soluta quidem consequatur, iure, qui iste laborum. Placeat quae dolor corporis veritatis? Reiciendis ducimus aliquam molestias.
                        </Label>
                    </div>
                </Card>
                <Card className="p-4">
                    <div className="flex items-center gap-4 p-2 ">
                        <Checkbox id="item1" />
                        <Label htmlFor="item1" className="text-sm text-muted-foreground font-medium">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates, culpa adipisci similique repellat ad soluta quidem consequatur, iure, qui iste laborum. Placeat quae dolor corporis veritatis? Reiciendis ducimus aliquam molestias.
                        </Label>
                    </div>
                </Card>
                <Card className="p-4">
                    <div className="flex items-center gap-4 p-2 ">
                        <Checkbox id="item1" />
                        <Label htmlFor="item1" className="text-sm text-muted-foreground font-medium">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates, culpa adipisci similique repellat ad soluta quidem consequatur, iure, qui iste laborum. Placeat quae dolor corporis veritatis? Reiciendis ducimus aliquam molestias.
                        </Label>
                    </div>
                </Card>
                <Card className="p-4">
                    <div className="flex items-center gap-4 p-2 ">
                        <Checkbox id="item1" />
                        <Label htmlFor="item1" className="text-sm text-muted-foreground font-medium">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates, culpa adipisci similique repellat ad soluta quidem consequatur, iure, qui iste laborum. Placeat quae dolor corporis veritatis? Reiciendis ducimus aliquam molestias.
                        </Label>
                    </div>
                </Card>
                <Card className="p-4">
                    <div className="flex items-center gap-4 p-2 ">
                        <Checkbox id="item1" />
                        <Label htmlFor="item1" className="text-sm text-muted-foreground font-medium">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates, culpa adipisci similique repellat ad soluta quidem consequatur, iure, qui iste laborum. Placeat quae dolor corporis veritatis? Reiciendis ducimus aliquam molestias.
                        </Label>
                    </div>
                </Card>
                </div>
            </ScrollArea>
        </div>
    );
}

export default Todolist;