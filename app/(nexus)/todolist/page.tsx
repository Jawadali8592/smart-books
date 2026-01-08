import ComponentsAppsTodoList from '@/components/apps/todolist/components-apps-todolist';
import { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
    title: 'TodoList',
};

const TodoList = () => {
    return (
        <div className="p-2 md:p-4">
            <span className='flex gap-1 font-semibold'>
                <Link href={'#'} className="text-primary">
                    Nexus .{' '}
                </Link>
                Todo List
            </span>
            <div className="mt-3.5">
                <ComponentsAppsTodoList />
            </div>
        </div>
    );
};

export default TodoList;
