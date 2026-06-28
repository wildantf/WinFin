interface Props {
    title: string;
}

export default function Header({
    title,
}: Props) {
    return (
        <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
            <div className="mx-auto flex h-16 max-w-md items-center px-5">
                <h1 className="text-xl font-semibold">
                    {title}
                </h1>
            </div>
        </header>
    );
}