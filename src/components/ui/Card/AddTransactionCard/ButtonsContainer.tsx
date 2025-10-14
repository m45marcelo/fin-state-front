export const ButtonsContainer = ({children}: {children: React.ReactNode}) => {
    return (
        <div className="flex h-[2.6875rem] bg-gray-100 py-[0.1875rem] px-[0.25rem] mb-4 rounded-lg">
            {children}
        </div>
    )
}