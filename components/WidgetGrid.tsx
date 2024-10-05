"use client";
import React, { useState } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    rectSortingStrategy,
    useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripHorizontal, DollarSign, Activity, HardDrive, ArrowUpRight } from 'lucide-react';

interface WidgetData {
    id: string;
    title: string;
    value: string;
    trend: string;
    icon: React.ReactNode;
}

const initialWidgets: WidgetData[] = [
    { id: '1', title: 'Total Revenue', value: '$124,500', trend: '+14%', icon: <DollarSign className="text-emerald-500 w-5 h-5"/> },
    { id: '2', title: 'Active Users', value: '45.2K', trend: '+7%', icon: <Activity className="text-blue-500 w-5 h-5"/> },
    { id: '3', title: 'Server Uptime', value: '99.99%', trend: '+0.1%', icon: <HardDrive className="text-purple-500 w-5 h-5"/> },
];

// Sortable Item Component
function SortableWidget({ id, widget }: { id: string, widget: WidgetData }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 relative group">
            <div 
                {...attributes} 
                {...listeners} 
                className="absolute top-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 cursor-grab hover:bg-slate-100 p-1 rounded-md transition-all"
            >
                <GripHorizontal className="w-5 h-5 text-slate-400" />
            </div>
            
            <div className="flex justify-between items-start mb-4 mt-2">
                <div className="p-3 bg-slate-50 rounded-xl">
                    {widget.icon}
                </div>
                <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                    {widget.trend} <ArrowUpRight className="w-3 h-3" />
                </span>
            </div>
            
            <h3 className="text-slate-500 text-sm font-medium mb-1">{widget.title}</h3>
            <p className="text-3xl font-extrabold text-slate-900">{widget.value}</p>
        </div>
    );
}


export default function WidgetGrid() {
    const [widgets, setWidgets] = useState(initialWidgets);

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (active.id !== over?.id) {
            setWidgets((items) => {
                const oldIndex = items.findIndex(i => i.id === active.id);
                const newIndex = items.findIndex(i => i.id === over?.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={widgets} strategy={rectSortingStrategy}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {widgets.map(widget => (
                        <SortableWidget key={widget.id} id={widget.id} widget={widget} />
                    ))}
                </div>
            </SortableContext>
        </DndContext>
    );
}
