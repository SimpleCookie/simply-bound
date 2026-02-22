import { HelperText } from '@/components/ui/helper-text'

export const DiscoverErrorState = () => (
  <div className="flex h-full items-center justify-center p-6">
    <HelperText variant="error">Could not load profiles. Check your connection.</HelperText>
  </div>
)
