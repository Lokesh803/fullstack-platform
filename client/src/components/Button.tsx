import styled from 'styled-components'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  transition: all 0.2s ease;

  ${({ size = 'md', theme }) => {
    switch (size) {
      case 'sm':
        return `padding: ${theme.spacing.xs} ${theme.spacing.sm}; font-size: 0.875rem;`
      case 'lg':
        return `padding: ${theme.spacing.md} ${theme.spacing.xl}; font-size: 1.125rem;`
      default:
        return `padding: ${theme.spacing.sm} ${theme.spacing.lg}; font-size: 1rem;`
    }
  }}

  ${({ variant = 'primary', theme }) => {
    switch (variant) {
      case 'secondary':
        return `
          background: ${theme.colors.secondary};
          color: white;
          &:hover { background: #0d9668; }
        `
      case 'outline':
        return `
          background: transparent;
          color: ${theme.colors.primary};
          border: 2px solid ${theme.colors.primary};
          &:hover { background: ${theme.colors.primary}; color: white; }
        `
      default:
        return `
          background: ${theme.colors.primary};
          color: white;
          &:hover { background: ${theme.colors.primaryHover}; }
        `
    }
  }}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`
