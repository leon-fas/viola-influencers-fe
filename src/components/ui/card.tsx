import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
	ref?: React.Ref<HTMLDivElement>
}

function Card({ className, ref, ...props }: CardProps) {
	return (
		<div
			ref={ref}
			className={cn(
				'bg-card text-card-foreground rounded-lg border shadow-sm',
				className
			)}
			{...props}
		/>
	)
}
Card.displayName = 'Card'

function CardHeader({ className, ref, ...props }: CardProps) {
	return (
		<div
			ref={ref}
			className={cn('flex flex-col space-y-1.5 p-6', className)}
			{...props}
		/>
	)
}
CardHeader.displayName = 'CardHeader'

interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
	ref?: React.Ref<HTMLHeadingElement>
}

function CardTitle({ className, ref, ...props }: CardTitleProps) {
	return (
		<h3
			ref={ref}
			className={cn(
				'text-2xl leading-none font-semibold tracking-tight',
				className
			)}
			{...props}
		/>
	)
}
CardTitle.displayName = 'CardTitle'

interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
	ref?: React.Ref<HTMLParagraphElement>
}

function CardDescription({ className, ref, ...props }: CardDescriptionProps) {
	return (
		<p
			ref={ref}
			className={cn('text-muted-foreground text-sm', className)}
			{...props}
		/>
	)
}
CardDescription.displayName = 'CardDescription'

function CardContent({ className, ref, ...props }: CardProps) {
	return <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
}
CardContent.displayName = 'CardContent'

function CardFooter({ className, ref, ...props }: CardProps) {
	return (
		<div
			ref={ref}
			className={cn('flex items-center p-6 pt-0', className)}
			{...props}
		/>
	)
}
CardFooter.displayName = 'CardFooter'

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
