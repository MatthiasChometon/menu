export const useReportDate = (): { dateLabel: (iso: string) => string } => {
  const { locale } = useNuxtApp().$i18n;

  return {
    dateLabel: (iso: string): string =>
      new Intl.DateTimeFormat(locale.value, {
        // The household's day, not the device's: the same report reads the same everywhere.
        timeZone: 'Europe/Paris',
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso)),
  };
};
