import DoctorDetails from "../DoctorDetails/DoctorDetails";
import type { Doctor } from "../DoctorDetails/DoctorDetails";
import "./DoctorList.css";

const doctors: Doctor[] = [
  { id: "1", name: "Ірина Сидоренко", specialty: "Терапевт", experience: 10, rating: 4.7, patientsToday: 3 },
  { id: "2", name: "Олег Коваль", specialty: "Кардіолог", experience: 12, rating: 4.8, patientsToday: 5 },
  { id: "3", name: "Марія Левченко", specialty: "ЛОР", experience: 7, rating: 4.5, patientsToday: 2 },
  { id: "4", name: "Андрій Петренко", specialty: "Педіатр", experience: 9, rating: 4.6, patientsToday: 4 },
];

function DoctorList() {
  return (
    <section>
      <h2>Список лікарів</h2>
      <div className="doctor-grid">
        {doctors.map((doc) => (
          <DoctorDetails key={doc.id} doctor={doc} />
        ))}
      </div>
    </section>
  );
}

export default DoctorList;