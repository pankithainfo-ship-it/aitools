import './Courses.css'
import CourseCard from './CourseCard.jsx'
import aiCourses from '../data/aiCourses.js'

export default function Courses() {
  return (
    <section className="courses-section" id="courses">
      <div className="section-header">
        <p className="eyebrow">AI Training</p>
        <h2>Featured AI courses</h2>
        <p>Explore our structured, hands-on courses designed to help teams build and deploy AI faster.</p>
      </div>
      <div className="courses-grid">
        {aiCourses.map((course) => (
          <CourseCard key={course.title} course={course} />
        ))}
      </div>
    </section>
  )
}
