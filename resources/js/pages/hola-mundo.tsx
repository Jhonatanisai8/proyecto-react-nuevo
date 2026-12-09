import { Head } from "@inertiajs/react";

interface Props {
    mensaje: string;
    autor: string;
}

export default function HolaMundo({ mensaje, autor }: Props) {
    return (
        <>
            <Head title="Hola Mundo" />

            <div className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 p-6 text-white">
                <div className="w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-900 p-8 shadow-xl">
                    <h1 className="text-2xl font-bold text-red-500">
                        {mensaje}
                    </h1>
                    <p className="mt-3 text-neutral-300">
                        Creado por{" "}
                        <span className="font-semibold text-white">
                            {autor}
                        </span>
                    </p>
                </div>
            </div>
        </>
    );
}
