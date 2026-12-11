import ServiceChapter from './services/ServiceChapter';
import { SERVICE_DETAILS } from '../data/serviceDetails';

const INDEX = SERVICE_DETAILS.findIndex((s) => s.id === 'engineering');

export default function Engineering () {
    return <ServiceChapter {...SERVICE_DETAILS[INDEX]} index={INDEX} />;
}
