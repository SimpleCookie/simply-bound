import { useNavigate } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

type DiscoverProfileErrorStateProps = {
  readonly message: string
}

export const DiscoverProfileErrorState = ({ message }: DiscoverProfileErrorStateProps) => {
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-3xl space-y-3 p-4">
      <p className="text-sm text-[var(--color-danger)]">{message}</p>
      <Button
        variant="outline"
        size="md"
        onClick={() => { void navigate({ to: '/', search: { tab: 'discover' } }) }}
      >
        Back to Discover
      </Button>
    </div>
  )
}