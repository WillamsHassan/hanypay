import { cn } from "@/lib/utils";

const MaxWidthWrapper = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <div className={cn("mx-auto lg:w-4/5 w-full px-2.5 lg:px-10", className)}>
            {children}
        </div>
    );
};

export default MaxWidthWrapper;