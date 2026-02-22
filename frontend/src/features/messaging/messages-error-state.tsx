type MessagesErrorStateProps = {
  readonly isNotFound: boolean
}

export const MessagesErrorState = ({ isNotFound }: MessagesErrorStateProps) => {
  if (isNotFound) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
        <p className="text-sm text-[var(--color-text-muted)]">No messages in this conversation yet.</p>
      </div>
    )
  }

  return <p className="py-4 text-center text-sm text-[var(--color-danger)]">Failed to load messages</p>
}