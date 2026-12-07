function toRuns(rows) {
  return rows.map(row => ({
    id:row.source_show_key, title:row.name, venue:row.theater, source:row.source_url,
    sessions:row.public_performances.map(p => {
      const actors = p.public_cast_members.sort((a,b) => a.position-b.position).map(c => c.actor_name)
      return {id:p.source_perf_key, date:p.date, time:p.time.slice(0,5), actors, cast:actors.join(' / ')}
    }).sort((a,b) => (a.date+a.time).localeCompare(b.date+b.time))
  }))
}
module.exports = {toRuns}
