import { HelperText } from '@/components/ui/helper-text'

export const DashboardProfileErrorState = () => (
  <div className="mx-auto max-w-lg px-4 pt-4">
    <HelperText variant="error" className="py-4 text-center">Could not load profile</HelperText>
  </div>
)