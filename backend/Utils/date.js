// utils/date.js
function getLastWeekRange() {
  const today = new Date()
  const lastMonday = new Date(today.setDate(today.getDate() - today.getDay() - 6)) // last Monday
  const lastSunday = new Date(today.setDate(lastMonday.getDate() + 6)) // last Sunday

  const format = (d) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" })

  return `${format(lastMonday)} - ${format(lastSunday)}`
}

module.exports =  { getLastWeekRange }
