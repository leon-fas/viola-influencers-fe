import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
	'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
	{
		variants: {
			variant: {
				default:
					'bg-foreground text-background hover:bg-foreground/90 shadow-soft hover:-translate-y-0.5',
				destructive:
					'bg-destructive text-destructive-foreground hover:bg-destructive/90',
				outline:
					'border-2 border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background',
				secondary:
					'bg-secondary text-secondary-foreground hover:bg-secondary/80',
				ghost: 'hover:bg-muted hover:text-foreground',
				link: 'text-foreground underline-offset-4 hover:underline',
				pop: 'bg-primary text-primary-foreground shadow-pop hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02]',
				soft: 'bg-viola-lime-soft text-foreground hover:bg-primary hover:text-primary-foreground border border-primary/20',
				pill: 'bg-card text-foreground border border-border shadow-card hover:shadow-md hover:-translate-y-0.5',
				glass:
					'bg-card/80 backdrop-blur-md border border-border text-foreground hover:bg-card shadow-card',
			},
			size: {
				default: 'h-12 px-6 py-2',
				sm: 'h-10 rounded-xl px-4',
				lg: 'h-14 rounded-2xl px-8 text-base',
				xl: 'h-16 rounded-3xl px-10 text-lg',
				icon: 'h-10 w-10 rounded-xl',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	}
)

export interface ButtonProps
	extends
		React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean
	ref?: React.Ref<HTMLButtonElement>
}

function Button({
	className,
	variant,
	size,
	asChild = false,
	ref,
	...props
}: ButtonProps) {
	const Comp = asChild ? Slot : 'button'
	return (
		<Comp
			className={cn(buttonVariants({ variant, size, className }))}
			ref={ref}
			{...props}
		/>
	)
}
Button.displayName = 'Button'

export { Button, buttonVariants }
