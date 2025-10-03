import "./DoctorDetails.css";

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating?: number;
  patientsToday?: number;
};

type Props = {
  doctor: Doctor;
};

function DoctorDetails({ doctor }: Props) {
  return (
    <article className="doctor-card">
      <div className="doctor-card__header">
        <div className="avatar" aria-hidden>
          {doctor.name.charAt(0)}
        </div>
        <div>
          <h3 className="doctor-card__name">{doctor.name}</h3>
          <p className="doctor-card__spec">{doctor.specialty}</p>
        </div>
      </div>

      <ul className="doctor-card__meta">
        <li><strong>Досвід:</strong> {doctor.experience} років</li>
        {doctor.rating !== undefined && (
          <li><strong>Рейтинг:</strong> {doctor.rating.toFixed(1)} / 5</li>
        )}
        {doctor.patientsToday !== undefined && (
          <li><strong>Сьогодні пацієнтів:</strong> {doctor.patientsToday}</li>
        )}
      </ul>

      <button className="doctor-card__btn" type="button">
        Записатися
      </button>
    </article>
  );
}

export default DoctorDetails;