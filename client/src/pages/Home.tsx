import styled from 'styled-components'
import { Button } from '../components/Button'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
`

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  max-width: 600px;
`

const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
`

export function Home() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <Container>
      <Title>Full Stack Platform</Title>
      <Subtitle>
        A modern web application built with React, TypeScript, Vite, and Supabase.
        Fast, secure, and beautifully designed.
      </Subtitle>
      <ButtonGroup>
        {user ? (
          <>
            <Button onClick={() => navigate('/dashboard')}>Dashboard</Button>
            <Button variant="outline" onClick={signOut}>Sign Out</Button>
          </>
        ) : (
          <>
            <Button onClick={() => navigate('/login')}>Sign In</Button>
            <Button variant="outline" onClick={() => navigate('/signup')}>
              Create Account
            </Button>
          </>
        )}
      </ButtonGroup>
    </Container>
  )
}
