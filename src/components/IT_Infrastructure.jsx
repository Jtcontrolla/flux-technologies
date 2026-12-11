import ServiceChapter from './services/ServiceChapter';
import { SERVICE_DETAILS } from '../data/serviceDetails';

const INDEX = SERVICE_DETAILS.findIndex((s) => s.id === 'it-infrastructure');

export default function IT_Infrastructure () {
    return <ServiceChapter {...SERVICE_DETAILS[INDEX]} index={INDEX} />;
}
