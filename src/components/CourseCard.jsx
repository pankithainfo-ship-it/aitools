import './CourseCard.css'

export default function CourseCard({ course }) {
  return (
    <article className="course-card">
      <div className="course-icon" aria-hidden="true">{course.emoji}</div>
      <div className="course-copy">
        <h3>{course.title}</h3>
        <p>{course.description}</p>
      </div>
      <div className="course-meta">
        <span>{course.category}</span>
        <span>{course.duration}</span>
      </div>
    </article>
  )
}
