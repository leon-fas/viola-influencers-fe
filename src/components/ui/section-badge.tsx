import { cva, type VariantProps } from 'class-variance-authority'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const sectionBadgeVariants = cva(
	'mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm',
	{
		variants: {
			variant: {
				lime: 'bg-viola-lime-soft text-foreground font-medium',
				primary: 'bg-primary text-primary-foreground font-medium',
				yellow: 'bg-viola-yellow-soft text-foreground font-medium',
				'yellow-solid': 'bg-viola-yellow text-foreground font-medium',
				coral: 'bg-viola-coral-soft text-foreground font-medium',
				purple: 'bg-viola-purple-soft text-foreground font-medium',
				mint: 'bg-viola-mint-soft text-foreground font-medium',
			},
		},
		defaultVariants: {
			variant: 'primary',
		},
	}
)

const dotVariants = cva('h-1.5 w-1.5 rounded-full', {
	variants: {
		variant: {
			lime: 'bg-primary',
			primary: 'bg-primary-foreground',
			yellow: 'bg-viola-yellow',
			'yellow-solid': 'bg-foreground',
			coral: 'bg-viola-coral',
			purple: 'bg-viola-purple',
			mint: 'bg-viola-mint',
		},
	},
	defaultVariants: {
		variant: 'primary',
	},
})

export interface SectionBadgeProps
	extends
		React.HTMLAttributes<HTMLSpanElement>,
		VariantProps<typeof sectionBadgeVariants> {
	icon?: LucideIcon
	showDot?: boolean
}

function SectionBadge({
	className,
	variant,
	icon: Icon,
	showDot = true,
	children,
	...props
}: SectionBadgeProps) {
	return (
		<span
			className={cn(sectionBadgeVariants({ variant }), className)}
			{...props}
		>
			{Icon ? (
				<Icon className="h-4 w-4" />
			) : showDot ? (
				<span className={cn(dotVariants({ variant }))} />
			) : null}
			{children}
		</span>
	)
}

export { SectionBadge, sectionBadgeVariants }
