import { useMemo, useState } from "react"
import "./App.css"
import media, { type Media } from "./media"
import Popup from "./Popup/Popup"
import Week from "./Week/Week"

function getWeeksInYear(year: number): Date[][] {
	const today = new Date()
	const weeks: Date[][] = []
	const yearStart = new Date(year, 0, 1)

	// Saturday of the current week
	const currentWeekEnd = new Date(today)
	currentWeekEnd.setDate(today.getDate() + (6 - today.getDay()))

	// Don't go past Dec 31 of the given year
	const lastDayOfYear = new Date(year, 11, 31)
	const yearEnd = currentWeekEnd < lastDayOfYear ? currentWeekEnd : lastDayOfYear

	// Find the Sunday on or before Jan 1
	const calendarStart = new Date(yearStart)
	calendarStart.setDate(calendarStart.getDate() - calendarStart.getDay())

	const current = new Date(calendarStart)

	while (current <= yearEnd) {
		const week: Date[] = []

		for (let i = 0; i < 7; i++) {
			const day = new Date(current)
			day.setDate(current.getDate() + i)

			// Clip only to the year (NOT today)
			if (day >= yearStart && day <= yearEnd) {
				week.push(day)
			}
		}

		if (week.length > 0) {
			weeks.push(week)
		}
		// Next Sunday
		current.setDate(current.getDate() + 7)
	}

	return weeks
}

const App = () => {
	const [selectedMedia, setSelectedMedia] = useState<Media | null>(null)
	const weeks = useMemo(() => getWeeksInYear(2026).reverse(), [])
	const groupedMedia = useMemo(() => Object.groupBy(media, (item) => item.date), [])

	return (
		<div>
			{weeks.map((week) => (
				<Week key={week[0].toISOString()} week={week} groupedMedia={groupedMedia} setSelectedMedia={setSelectedMedia} />
			))}
			<Popup media={selectedMedia} closeModal={() => setSelectedMedia(null)} />
		</div>
	)
}

export default App
