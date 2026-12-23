interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    title: string,
    children: React.ReactNode,
}

export default function Section({title, children, ...props}: SectionProps): JSX.Element {
    return (
        <section {...props}>
            <h2>{title}</h2>
            {children}
        </section>
    )
}