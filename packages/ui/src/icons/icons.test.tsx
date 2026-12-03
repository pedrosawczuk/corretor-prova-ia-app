import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import * as icons from './index'

describe('icons', () => {
	it('exporta os 103 ícones com um caminho cada', () => {
		const entries = Object.entries(icons)
		expect(entries).toHaveLength(103)
		for (const [name, Icon] of entries) {
			const { container, unmount } = render(<Icon />)
			expect(Icon.displayName).toBe(name)
			expect(container.querySelector('path')?.getAttribute('d')).toMatch(/^M/)
			unmount()
		}
	})

	it('repassa tamanho, classe, traço e ref e esconde o decorativo', () => {
		const ref = createRef<SVGSVGElement>()
		render(
			<icons.Check ref={ref} size={16} strokeWidth={2} className="size-4" />,
		)
		expect(ref.current).toHaveAttribute('width', '16')
		expect(ref.current).toHaveAttribute('stroke-width', '2')
		expect(ref.current).toHaveAttribute('aria-hidden', 'true')
		expect(ref.current).toHaveClass('size-4')
	})

	it('fica visível para leitores de tela quando tem nome', () => {
		render(<icons.Check role="img" aria-label="Corrigida" />)
		expect(screen.getByRole('img', { name: 'Corrigida' })).not.toHaveAttribute(
			'aria-hidden',
		)
	})
})
