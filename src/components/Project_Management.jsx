import ServiceChapter from './services/ServiceChapter';
import { SERVICE_DETAILS } from '../data/serviceDetails';

const INDEX = SERVICE_DETAILS.findIndex((s) => s.id === 'project');

export default function Project_Management () {
    return <ServiceChapter {...SERVICE_DETAILS[INDEX]} index={INDEX} />;
}
