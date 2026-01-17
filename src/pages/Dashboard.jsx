import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTasks } from '../redux/taskSlice'

export default function Dashboard() {
  const dispatch = useDispatch()
  const tasks = useSelector(state => state.tasks.list)

  useEffect(() => {
    dispatch(fetchTasks())
  }, [])

  const completed = useMemo(
    () => tasks.filter(t => t.status === 'done'),
    [tasks]
  )

  return (
    <div>
      <h3>Total Tasks: {tasks.length}</h3>
      <h3>Completed: {completed.length}</h3>
    </div>
  )
}
