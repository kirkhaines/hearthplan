import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the base shell navigation', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'HearthPlan' })).toBeTruthy()
    expect(screen.getByText('WIP')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Tasks' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Calendar' })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Menu' }))

    expect(screen.getByRole('menuitem', { name: 'Help' })).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'About' })).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'Licensing' })).toBeTruthy()
  })
})
