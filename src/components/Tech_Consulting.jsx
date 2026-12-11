import ServiceChapter from './services/ServiceChapter';
import { SERVICE_DETAILS } from '../data/serviceDetails';

const INDEX = SERVICE_DETAILS.findIndex((s) => s.id === 'tech-consulting');

export default function Tech_Consulting () {
    return <ServiceChapter {...SERVICE_DETAILS[INDEX]} index={INDEX} />;
}
