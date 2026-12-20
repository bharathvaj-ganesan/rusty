import { Head } from '@inertiajs/react';

interface Props {
    laravelVersion: string;
}

export default function Welcome({ laravelVersion }: Props) {
    return (
        <>
            <Head title="Rusty" />

            <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDFDFC] p-6 text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <main className="w-full max-w-xl rounded-lg bg-white p-10 text-center shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.16)] dark:bg-[#161615] dark:shadow-[inset_0px_0px_0px_1px_#fffaed2d]">
                    <h1 className="text-3xl font-semibold">Rusty</h1>
                    <p className="mt-3 text-[#706f6c] dark:text-[#A1A09A]">Hello World 👋</p>
                    <p className="mt-8 text-xs text-[#706f6c] dark:text-[#A1A09A]">Laravel Rust v{laravelVersion}</p>
                </main>
            </div>
        </>
    );
}
