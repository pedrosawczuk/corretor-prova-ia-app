import { type ComponentProps, createElement, type JSX } from 'react'

export interface IconProps extends ComponentProps<'svg'> {
	size?: number | string
}

export type AvalliaIcon = {
	(props: IconProps): JSX.Element
	displayName?: string
}

export function createIcon(name: string, path: string): AvalliaIcon {
	function Icon({
		size = 24,
		strokeWidth = 1.75,
		children,
		...props
	}: IconProps) {
		const isLabelled =
			children || props.role || props['aria-label'] || props['aria-labelledby']

		return createElement(
			'svg',
			{
				xmlns: 'http://www.w3.org/2000/svg',
				width: size,
				height: size,
				viewBox: '0 0 24 24',
				fill: 'none',
				stroke: 'currentColor',
				strokeWidth,
				strokeLinecap: 'round',
				strokeLinejoin: 'round',
				'aria-hidden': isLabelled ? undefined : true,
				...props,
			},
			children,
			createElement('path', { d: path }),
		)
	}
	Icon.displayName = name
	return Icon
}
